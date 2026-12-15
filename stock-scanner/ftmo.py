"""Tín hiệu BTC H4 cho Binance Futures (BTCUSDT perp, tiền thật của sếp từ 14/12/2026). Trước đây dùng cho FTMO, logic EA DonchianH4_FTMO: Donchian vào 150 / thoát 50 (theo giá đóng cửa),
SL ban đầu 2 x ATR(20, trung bình cộng), lọc xu hướng D1: Buy khi đóng cửa D1 > EMA100(D1), Sell khi dưới.
Nến H4/D1 theo giờ server FTMO = giờ New York + 7h (GMT+2 mùa đông, GMT+3 mùa hè).
Mỗi lần chạy: tính lại toàn bộ lệnh, so với trạng thái cũ, có sự kiện mới thì đẩy thông báo ntfy."""
import json, os, pathlib, datetime as dt
import numpy as np
import pandas as pd
import requests
import notify as notify_mod
import tl_h4

ENTRY, EXIT, ATRN, ATRK, EMAD = 150, 50, 20, 2.0, 100
# Tín hiệu phụ "MUA muộn" (kiểm định 15/12/2026, /mnt/project-files/btc-h4-vao-muon/BAO_CAO.md): lệnh MUA gốc mở >= 30 nến H4 (5 ngày)
# và đang lãi >= 3R; nến trước đóng dưới EMA20 H4, nến này đóng lại trên -> MUA, cắt lỗ 2 ATR, thoát cùng lệnh gốc. Chỉ chiều MUA.
LATE_BARS, LATE_R, LATE_EMA = 30, 3.0, 20
OUT = pathlib.Path(__file__).resolve().parent.parent / "stock" / "data" / "ftmo.json"
EQUITY = float(os.environ.get("BINANCE_EQUITY", "500"))   # vốn ví Futures (USDT), sếp chỉnh trên trang
RISK = float(os.environ.get("BINANCE_RISK", "3"))           # % vốn chấp nhận mất mỗi lệnh
LEV = float(os.environ.get("BINANCE_LEV", "3"))             # đòn bẩy isolated khuyên dùng
FTMO_EQUITY = float(os.environ.get("FTMO_EQUITY", "9737"))  # sếp tự vào thêm lệnh H4 trên FTMO
FTMO_RISK = float(os.environ.get("FTMO_RISK", "1"))   # sếp chốt 15/12: FTMO 1%, lệnh nhồi trendline 0,5%
FTMO_MARGIN = float(os.environ.get("FTMO_MARGIN", "90"))      # % số dư tối đa làm ký quỹ (BTC FTMO ~1:1)
BAR_OFFSET = int(os.environ.get("BAR_OFFSET_H", "0"))       # 0 = nến H4/D1 theo giờ UTC như chart Binance
TRACK_FROM = pd.Timestamp(os.environ.get("FTMO_TRACK_FROM", "2026-12-14"))  # sếp bắt đầu vào tay từ ngày này


def server_index(idx_utc: pd.DatetimeIndex, fixed_offset_h: int | None = None) -> pd.DatetimeIndex:
    if fixed_offset_h is not None:
        return (idx_utc + pd.Timedelta(hours=fixed_offset_h)).tz_localize(None)
    return (idx_utc.tz_convert("America/New_York") + pd.Timedelta(hours=7)).tz_localize(None)


def bars(h1: pd.DataFrame, fixed_offset_h=None):
    """h1: index UTC, cột open/high/low/close. Trả về H4 và D1 theo giờ server (nhãn = giờ mở nến)."""
    d = h1.copy()
    d.index = server_index(d.index, fixed_offset_h)
    agg = {"open": "first", "high": "max", "low": "min", "close": "last"}
    h4 = d.resample("4h").agg(agg).dropna()
    d1 = d.resample("1D").agg(agg).dropna()
    return h4, d1


def simulate(h4: pd.DataFrame, d1: pd.DataFrame, now_srv: pd.Timestamp | None = None):
    if now_srv is not None:   # bỏ nến chưa đóng
        h4 = h4[h4.index + pd.Timedelta(hours=4) <= now_srv]
        d1 = d1[d1.index + pd.Timedelta(days=1) <= now_srv]
    o, h, l, c = (h4[x].values for x in ("open", "high", "low", "close"))
    n = len(h4)
    pc = np.r_[np.nan, c[:-1]]
    tr = np.nanmax(np.c_[h - l, np.abs(h - pc), np.abs(l - pc)], axis=1)
    atr = pd.Series(tr).rolling(ATRN).mean().values
    entHi = pd.Series(h).rolling(ENTRY).max().shift(1).values
    entLo = pd.Series(l).rolling(ENTRY).min().shift(1).values
    exHi = pd.Series(h).rolling(EXIT).max().shift(1).values
    exLo = pd.Series(l).rolling(EXIT).min().shift(1).values
    ema = d1.close.ewm(span=EMAD, adjust=False).mean()
    d1end = d1.index + pd.Timedelta(days=1)
    h4end = h4.index + pd.Timedelta(hours=4)
    # đóng cửa D1 và EMA của ngày D1 gần nhất đã đóng tại thời điểm nến H4 đóng
    pos_d = np.searchsorted(d1end.values, h4end.values, side="right") - 1
    trend = np.zeros(n)
    ok = pos_d >= EMAD
    trend[ok] = np.sign(d1.close.values[pos_d[ok]] - ema.values[pos_d[ok]])
    e20 = pd.Series(c).ewm(span=LATE_EMA, adjust=False).mean().values
    trades, events, late_tr = [], [], []
    side, entry, sl, ti = 0, 0.0, 0.0, -1
    lt = None   # lệnh MUA muộn đang mở: dict(entry, sl, i)
    for i in range(ENTRY + ATRN, n):
        if lt and i > lt["i"] and l[i] <= lt["sl"]:
            x = min(o[i], lt["sl"])
            late_tr.append(dict(t_in=h4end[lt["i"]], entry=lt["entry"], sl0=lt["sl"], t_out=h4.index[i], exit=x, why="SL"))
            events.append(dict(i=i, kind="late_sl", side=1, price=lt["sl"])); lt = None
        if side != 0 and i > ti:
            hit = (side > 0 and l[i] <= sl) or (side < 0 and h[i] >= sl)
            if hit:
                x = min(o[i], sl) if side > 0 else max(o[i], sl)
                trades.append(dict(side=side, t_in=h4end[ti], entry=entry, sl0=sl, t_out=h4.index[i], exit=x, why="SL"))
                events.append(dict(i=i, kind="sl", side=side, price=sl)); side = 0
            elif (side > 0 and c[i] < exLo[i]) or (side < 0 and c[i] > exHi[i]):
                trades.append(dict(side=side, t_in=h4end[ti], entry=entry, sl0=sl, t_out=h4end[i], exit=c[i], why="kênh 50"))
                events.append(dict(i=i, kind="exit", side=side, price=c[i], level=exLo[i] if side > 0 else exHi[i])); side = 0
            if side == 0 and lt:   # lệnh gốc đóng -> lệnh muộn đóng cùng, giá đóng nến
                late_tr.append(dict(t_in=h4end[lt["i"]], entry=lt["entry"], sl0=lt["sl"], t_out=h4end[i], exit=c[i], why="theo lệnh gốc"))
                events.append(dict(i=i, kind="late_exit", side=1, price=c[i])); lt = None
        if side > 0 and not lt and i - ti >= LATE_BARS and np.isfinite(atr[i]) \
                and (c[i] - entry) / abs(entry - sl) >= LATE_R and c[i - 1] < e20[i - 1] and c[i] > e20[i]:
            lt = dict(entry=c[i], sl=c[i] - ATRK * atr[i], i=i)
            events.append(dict(i=i, kind="late_entry", side=1, price=c[i], sl=lt["sl"], atr=atr[i], base_r=(c[i] - entry) / abs(entry - sl)))
        if side == 0 and np.isfinite(atr[i]):
            sig = 1 if c[i] > entHi[i] else -1 if c[i] < entLo[i] else 0
            if sig and trend[i] == sig:
                side, entry, ti = sig, c[i], i
                sl = entry - sig * ATRK * atr[i]
                events.append(dict(i=i, kind="entry", side=sig, price=entry, sl=sl, atr=atr[i]))
    for t in trades:
        t["R"] = (t["exit"] - t["entry"]) * t["side"] / abs(t["entry"] - t["sl0"])
    for t in late_tr:
        t["R"] = (t["exit"] - t["entry"]) / abs(t["entry"] - t["sl0"])
    last = n - 1
    state = dict(side=side, entry=entry if side else None, sl=sl if side else None, t_in=str(h4end[ti]) if side else None,
                 exit_level=(exLo[last] if side > 0 else exHi[last]) if side else None,
                 late=dict(entry=float(lt["entry"]), sl=float(lt["sl"]), t_in=str(h4end[lt["i"]])) if lt else None)
    # mức kích hoạt cho nến kế tiếp (gồm cả nến vừa đóng)
    nxt = dict(long=float(h[-ENTRY:].max()), short=float(l[-ENTRY:].min()),
               exit_long=float(l[-EXIT:].min()), exit_short=float(h[-EXIT:].max()),
               atr=float(atr[last]), trend=int(trend[last]), d1_close=float(d1.close.iloc[-1]), ema=float(ema.iloc[-1]),
               e20=float(e20[last]),
               late_ready=bool(side > 0 and not lt and last - ti >= LATE_BARS and (c[last] - entry) / abs(entry - sl) >= LATE_R),
               base_r=float((c[last] - entry) * side / abs(entry - sl)) if side else None)
    return h4, trades, events, state, nxt, late_tr


def lots(entry, sl, equity=EQUITY, risk=RISK, lev=LEV):
    """Khối lượng BTC theo % rủi ro; giới hạn giá trị lệnh <= vốn x đòn bẩy. Trả về (BTC, % rủi ro thật, ký quỹ USDT)."""
    dist = abs(entry - sl)
    raw = equity * risk / 100 / dist
    cap = equity * lev / entry
    qty = np.floor(min(raw, cap) / 0.001) * 0.001
    return round(float(qty), 3), round(float(qty * dist / equity * 100), 2), round(float(qty * entry / lev), 0)


def ftmo_lots(entry, sl, equity=FTMO_EQUITY, risk=FTMO_RISK, margin=FTMO_MARGIN):
    """Lot BTCUSD FTMO (1 lot = 1 BTC, bước 0,01), trần ký quỹ ~1:1. Trả về (lot, % rủi ro thật)."""
    dist = abs(entry - sl)
    raw = equity * risk / 100 / dist
    cap = equity * margin / 100 / entry
    q = np.floor(min(raw, cap) / 0.01 + 1e-9) * 0.01
    return round(float(q), 2), round(float(q * dist / equity * 100), 2)


def fetch_h1(days=260) -> pd.DataFrame:
    url = "https://data-api.binance.vision/api/v3/klines"
    end, rows = None, []
    while len(rows) < days * 24:
        p = {"symbol": "BTCUSDT", "interval": "1h", "limit": 1000}
        if end: p["endTime"] = end
        k = requests.get(url, params=p, timeout=30).json()
        if not k: break
        rows = k + rows
        end = k[0][0] - 1
    df = pd.DataFrame(rows, columns=list("tohlcv") + ["ct", "q", "n", "tb", "tq", "x"])
    df = df.drop_duplicates("t").sort_values("t")
    df.index = pd.to_datetime(df.t, unit="ms", utc=True)
    return df[list("ohlc")].astype(float).rename(columns=dict(o="open", h="high", l="low", c="close"))


def fmt(x): return f"{x:,.0f}".replace(",", ".")


def message(ev, h4):
    t = (h4.index[ev["i"]] + pd.Timedelta(hours=4)).strftime("%d/%m %H:%M")
    s = "LONG" if ev["side"] > 0 else "SHORT"
    if ev["kind"] == "entry":
        q, rp, mg = lots(ev["price"], ev["sl"])
        fl = ftmo_lots(ev["price"], ev["sl"])
        return (f"VÀO LỆNH {s} BTCUSDT (Binance)", f"Nến H4 đóng {t} UTC. Giá ~{fmt(ev['price'])}. "
                f"Cắt lỗ {fmt(ev['sl'])} (cách {fmt(ATRK*ev['atr'])}). Khối lượng {str(q).replace('.', ',')} BTC cho vốn {fmt(EQUITY)} USDT (mất ~{str(rp).replace(".", ",")}% nếu chạm cắt lỗ), "
                f"isolated {LEV:g}x, ký quỹ ~{fmt(mg)} USDT. Không đặt chốt lời: thoát khi có thông báo đóng lệnh. "
                f"Đặt cắt lỗ = giá khớp {'-' if ev['side']>0 else '+'} {fmt(ATRK*ev['atr'])}. "
                f"Nếu vào cả FTMO: {str(fl[0]).replace('.', ',')} lot BTCUSD (số dư {fmt(FTMO_EQUITY)}, mất ~{str(fl[1]).replace('.', ',')}% nếu chạm cắt lỗ; swap 30%/năm).", "high")
    if ev["kind"] == "late_entry":
        q, rp, mg = lots(ev["price"], ev["sl"])
        fl = ftmo_lots(ev["price"], ev["sl"])
        return ("MUA MUỘN BTCUSDT (tín hiệu phụ)", f"Nến H4 đóng {t} UTC. Lệnh MUA gốc đang lãi " + f"{ev['base_r']:.1f}R".replace(".", ",")
                + f", giá vừa lùi dưới rồi đóng lại trên EMA20 H4. Giá ~{fmt(ev['price'])}, cắt lỗ {fmt(ev['sl'])} (2 ATR). "
                f"Khối lượng {str(q).replace('.', ',')} BTC (mất ~{str(rp).replace('.', ',')}% vốn nếu chạm cắt lỗ), isolated {LEV:g}x. "
                f"Thoát cùng lúc với lệnh gốc. FTMO: {str(fl[0]).replace('.', ',')} lot. Tín hiệu phụ, mẫu nhỏ (23 lệnh kiểm định), có thể thua nhiều lệnh liền.", "high")
    if ev["kind"] == "late_exit":
        return ("ĐÓNG LỆNH MUA MUỘN BTCUSDT", f"Lệnh gốc vừa đóng ở nến {t} UTC, đóng luôn lệnh mua muộn (giá ~{fmt(ev['price'])}).", "high")
    if ev["kind"] == "late_sl":
        return ("MUA MUỘN BTCUSDT chạm cắt lỗ", f"Giá chạm cắt lỗ {fmt(ev['price'])} trong nến {t} UTC. Lệnh gốc vẫn giữ.", "default")
    if ev["kind"] == "exit":
        return (f"ĐÓNG LỆNH {s} BTCUSDT", f"Nến H4 đóng {t} UTC giá {fmt(ev['price'])} {'dưới đáy' if ev['side']>0 else 'trên đỉnh'} kênh 50 nến ({fmt(ev['level'])}). Đóng lệnh ngay.", "high")
    return (f"{s} BTCUSDT chạm cắt lỗ", f"Giá chạm cắt lỗ {fmt(ev['price'])} trong nến {t} UTC. Kiểm tra Binance lệnh đã đóng chưa.", "default")


def notify(title, body, prio="default"):
    notify_mod.send(title, body, 5 if prio == "high" else 3, "https://cindysalon.at/stock/ftmo.html", ["chart_with_upwards_trend"])


def main():
    h1 = fetch_h1()
    now_srv = server_index(pd.DatetimeIndex([pd.Timestamp.now(tz="UTC")]), BAR_OFFSET)[0]
    h4, d1 = bars(h1, BAR_OFFSET)
    h4c, trades, events, state, nxt, late_tr = simulate(h4, d1, now_srv)
    old = json.loads(OUT.read_text()) if OUT.exists() else {}
    last_bar = str(h4c.index[-1])
    prev = old.get("last_bar")
    new_ev = [e for e in events if prev and str(h4c.index[e["i"]]) > prev]
    if os.environ.get("NTFY_TEST") == "1":
        notify("Thử thông báo BTC H4 Binance", f"Kênh hoạt động. Trạng thái: {'đang ' + ('BUY' if state['side']>0 else 'SELL') if state['side'] else 'không có lệnh'}. Kích hoạt BUY > {fmt(nxt['long'])}, SELL < {fmt(nxt['short'])}.")
    t_open = pd.Timestamp(state["t_in"]) if state["side"] else None
    for e in new_ev:
        title, body, pr = message(e, h4c)
        if e["kind"] in ("exit", "sl"):
            tin = [t["t_in"] for t in trades if t["t_out"] >= h4c.index[e["i"]]][:1]
            if tin and tin[0] < TRACK_FROM:
                body += " (Lệnh này mở trước khi sếp theo dõi trên Binance, nếu sếp không có lệnh thì bỏ qua.)"
        notify(title, body, pr)
    def tl_lot(dist, est):
        q, rp, _ = lots(est, est - dist, risk=RISK / 2)
        fl = ftmo_lots(est, est - dist, risk=FTMO_RISK / 2)
        return (f"Khối lượng {str(q).replace('.', ',')} BTC (rủi ro {str(RISK / 2).replace('.', ',')}%, một nửa lệnh chính), "
                f"FTMO {str(fl[0]).replace('.', ',')} lot.")
    tlb, tmsg = tl_h4.block(h4c, (old.get("tl") or {}).get("last_bar"), fmt, tl_lot, "BTC", 0.0, 0.0012, 0.00083)
    for title, body, pr in tmsg:
        notify(title, body, pr)
    lot_now = lots(state["entry"], state["sl"]) if state["side"] else None
    tail = h4c.tail(300)
    out = {"generated": dt.datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC"), "last_bar": last_bar,
           "server_now": str(now_srv)[:16], "equity": EQUITY, "risk": RISK, "lev": LEV, "ftmo": {"equity": FTMO_EQUITY, "risk": FTMO_RISK, "margin": FTMO_MARGIN}, "venue": "binance", "tz": "UTC" if BAR_OFFSET == 0 else f"UTC+{BAR_OFFSET}",
           "state": state, "lot": lot_now, "next": nxt,
           "trades": [dict(side=t["side"], t_in=str(t["t_in"])[:16], entry=round(t["entry"], 1), sl=round(t["sl0"], 1),
                           t_out=str(t["t_out"])[:16], exit=round(t["exit"], 1), why=t["why"], R=round(t["R"], 2)) for t in trades[-30:]],
           "late_trades": [dict(t_in=str(t["t_in"])[:16], entry=round(t["entry"], 1), sl=round(t["sl0"], 1), t_out=str(t["t_out"])[:16],
                                exit=round(t["exit"], 1), why=t["why"], R=round(t["R"], 2)) for t in late_tr[-20:]],
           "bars": {"t": [int(x.timestamp()) for x in tail.index], "o": tail.open.round(1).tolist(), "h": tail.high.round(1).tolist(),
                    "l": tail.low.round(1).tolist(), "c": tail.close.round(1).tolist()}}
    out["track_from"] = str(TRACK_FROM.date())
    out["tl"] = tlb
    if old.get("last_bar") == last_bar and old.get("state") == json.loads(json.dumps(state, default=float)) and os.environ.get("FTMO_FORCE") != "1":
        print("không có nến mới, không ghi file"); return
    OUT.write_text(json.dumps(out, ensure_ascii=False, default=float), encoding="utf-8")
    print("last bar", last_bar, "prev", prev, "new events", len(new_ev), "state", state)


if __name__ == "__main__":
    main()
