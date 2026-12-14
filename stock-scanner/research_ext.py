"""Nghiên cứu: lọc 'giá đã chạy xa' cho tín hiệu vượt đỉnh 55 phiên, và biến thể mua hồi sau breakout.
Chạy trên GitHub runner (cần mạng VN). In kết quả ra log."""
from concurrent.futures import ThreadPoolExecutor
import numpy as np
import pandas as pd
import fetch
import signals as S
from run import UNIVERSE

core = [s for ex, lst in UNIVERSE.items() for s in lst]
def load(s):
    try:
        return S.enrich(fetch.get_ohlc(s, 4200))
    except Exception as e:
        print("lỗi", s, e)
        return None

with ThreadPoolExecutor(4) as ex:
    loaded = list(ex.map(load, core))
named = {s: f for s, f in zip(core, loaded) if f is not None}
frames = list(named.values())
print("mã:", len(frames))

for f in frames:
    c, atr = f.close, f.atr
    f["ext"] = (c - f.ema20) / atr
    f["r20"] = c / c.shift(20) - 1
    f["room1y"] = f.high.shift(1).rolling(250, min_periods=200).max() / c - 1   # dư địa tới đỉnh 1 năm
    f["room3y"] = f.high.shift(1).rolling(750, min_periods=500).max() / c - 1   # dư địa tới đỉnh 3 năm
    b = f.p_breakout55
    # mua hồi sau breakout: trong 15 phiên sau breakout, giá chạm EMA20 rồi đóng cửa tăng, vẫn trên EMA50
    recent_b = b.rolling(15).max().shift(1).fillna(0).astype(bool)
    f["p_bo_pull"] = recent_b & (f.low <= f.ema20 * 1.01) & (c > f.open) & (c > f.ema50)
    f["p_bo_pull"] = f.p_bo_pull & ~f.p_bo_pull.shift(1).fillna(False).astype(bool)

SPLIT = pd.Timestamp("2020-01-01")

def sim(fs, key):
    t = S.trade_sim(fs, key, 1, "vn")
    return t

def sub_frames(mask_fn, key="breakout55"):
    out = []
    for f in frames:
        g = f.copy()
        g["p_" + key] = g["p_" + key] & mask_fn(g)
        out.append(g)
    return out

def per(key, mask=lambda g: True):
    res = []
    for lo, hi in ((None, SPLIT), (SPLIT, None)):
        def m(g, lo=lo, hi=hi):
            mm = pd.Series(True, index=g.index)
            if lo is not None: mm &= g.time >= lo
            if hi is not None: mm &= g.time < hi
            return mm & mask(g)
        t = S.trade_sim(sub_frames(m, key), key, 1, "vn")
        res.append(t)
    return res

def fmt(t):
    return "  n<15" if not t else f"n={t['n']:4d} win={t['win']*100:4.1f}% avg={t['avg']*100:+.2f}% hold={t['hold']:.0f}"

rows = [("breakout55 (tất cả)", "breakout55", lambda g: True)]
for lo, hi in ((-9, 1), (1, 2), (2, 3), (3, 4), (4, 99)):
    rows.append((f"breakout55 ext {lo}..{hi} ATR", "breakout55", lambda g, lo=lo, hi=hi: (g.ext >= lo) & (g.ext < hi)))
for lo, hi in ((-1, .05), (.05, .1), (.1, .2), (.2, .4), (.4, 9)):
    rows.append((f"breakout55 tăng20p {lo:.0%}..{hi:.0%}", "breakout55", lambda g, lo=lo, hi=hi: (g.r20 >= lo) & (g.r20 < hi)))
for lo, hi in ((0, 60), (60, 70), (70, 80), (80, 101)):
    rows.append((f"breakout55 RSI {lo}..{hi}", "breakout55", lambda g, lo=lo, hi=hi: (g.rsi >= lo) & (g.rsi < hi)))
for col, lab in (("room1y", "đỉnh 1 năm"), ("room3y", "đỉnh 3 năm")):
    for lo, hi in ((-9, 0), (0, .05), (.05, .15), (.15, .3), (.3, 99)):
        rows.append((f"breakout55 cách {lab} {lo:.0%}..{hi:.0%}", "breakout55", lambda g, lo=lo, hi=hi, col=col: (g[col] >= lo) & (g[col] < hi)))
rows.append(("breakout55 ext<2 & RSI<75", "breakout55", lambda g: (g.ext < 2) & (g.rsi < 75)))
rows.append(("MUA HỒI sau breakout (chạm EMA20)", "bo_pull", lambda g: True))
rows.append(("MUA HỒI sau breakout, ext<1", "bo_pull", lambda g: g.ext < 1))

print(f"{'Bộ lọc':40s} | 2014-2019 | 2020-nay")
for name, key, mask in rows:
    a, b = per(key, mask)
    print(f"{name:40s} | {fmt(a)} | {fmt(b)}")

print()
for s in ("BFC", "KLB"):
    f = named.get(s)
    if f is None:
        try:
            f = S.enrich(fetch.get_ohlc(s, 4200))
        except Exception as e:
            print(s, "lỗi", e); continue
    c = float(f.close.iloc[-1])
    for n, lab in ((250, "1 năm"), (750, "3 năm"), (len(f), "toàn bộ")):
        t = f.tail(n)
        i = t.high.idxmax()
        print(f"{s}: giá {c} | đỉnh {lab}: {t.high.max()} ngày {f.time[i].date()} (cách {t.high.max()/c-1:+.1%}) | dữ liệu từ {f.time.iloc[0].date()}")
    print(f"   ext EMA20 {(c-f.ema20.iloc[-1])/f.atr.iloc[-1]:.1f} ATR, RSI {f.rsi.iloc[-1]:.0f}, tăng 20 phiên {c/f.close.iloc[-21]-1:+.1%}")

print()
print("=== MÔ HÌNH GIÁ (pivot): 20 phiên sau phá vỡ, edge so với nền; lệnh thật theo quy tắc app (T+2, phí+thuế 0,4%) ===")
st = S.pattern_stats(frames)
print(f"{'Mô hình':38s} {'n':>5s} {'đúng':>6s} {'nền':>5s} {'edge':>7s} {'14-19':>7s} {'20-nay':>7s} | lệnh thật 14-19 | lệnh thật 20-nay")
for k in list(S.geo.GEO) + ["double_bottom", "double_top"]:
    x = st[k]
    if not x.get("n"):
        print(f"{x['name']:38s} 0"); continue
    p1, p2 = x["periods"]
    tr = per(k, lambda g: True) if True else None
    d = x["dir"]
    tr = []
    for lo, hi in ((None, SPLIT), (SPLIT, None)):
        def m(g, lo=lo, hi=hi):
            mm = pd.Series(True, index=g.index)
            if lo is not None: mm &= g.time >= lo
            if hi is not None: mm &= g.time < hi
            return mm
        tr.append(S.trade_sim(sub_frames(m, k), k, d, "vn"))
    e = lambda v: "   –  " if v is None else f"{v*100:+.2f}%"
    print(f"{x['name'][:38]:38s} {x['n']:5d} {x['win']*100:5.1f}% {x['base_win']*100:4.0f}% {e(x['edge'])} {e(p1['edge'])} {e(p2['edge'])} | {fmt(tr[0])} | {fmt(tr[1])}  {'VALID' if x['valid'] else 'cand' if x['candidate'] else ''}")
