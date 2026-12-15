"""Hệ Vàng H4 (XAU-02, kiểm định 15/12/2026 trong /mnt/project-files/trade-lab/BAO_CAO.md). CHỈ MUA, theo dõi trên giấy trước.
Quy tắc (nến H4 giờ UTC):
  MUA khi nến đóng trên EMA200, EMA50 trên EMA200 và MACD(12,26,9) vừa cắt lên đường tín hiệu.
  Chỉ vào nếu nến kế tiếp mở trong 07:00-19:59 UTC và không phải thứ Sáu. Vào ở giá mở nến kế.
  Cắt lỗ = giá vào - 2 x ATR14 (Wilder), chốt lời = giá vào + 4 x ATR14. Một lệnh mỗi lúc. Nến chạm cả hai -> tính cắt lỗ.
  Chiều BÁN đối xứng thua nhẹ trong kiểm định (-0,09R) nên không dùng.
Giá: PAXGUSDT 1h của Binance (1 PAXG = 1 ounce vàng, bám sát vàng giao ngay), bỏ giờ thị trường vàng đóng cửa
(thứ Sáu từ 21:00 UTC đến Chủ nhật 22:00 UTC). Lệch với XAUUSD của sàn vài USD, nên đặt cắt lỗ/chốt lời theo KHOẢNG CÁCH.
Mỗi giờ: tính lại toàn bộ, có sự kiện mới (tín hiệu mua / chạm cắt lỗ / chạm chốt lời) thì đẩy thông báo ntfy."""
import json, os, pathlib, datetime as dt
import numpy as np
import pandas as pd
import requests
import notify as notify_mod
import xau_side
import tl_h4

SLK, TPK, ATRN, COST = 2.0, 4.0, 14, 0.00012
OUT = pathlib.Path(__file__).resolve().parent.parent / "stock" / "data" / "xau.json"
EQUITY = float(os.environ.get("XAU_EQUITY", "9737"))   # số dư FTMO (USD)
RISK = float(os.environ.get("XAU_RISK", "0.5"))         # sếp chốt 15/12: vàng FTMO 0,5%, lệnh nhồi 0,25%
TRACK_FROM = pd.Timestamp(os.environ.get("XAU_TRACK_FROM", "2026-12-15"))  # UTC
AGG = {"open": "first", "high": "max", "low": "min", "close": "last"}


def ema(x, n): return pd.Series(x).ewm(span=n, adjust=False).mean().values


def atr(h, l, c, n=ATRN):
    pc = np.r_[c[0], c[:-1]]
    tr = np.maximum(h - l, np.maximum(abs(h - pc), abs(l - pc)))
    return pd.Series(tr).ewm(alpha=1 / n, adjust=False).mean().values


def weekday_only(h1: pd.DataFrame) -> pd.DataFrame:
    """Bỏ giờ vàng nghỉ: thứ Bảy, thứ Sáu >= 21h UTC, Chủ nhật < 22h UTC."""
    i = h1.index
    wk = ~((i.dayofweek == 5) | ((i.dayofweek == 4) & (i.hour >= 21)) | ((i.dayofweek == 6) & (i.hour < 22)))
    return h1[wk]


def to_h4(h1: pd.DataFrame, now_utc: pd.Timestamp | None = None) -> pd.DataFrame:
    d = weekday_only(h1).copy()
    d.index = d.index.tz_localize(None) if d.index.tz is not None else d.index
    h4 = d.resample("4h").agg(AGG).dropna()
    if now_utc is not None:   # bỏ nến chưa đóng
        h4 = h4[h4.index + pd.Timedelta(hours=4) <= now_utc]
    return h4


def entry_ok(t: pd.Timestamp) -> bool:
    return 7 <= t.hour < 20 and t.dayofweek != 4


def simulate(h4: pd.DataFrame):
    o, h, l, c = (h4[x].values for x in ("open", "high", "low", "close"))
    idx, n = h4.index, len(h4)
    a = atr(h, l, c)
    e50, e200 = ema(c, 50), ema(c, 200)
    m = ema(c, 12) - ema(c, 26); sg = ema(m, 9)
    trades, events, busy, pos, pending = [], [], -1, None, None
    for i in range(201, n):
        # lệnh đang mở: kiểm tra nến i (từ nến vào lệnh trở đi)
        if pos and i >= pos["j0"]:
            hit = None
            if i > pos["j0"] and o[i] <= pos["sl"]: hit = ("SL", o[i])
            elif l[i] <= pos["sl"]: hit = ("SL", pos["sl"])
            elif h[i] >= pos["tp"]: hit = ("TP", pos["tp"])
            if hit:
                e = pos["entry"]; risk = e - pos["sl0"]
                trades.append(dict(t_in=idx[pos["j0"]], entry=e, sl=pos["sl0"], tp=pos["tp"], t_out=idx[i] + pd.Timedelta(hours=4),
                                   exit=hit[1], why=hit[0], R=(hit[1] - e - COST * e) / risk))
                events.append(dict(i=i, kind=hit[0].lower(), price=hit[1], entry=e))
                busy, pos = i, None
        cross = c[i] > e200[i] and e50[i] > e200[i] and m[i - 1] < sg[i - 1] and m[i] > sg[i]
        if not cross: continue
        nxt = idx[i + 1] if i + 1 < n else idx[i] + pd.Timedelta(hours=4)
        if not entry_ok(nxt) or i + 1 <= busy or pos: continue
        dist = SLK * a[i]
        if COST * c[i] > 0.3 * dist: continue
        events.append(dict(i=i, kind="signal", price=c[i], atr=a[i], sl_d=dist, tp_d=TPK * a[i], t_entry=nxt))
        if i + 1 < n:
            e = o[i + 1]
            pos = dict(j0=i + 1, entry=e, sl=e - dist, sl0=e - dist, tp=e + TPK * a[i])
        else:
            pending = dict(t_entry=str(nxt), est=float(c[i]), sl_d=float(dist), tp_d=float(TPK * a[i]), atr=float(a[i]))
    last = n - 1
    state = dict(open=None, pending=pending)
    if pos:
        state["open"] = dict(t_in=str(idx[pos["j0"]]), entry=float(pos["entry"]), sl=float(pos["sl"]), tp=float(pos["tp"]),
                             now=float(c[last]), R=float((c[last] - pos["entry"]) / (pos["entry"] - pos["sl0"])))
    nxt = dict(close=float(c[last]), e50=float(e50[last]), e200=float(e200[last]), macd=float(m[last]), sig=float(sg[last]),
               atr=float(a[last]), trend=bool(c[last] > e200[last] and e50[last] > e200[last]))
    return trades, events, state, nxt


def lots(dist, equity=EQUITY, risk=RISK):
    """Lot XAUUSD (1 lot = 100 ounce, bước 0,01). dist = khoảng cách cắt lỗ (USD/ounce). Trả về (lot, USD mất nếu chạm cắt lỗ)."""
    q = np.floor(equity * risk / 100 / (dist * 100) / 0.01 + 1e-9) * 0.01
    return round(float(q), 2), round(float(q * 100 * dist), 0)


def fetch_h1(days=400) -> pd.DataFrame:
    url = "https://data-api.binance.vision/api/v3/klines"
    end, rows = None, []
    while len(rows) < days * 24:
        p = {"symbol": "PAXGUSDT", "interval": "1h", "limit": 1000}
        if end: p["endTime"] = end
        k = requests.get(url, params=p, timeout=30).json()
        if not k: break
        rows = k + rows
        end = k[0][0] - 1
    df = pd.DataFrame(rows, columns=list("tohlcv") + ["ct", "q", "n", "tb", "tq", "x"])
    df = df.drop_duplicates("t").sort_values("t")
    df.index = pd.to_datetime(df.t, unit="ms", utc=True)
    return df[list("ohlc")].astype(float).rename(columns=dict(o="open", h="high", l="low", c="close"))


def f2(x, d=2): return f"{x:,.{d}f}".replace(",", " ").replace(".", ",").replace(" ", ".")


def message(ev, h4):
    t = (h4.index[ev["i"]] + pd.Timedelta(hours=4)).strftime("%d/%m %H:%M")
    if ev["kind"] == "signal":
        q, usd = lots(ev["sl_d"])
        return ("MUA VÀNG (XAUUSD) - hệ H4, theo dõi giấy",
                f"Nến H4 đóng {t} UTC, giá ~{f2(ev['price'], 1)}. Vào MUA ở giá mở nến kế. "
                f"Cắt lỗ = giá khớp - {f2(ev['sl_d'], 1)} USD, chốt lời = giá khớp + {f2(ev['tp_d'], 1)} USD (2:1). "
                f"Nếu vào FTMO: {f2(q)} lot (số dư {f2(EQUITY, 0)}, rủi ro {f2(RISK, 1)}% ~ {f2(usd, 0)} USD). "
                f"Lợi thế yếu, chưa tính phí qua đêm.", "high")
    if ev["kind"] == "tp":
        return ("VÀNG chạm chốt lời", f"Lệnh mua vào {f2(ev['entry'], 1)} chạm chốt lời {f2(ev['price'], 1)} trong nến {t} UTC (+2R trước phí).", "default")
    return ("VÀNG chạm cắt lỗ", f"Lệnh mua vào {f2(ev['entry'], 1)} chạm cắt lỗ {f2(ev['price'], 1)} trong nến {t} UTC (-1R).", "default")


def notify(title, body, prio="default"):
    notify_mod.send(title, body, 5 if prio == "high" else 3, "https://cindysalon.at/stock/xau.html", ["moneybag"])


def stats(tr):
    if not tr: return dict(n=0)
    R = np.array([t["R"] for t in tr])
    return dict(n=len(R), win=round(float((R > 0).mean()) * 100, 0), avgR=round(float(R.mean()), 2), sumR=round(float(R.sum()), 1))


NAMES = {1: "MUA Fib 38,2", -1: "BÁN dưới EMA20"}


def side_block(h1, now_utc, old_side):
    """Hai quy tắc phụ (rủi ro cao). Trả về (dict cho JSON, danh sách (title, body, prio) cần báo)."""
    h4s, d1 = xau_side.frames(h1, now_utc)
    out, msgs = {"last_bar": str(h4s.index[-1])}, []
    prev = (old_side or {}).get("last_bar")
    for side, key in ((1, "buy"), (-1, "sell")):
        tr, ev, op, pen = xau_side.run(h4s, d1, side)
        def st(x):
            if not x: return dict(n=0)
            R = np.array([t["R"] for t in x]); return dict(n=len(R), win=round(float((R > 0).mean()) * 100), avgR=round(float(R.mean()), 2))
        out[key] = {"open": op, "pending": pen, "lot_pending": lots(pen["sl_d"]) if pen else None,
                    "stats_2026": st([t for t in tr if t["t_in"] >= pd.Timestamp("2026-01-01")]),
                    "stats_2025": st([t for t in tr if pd.Timestamp("2025-01-01") <= t["t_in"] < pd.Timestamp("2026-01-01")]),
                    "trades": [dict(t_in=str(t["t_in"])[:16], entry=round(t["entry"], 1), sl=round(t["sl"], 1), tp=round(t["tp"], 1), t_out=str(t["t_out"])[:16],
                                    exit=round(t["exit"], 1), why=t["why"], R=round(t["R"], 2)) for t in tr[-25:]]}
        nm = NAMES[side]
        for e in ev:
            if not prev or str(h4s.index[e["i"]]) <= prev: continue
            t = (h4s.index[e["i"]] + pd.Timedelta(hours=4)).strftime("%d/%m %H:%M")
            if e["kind"] == "signal":
                q, usd = lots(e["sl_d"])
                msgs.append((f"BÁN VÀNG (tín hiệu phụ, rủi ro cao)", f"Nến H4 đóng {t} UTC dưới EMA20 trong xu hướng giảm, giá ~{f2(e['est'], 1)}. Bán ở giá mở nến kế. "
                             f"Cắt lỗ = giá khớp + {f2(e['sl_d'], 1)} USD, chốt lời = giá khớp - {f2(e['sl_d'], 1)} USD (1R), tối đa 10 ngày. FTMO {f2(q)} lot (~{f2(usd, 0)} USD). "
                             f"Chỉ có lãi 2025-2026, 2004-2019 âm.", "high"))
            elif e["kind"] == "fill":
                msgs.append((f"Lệnh chờ MUA VÀNG Fib 38,2 đã khớp", f"Khớp ~{f2(e['price'], 1)} trong nến {t} UTC. Cắt lỗ {f2(e['sl'], 1)}, chốt lời {f2(e['tp'], 1)} (theo PAXG, chỉnh theo khoảng cách), tối đa 10 ngày.", "high"))
            else:
                why = {"SL": "chạm cắt lỗ", "TP": "chạm chốt lời", "hết 10 ngày": "hết 10 ngày, đóng theo giá"}[e["kind"]]
                msgs.append((f"VÀNG {nm}: {why}", f"Lệnh vào {f2(e['entry'], 1)} {why} {f2(e['price'], 1)} (nến {t} UTC).", "default"))
        if side == 1 and prev:   # lệnh chờ mua: báo khi mới đặt / đổi mức / hủy
            po = ((old_side or {}).get(key) or {}).get("pending")
            if pen and (not po or abs((po.get("level") or 0) - pen["level"]) > 0.5):
                q, usd = lots(pen["sl_d"])
                msgs.append(("Đặt lệnh chờ MUA VÀNG Fib 38,2 (tín hiệu phụ, rủi ro cao)",
                             f"Sóng tăng {f2(pen['base'], 1)} -> {f2(pen['peak'], 1)}. Lệnh chờ mua ở ~{f2(pen['level'], 1)} (PAXG; trên XAUUSD lấy đỉnh/đáy sóng của sàn), "
                             f"cắt lỗ dưới {f2(pen['sl_d'], 1)} USD, chốt lời trên {f2(pen['sl_d'], 1)} USD (1R). FTMO {f2(q)} lot (~{f2(usd, 0)} USD). "
                             f"Hủy nếu giá vượt đỉnh {f2(pen['peak'], 1)} hoặc thủng {f2(pen['base'], 1)}. Chỉ có lãi 2020-2026, 2004-2019 âm.", "high"))
            elif po and not pen and not any(e["kind"] == "fill" and str(h4s.index[e["i"]]) > prev for e in ev):
                msgs.append(("Hủy lệnh chờ MUA VÀNG Fib 38,2", "Sóng tăng đã hết hiệu lực (vượt đỉnh, thủng đáy sóng hoặc quá 40 nến) mà chưa khớp. Xoá lệnh chờ trên MT5.", "default"))
    return out, msgs


def build(h1, now_utc, old):
    h4 = to_h4(h1, now_utc)
    trades, events, state, nxt = simulate(h4)
    last_bar = str(h4.index[-1])
    prev = old.get("last_bar")
    new_ev = [e for e in events if prev and str(h4.index[e["i"]]) > prev]
    tail = h4.tail(300)
    e50, e200 = ema(h4.close.values, 50)[-len(tail):], ema(h4.close.values, 200)[-len(tail):]
    yr = [t for t in trades if t["t_in"] >= h4.index[-1] - pd.Timedelta(days=365)]
    out = {"generated": dt.datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC"), "last_bar": last_bar, "src": "PAXGUSDT Binance (≈ vàng giao ngay)",
           "equity": EQUITY, "risk": RISK, "track_from": str(TRACK_FROM.date()),
           "state": state, "next": nxt, "lot_open": lots(state["open"]["entry"] - state["open"]["sl"]) if state["open"] else None,
           "lot_pending": lots(state["pending"]["sl_d"]) if state["pending"] else None,
           "stats_1y": stats(yr),
           "trades": [dict(t_in=str(t["t_in"])[:16], entry=round(t["entry"], 1), sl=round(t["sl"], 1), tp=round(t["tp"], 1),
                           t_out=str(t["t_out"])[:16], exit=round(t["exit"], 1), why=t["why"], R=round(t["R"], 2)) for t in trades[-40:]],
           "bars": {"t": [int(x.timestamp()) for x in tail.index], "o": tail.open.round(1).tolist(), "h": tail.high.round(1).tolist(),
                    "l": tail.low.round(1).tolist(), "c": tail.close.round(1).tolist(),
                    "e50": np.round(e50, 1).tolist(), "e200": np.round(e200, 1).tolist()}}
    sb, smsg = side_block(h1, now_utc, old.get("side"))
    out["side"] = sb
    h4s, _ = xau_side.frames(h1, now_utc)
    tl_lot = lambda dist, est: "FTMO {} lot XAUUSD (rủi ro {}%, một nửa lệnh chính).".format(f2(lots(dist, risk=RISK / 2)[0]), f2(RISK / 2, 1))
    tlb, tmsg = tl_h4.block(h4s, (old.get("tl") or {}).get("last_bar"), lambda x: f2(x, 1), tl_lot, "VÀNG", 0.4, 0.0, 0.0001)
    out["tl"] = tlb; smsg += tmsg
    # EMA20 của quy tắc BÁN (tính trên nến H4 gồm cả cuối tuần như quy tắc), gắn vào trục thời gian của chart
    e20 = h4s.close.ewm(span=20).mean().reindex(pd.to_datetime(out["bars"]["t"], unit="s"), method="ffill")
    out["bars"]["e20"] = [None if pd.isna(x) else round(float(x), 1) for x in e20]
    return h4, out, new_ev, smsg


def main():
    old = json.loads(OUT.read_text()) if OUT.exists() else {}
    now_utc = pd.Timestamp.now(tz="UTC").tz_localize(None)
    h4, out, new_ev, smsg = build(fetch_h1(), now_utc, old)
    if os.environ.get("NTFY_TEST") == "1":
        notify("Thử thông báo Vàng H4", f"Kênh hoạt động. {'Đang có lệnh mua' if out['state']['open'] else 'Không có lệnh'}.")
    for e in new_ev:
        title, body, pr = message(e, h4)
        notify(title, body, pr)
    for title, body, pr in smsg:
        notify(title, body, pr)
    if old.get("last_bar") == out["last_bar"] and (old.get("side") or {}).get("last_bar") == out["side"]["last_bar"] and os.environ.get("FTMO_FORCE") != "1":
        print("không có nến mới, không ghi file"); return
    OUT.write_text(json.dumps(out, ensure_ascii=False, default=float), encoding="utf-8")
    print("last bar", out["last_bar"], "new events", len(new_ev), "state", out["state"])


if __name__ == "__main__":
    main()
