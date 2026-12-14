"""Hệ BTC giữ 3-5 ngày cho tài khoản FTMO (quy tắc chốt 14/12/2026, fable-research/QUY_TAC_FTMO_3-5_NGAY.md).
Chỉ MUA, mỗi lúc 1 lệnh. Nến ngày theo giờ server FTMO (New York + 7h, đóng 22:00 UTC mùa đông / 21:00 mùa hè).
Vào khi nến ngày đóng > SMA50, > SMA200 và > đỉnh 5 nến ngày trước. SL = 1,5 x ATR14 ngày, TP = 3R, đóng sau 120 giờ.
Chạy mỗi giờ: tính lại toàn bộ lệnh trên nến 1h, có sự kiện mới (vào / chạm SL / chạm TP / hết 5 ngày) thì đẩy thông báo ntfy."""
import json, os, pathlib, datetime as dt
import numpy as np
import pandas as pd
import notify as notify_mod
from ftmo import fetch_h1, server_index, fmt

SMA_S, SMA_L, BRK, ATRN, SLK, TPR, HOLD_H = 50, 200, 5, 14, 1.5, 3.0, 120
OUT = pathlib.Path(__file__).resolve().parent.parent / "stock" / "data" / "ftmo35.json"
EQUITY = float(os.environ.get("FTMO35_EQUITY", "9737"))   # số dư FTMO (USD)
RISK = float(os.environ.get("FTMO35_RISK", "2"))           # % rủi ro mỗi lệnh (sếp chưa chốt, tạm 2%)
TRACK_FROM = pd.Timestamp(os.environ.get("FTMO35_TRACK_FROM", "2026-12-15"))  # UTC


def daily(h1: pd.DataFrame) -> pd.DataFrame:
    """Nến ngày theo giờ server. Cột t_close = thời điểm đóng nến (UTC, naive)."""
    d = h1.copy()
    d.index = server_index(d.index)
    D = d.resample("1D").agg({"open": "first", "high": "max", "low": "min", "close": "last"}).dropna()
    # giờ đóng theo UTC: nửa đêm server của ngày kế tiếp, đổi ngược bằng New York
    srv_close = D.index + pd.Timedelta(days=1)
    ny = (srv_close - pd.Timedelta(hours=7)).tz_localize("America/New_York", nonexistent="shift_forward", ambiguous=False)
    D["t_close"] = ny.tz_convert("UTC").tz_localize(None)
    return D


def lots(entry, sl, equity=EQUITY, risk=RISK):
    dist = abs(entry - sl)
    q = np.floor(equity * risk / 100 / dist / 0.01 + 1e-9) * 0.01
    return round(float(q), 2), round(float(q * dist), 0)


def simulate(h1: pd.DataFrame, now_utc: pd.Timestamp):
    hi = h1.index.tz_localize(None)
    h1 = h1[hi + pd.Timedelta(hours=1) <= now_utc]          # chỉ nến 1h đã đóng
    hi = h1.index.tz_localize(None)
    D = daily(h1)
    D = D[D.t_close <= now_utc]                              # chỉ nến ngày đã đóng
    c = D.close
    ms, ml = c.rolling(SMA_S).mean(), c.rolling(SMA_L).mean()
    brk = D.high.shift(1).rolling(BRK).max()
    pc = c.shift(1)
    atr = pd.concat([D.high - D.low, (D.high - pc).abs(), (D.low - pc).abs()], axis=1).max(axis=1).rolling(ATRN).mean()
    cond = (c > ms) & (c > ml) & (c > brk)
    hh, hl, hc = h1.high.values, h1.low.values, h1.close.values
    pos = hi.searchsorted(D.t_close)       # nến 1h đầu tiên sau khi nến ngày đóng
    trades, events, state = [], [], None
    free = pd.Timestamp.min
    for k in range(SMA_L, len(D)):
        if not cond.iloc[k] or D.t_close.iloc[k] < free:
            continue
        t_in, en, a = D.t_close.iloc[k], float(c.iloc[k]), float(atr.iloc[k])
        sl, tp, due = en - SLK * a, en + SLK * a * TPR, t_in + pd.Timedelta(hours=HOLD_H)
        events.append(dict(t=t_in, kind="entry", price=en, sl=sl, tp=tp, due=due))
        ex, why, t_out = None, None, None
        for j in range(pos[k], len(hi)):
            if hi[j] >= due:
                break
            if hl[j] <= sl: ex, why, t_out = sl, "cắt lỗ", hi[j] + pd.Timedelta(hours=1); break
            if hh[j] >= tp: ex, why, t_out = tp, "chốt lời", hi[j] + pd.Timedelta(hours=1); break
        if ex is None and now_utc >= due and pos[k] < len(hi):
            jj = min(hi.searchsorted(due) - 1, len(hi) - 1)
            ex, why, t_out = float(hc[jj]), "hết 5 ngày", due
        if ex is None:
            state = dict(entry=en, sl=sl, tp=tp, t_in=str(t_in)[:16], due=str(due)[:16], atr=a)
            break
        kind = {"cắt lỗ": "sl", "chốt lời": "tp"}.get(why, "time")
        events.append(dict(t=t_out, kind=kind, price=ex, entry=en))
        trades.append(dict(t_in=str(t_in)[:16], entry=round(en, 1), sl=round(sl, 1), tp=round(tp, 1), t_out=str(t_out)[:16],
                           exit=round(ex, 1), why=why, R=round((ex - en) / (en - sl), 2)))
        free = t_out
    last = len(D) - 1
    nxt = dict(close=float(c.iloc[last]), sma50=float(ms.iloc[last]), sma200=float(ml.iloc[last]),
               high5=float(D.high.iloc[-BRK:].max()), atr=float(atr.iloc[last]),
               next_close=str(daily_next_close(D))[:16], last_day_close=str(D.t_close.iloc[last])[:16])
    nxt["trigger"] = max(nxt["sma50"], nxt["sma200"], nxt["high5"])
    return D, trades, events, state, nxt


def daily_next_close(D):
    last = D.index[-1] + pd.Timedelta(days=2)
    ny = (last - pd.Timedelta(hours=7)).tz_localize("America/New_York", nonexistent="shift_forward", ambiguous=False)
    return ny.tz_convert("UTC").tz_localize(None)


def prague(t):
    return pd.Timestamp(t).tz_localize("UTC").tz_convert("Europe/Prague").strftime("%d/%m %H:%M")


def message(ev):
    if ev["kind"] == "entry":
        q, loss = lots(ev["price"], ev["sl"])
        return ("FTMO: MUA BTCUSD (giữ tối đa 5 ngày)",
                f"Nến ngày đóng {prague(ev['t'])} giờ Séc, giá ~{fmt(ev['price'])}. Cắt lỗ {fmt(ev['sl'])}, chốt lời {fmt(ev['tp'])}. "
                f"Khối lượng {str(q).replace('.', ',')} lot cho số dư {fmt(EQUITY)} USD (mất ~{fmt(loss)} USD nếu chạm cắt lỗ, rủi ro {RISK:g}%). "
                f"Chưa chạm thì đóng lúc {prague(ev['due'])} giờ Séc.", "high")
    if ev["kind"] == "time":
        return ("FTMO: ĐÓNG LỆNH BTCUSD (hết 5 ngày)", f"Đã đủ 5 ngày, giá ~{fmt(ev['price'])}. Đóng lệnh ngay trên MT5.", "high")
    if ev["kind"] == "tp":
        return ("FTMO: BTCUSD chạm chốt lời", f"Giá chạm {fmt(ev['price'])}. Kiểm tra MT5 lệnh đã đóng chưa.", "default")
    return ("FTMO: BTCUSD chạm cắt lỗ", f"Giá chạm {fmt(ev['price'])}. Kiểm tra MT5 lệnh đã đóng chưa.", "default")


def notify(title, body, prio="default"):
    notify_mod.send(title, body, 5 if prio == "high" else 3, "https://cindysalon.at/stock/ftmo35.html", ["calendar"])


def main(h1=None, now_utc=None):
    h1 = fetch_h1(days=480) if h1 is None else h1
    now_utc = pd.Timestamp.now(tz="UTC").tz_localize(None) if now_utc is None else now_utc
    D, trades, events, state, nxt = simulate(h1, now_utc)
    old = json.loads(OUT.read_text()) if OUT.exists() else {}
    prev = pd.Timestamp(old["checked"]) if old.get("checked") else None
    new_ev = [e for e in events if prev is not None and e["t"] > prev and e["t"] >= TRACK_FROM]
    if os.environ.get("NTFY_TEST") == "1":
        notify("Thử thông báo FTMO 3-5 ngày", f"Kênh hoạt động. {'Đang có lệnh MUA' if state else 'Chưa có lệnh'}. Mua khi nến ngày đóng trên {fmt(nxt['trigger'])}.")
    for e in new_ev:
        notify(*message(e))
    out = {"generated": dt.datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC"), "checked": str(now_utc)[:16],
           "equity": EQUITY, "risk": RISK, "track_from": str(TRACK_FROM.date()),
           "state": state, "lot": lots(state["entry"], state["sl"]) if state else None, "next": nxt,
           "price": float(h1.close.iloc[-1]), "trades": trades[-30:],
           "bars": {"t": [int(pd.Timestamp(x).timestamp()) for x in D.index[-200:]],
                    **{k[0]: D[k].iloc[-200:].round(1).tolist() for k in ("open", "high", "low", "close")},
                    "sma50": D.close.rolling(SMA_S).mean().iloc[-200:].round(1).tolist(),
                    "sma200": D.close.rolling(SMA_L).mean().iloc[-200:].round(1).tolist()}}
    same_day = old.get("next", {}).get("last_day_close") == nxt["last_day_close"]
    if same_day and not new_ev and old.get("state") == json.loads(json.dumps(state, default=float)) and os.environ.get("FTMO_FORCE") != "1" and OUT.exists():
        print("không có gì mới, không ghi file"); return out
    OUT.write_text(json.dumps(out, ensure_ascii=False, default=float), encoding="utf-8")
    print("ngày", nxt["last_day_close"], "sự kiện mới", len(new_ev), "lệnh", state)
    return out


if __name__ == "__main__":
    main()
