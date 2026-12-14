"""LỆNH TEST BTC trong ngày (chỉ để theo dõi, KHÔNG phải khuyến nghị: kiểu này lỗ trong kiểm định 2017-2026).
Kiểu: phá đỉnh/đáy hôm qua theo xu hướng ngày.
- Xu hướng ngày: giá đóng cửa D1 hôm qua so với EMA50 (D1). Trên = chỉ Mua, dưới = chỉ Bán.
- Từ 00:00 đến 20:00 UTC: nến H1 đầu tiên đóng cửa trên đỉnh hôm qua (xu hướng lên) -> Mua; dưới đáy hôm qua (xu hướng xuống) -> Bán.
  Vào ở giá mở nến H1 kế tiếp. Mỗi ngày tối đa 1 lệnh.
- Cắt lỗ 250 USD, chốt lời 1.000 USD, chưa chạm thì đóng 23:00 UTC.
- Chấm bằng nến H1 Binance; nếu một nến chạm cả cắt lỗ lẫn chốt lời thì tính là thua (thận trọng).
Nhật ký: stock/data/btc_test.json (lệnh từ TRACK_FROM được giữ cố định, không viết lại)."""
import json, os, pathlib, datetime as dt
import numpy as np
import pandas as pd
import notify as notify_mod
from ftmo import fetch_h1, fmt

SL_USD, TP_USD, LAST_ENTRY_H, EXIT_H, EMAN = 250.0, 1000.0, 20, 23, 50
FEE = 0.0014   # phí + trượt giá khứ hồi ~0,14% giá trị lệnh
OUT = pathlib.Path(__file__).resolve().parent.parent / "stock" / "data" / "btc_test.json"
TRACK_FROM = os.environ.get("BTC_TEST_FROM", "2026-12-15")
URL = "https://cindysalon.at/stock/btc.html"


def simulate(h1: pd.DataFrame, now: pd.Timestamp):
    h1 = h1[h1.index + pd.Timedelta(hours=1) <= now]           # chỉ nến đã đóng
    d1 = h1.resample("1D").agg({"open": "first", "high": "max", "low": "min", "close": "last"}).dropna()
    d1 = d1[d1.index + pd.Timedelta(days=1) <= now]
    ema = d1.close.ewm(span=EMAN, adjust=False).mean()
    trend = np.sign(d1.close - ema)
    trades = []
    for day, g in h1.groupby(h1.index.normalize()):
        prev = day - pd.Timedelta(days=1)
        if prev not in d1.index or d1.index.get_loc(prev) < EMAN: continue
        tr, ph, pl = trend[prev], d1.high[prev], d1.low[prev]
        if tr == 0: continue
        sig = None
        for t, c in g.close.items():
            te = t + pd.Timedelta(hours=1)
            if te.hour >= LAST_ENTRY_H or te.normalize() != day: break
            if tr > 0 and c > ph: sig = (te, 1, ph); break
            if tr < 0 and c < pl: sig = (te, -1, pl); break
        if not sig: continue
        te, side, lvl = sig
        end = day + pd.Timedelta(hours=EXIT_H)
        path = h1[(h1.index >= te) & (h1.index < end)]
        if path.empty:     # nến vào chưa có
            entry = float(g.close[te - pd.Timedelta(hours=1)])
        else:
            entry = float(path.open.iloc[0])
        sl, tp = entry - side * SL_USD, entry + side * TP_USD
        out = None
        for t, r in path.iterrows():
            hs = r.low <= sl if side > 0 else r.high >= sl
            ht = r.high >= tp if side > 0 else r.low <= tp
            if hs: out = (t + pd.Timedelta(hours=1), sl, "sl"); break
            if ht: out = (t + pd.Timedelta(hours=1), tp, "tp"); break
        if out is None and len(path) and path.index[-1] + pd.Timedelta(hours=1) >= end:
            out = (end, float(path.close.iloc[-1]), "eod")
        d = dict(day=str(day.date()), side=side, t_in=te.strftime("%Y-%m-%d %H:%M"), level=round(float(lvl), 1),
                 entry=round(entry, 1), sl=round(sl, 1), tp=round(tp, 1))
        if out:
            pnl = side * (out[1] - entry) - FEE * entry
            d.update(t_out=out[0].strftime("%Y-%m-%d %H:%M"), exit=round(float(out[1]), 1), why=out[2],
                     usd=round(pnl, 1), pct=round(pnl / entry * 100, 3))
        trades.append(d)
    return trades, d1, trend


def stats(ts):
    c = [t for t in ts if "usd" in t]
    if not c: return dict(n=0)
    w = sum(t["usd"] > 0 for t in c)
    return dict(n=len(c), win=w, avg_pct=round(float(np.mean([t["pct"] for t in c])), 3),
                usd=round(sum(t["usd"] for t in c), 0))


def main():
    now = pd.Timestamp.now(tz="UTC").tz_localize(None).floor("min")
    h1 = fetch_h1(days=200)
    h1.index = h1.index.tz_localize(None)
    sim, d1, trend = simulate(h1, now)
    old = json.loads(OUT.read_text()) if OUT.exists() else {}
    journal = {t["day"]: t for t in old.get("journal", [])}
    events = []
    for t in sim:
        if t["day"] < TRACK_FROM: continue
        o = journal.get(t["day"])
        if o is None:
            journal[t["day"]] = t; events.append(("in", t))
            if "why" in t: events.append(("out", t))
        elif "why" not in o and "why" in t:
            o.update({k: t[k] for k in ("t_out", "exit", "why", "usd", "pct")}); events.append(("out", o))
    jl = sorted(journal.values(), key=lambda x: x["day"])
    last = d1.index[-1]
    today = now.normalize()
    tr = int(trend.iloc[-1]) if last == today - pd.Timedelta(days=1) else 0
    nxt = dict(day=str(today.date()), trend=tr, high=round(float(d1.high.iloc[-1]), 1), low=round(float(d1.low.iloc[-1]), 1),
               ema=round(float(d1.close.ewm(span=EMAN, adjust=False).mean().iloc[-1]), 1), close=round(float(d1.close.iloc[-1]), 1))
    recent = [t for t in sim if t["day"] >= str((today - pd.Timedelta(days=90)).date())]
    out = {"generated": now.strftime("%Y-%m-%d %H:%M UTC"), "rules": dict(sl=SL_USD, tp=TP_USD, last_entry_h=LAST_ENTRY_H, exit_h=EXIT_H, ema=EMAN, fee=FEE),
           "track_from": TRACK_FROM, "today": nxt, "price": round(float(h1.close.iloc[-1]), 1),
           "journal": jl, "journal_stats": stats(jl), "recent": recent[-40:], "recent_stats": stats(recent)}
    # sếp (14/12): chỉ báo điện thoại khi có lệnh thật; lệnh TEST chỉ ghi trên web
    for kind, t in (events if os.environ.get("BTC_TEST_NOTIFY") == "1" else []):
        s = "MUA" if t["side"] > 0 else "BÁN"
        if kind == "in":
            notify_mod.send(f"TEST BTC trong ngày: {s} (lệnh thử)",
                            f"LỆNH TEST, không phải khuyến nghị. {s} ~{fmt(t['entry'])} lúc {t['t_in'][11:]} UTC, cắt lỗ {fmt(t['sl'])}, "
                            f"chốt lời {fmt(t['tp'])}, chưa chạm thì đóng 23:00 UTC. App tự chấm kết quả.", 2, URL, ["test_tube"])
        else:
            kq = {"tp": "chạm chốt lời", "sl": "chạm cắt lỗ", "eod": "đóng cuối ngày"}[t["why"]]
            notify_mod.send(f"TEST BTC trong ngày: kết thúc ({kq})",
                            f"Lệnh test {s} {t['day']}: {kq} ở {fmt(t['exit'])}, {'lãi' if t['usd'] > 0 else 'lỗ'} {fmt(abs(t['usd']))} USD/1 BTC sau phí.", 2, URL, ["test_tube"])
    keep = {k: v for k, v in old.items() if k not in ("generated", "price")}
    if keep == {k: v for k, v in json.loads(json.dumps(out)).items() if k not in ("generated", "price")} and os.environ.get("FTMO_FORCE") != "1":
        print("không có thay đổi"); return
    OUT.write_text(json.dumps(out, ensure_ascii=False), encoding="utf-8")
    print("events", events, "today", nxt, "recent", out["recent_stats"])


if __name__ == "__main__":
    main()
