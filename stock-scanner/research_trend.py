"""Tín hiệu mua tách theo xu hướng (EMA200, dốc EMA50, độ rộng). Phần đầu như research_mkt: vì sao lệnh giả định 3-6 tháng gần đây thua? Kiểm định bộ lọc thị trường (độ rộng, chỉ số EW so EMA)
trên rổ lõi 12 năm và trên toàn thị trường (giảm thiên lệch sống sót). Chạy trên GitHub runner."""
import time
from concurrent.futures import ThreadPoolExecutor
import numpy as np
import pandas as pd
import fetch
import signals as S
from run import UNIVERSE

core = [s for ex, lst in UNIVERSE.items() for s in lst]
def load(s):
    for k in range(3):
        try:
            df = fetch.get_ohlc(s, 4200)
            time.sleep(0.2)
            return S.enrich(df) if len(df) >= 120 else None
        except Exception as e:
            err = e; time.sleep(1 + k)
    print("lỗi", s, err)
    return None

t0 = time.time()
with ThreadPoolExecutor(4) as ex:
    cf = dict(zip(core, ex.map(load, core)))
cf = {s: f for s, f in cf.items() if f is not None}
print("rổ lõi:", len(cf), f"{time.time()-t0:.0f}s")
try:
    listing = [s for s, _ in fetch.get_listing() if s not in cf]
except Exception as e:
    print("listing lỗi", e); listing = []
with ThreadPoolExecutor(4) as ex:
    wf = dict(zip(listing, ex.map(load, listing)))
wf = {s: f for s, f in wf.items() if f is not None}
wf.update(cf)
print("toàn thị trường:", len(wf), f"{time.time()-t0:.0f}s")

# chỉ báo thị trường từ rổ lõi (giống VN-Index phần lớn vốn hoá, đều trọng số)
above = pd.concat({s: pd.Series((f.close > f.ema50).astype(float).values, index=f.time.values) for s, f in cf.items()}, axis=1).sort_index()
rets = pd.concat({s: pd.Series(f.close.pct_change().values, index=f.time.values) for s, f in cf.items()}, axis=1).sort_index()
breadth = above.mean(axis=1, skipna=True)
ew = (1 + rets.mean(axis=1, skipna=True).fillna(0).clip(-0.08, 0.08)).cumprod()
mkt = pd.DataFrame({"breadth": breadth, "ew": ew})
mkt["ew_e50"] = mkt.ew.ewm(span=50, adjust=False).mean()
mkt["ew_e200"] = mkt.ew.ewm(span=200, adjust=False).mean()
mkt["ew_r20"] = mkt.ew / mkt.ew.shift(20) - 1
print("độ rộng hôm nay %.0f%%, EW/EMA50 %+.1f%%, EW/EMA200 %+.1f%%" % (mkt.breadth.iloc[-1]*100, (mkt.ew.iloc[-1]/mkt.ew_e50.iloc[-1]-1)*100, (mkt.ew.iloc[-1]/mkt.ew_e200.iloc[-1]-1)*100))
print("độ rộng theo tháng gần đây:", " ".join(f"{d:%m/%y}:{v*100:.0f}%" for d, v in mkt.breadth.resample("ME").last().tail(8).items()))

stats = S.pattern_stats(list(cf.values()))
live = [k for k in S.PATTERNS if S.PATTERNS[k][1] > 0 and (stats.get(k, {}).get("valid") or stats.get(k, {}).get("candidate"))]
print("mẫu mua app đang dùng:", live)

def prep(f):
    m = mkt.reindex(f.time.values)
    f["mb"] = m.breadth.values
    f["m50"] = (m.ew > m.ew_e50).values
    f["m200"] = (m.ew > m.ew_e200).values
    f["mr20"] = (m.ew_r20 > 0).values
    f["val20"] = (f.close * f.volume).rolling(20).mean() * 1000 / 1e9
    f["p_live"] = np.logical_or.reduce([f["p_" + k].values for k in live])
    # retest đỉnh cũ bị phá: sau breakout55 (mức L = đỉnh 55 phiên trước đó), trong 2..15 phiên,
    # lần đầu giá chạm về L*(1+2%) mà đóng cửa vẫn >= L; hủy nếu trước đó đã đóng cửa < L*0.97
    hh = f.high.shift(1).rolling(55).max().values
    lo_, cl_, op_ = f.low.values, f.close.values, f.open.values
    bo = np.flatnonzero(f.p_breakout55.values)
    rA = np.zeros(len(f), bool); rB = np.zeros(len(f), bool); rC = np.zeros(len(f), bool)
    for b in bo:
        L = hh[b]
        if not np.isfinite(L): continue
        doneA = doneB = doneC = False
        for k in range(b + 2, min(b + 16, len(f))):
            if cl_[k] < L * 0.97: break
            touch = lo_[k] <= L * 1.02
            if touch and cl_[k] >= L and not doneA: rA[k] = True; doneA = True
            if touch and cl_[k] >= L and cl_[k] > op_[k] and not doneB: rB[k] = True; doneB = True
            if lo_[k] <= L * 1.01 and lo_[k] >= L * 0.97 and cl_[k] >= L * 1.01 and cl_[k] > op_[k] and not doneC: rC[k] = True; doneC = True
    f["p_retA"], f["p_retB"], f["p_retC"] = rA, rB, rC
    return f
for f in wf.values():
    prep(f)


for f in wf.values():
    f["up200"] = f.close > f.ema200
    f["s50"] = f.ema50 > f.ema50.shift(5)
    f["age"] = np.arange(len(f))
def run(frames, key, mask, lo=None, hi=None, liq=3):
    out = []
    for f in frames:
        g = f.copy()
        mm = pd.Series(np.asarray(mask(g), dtype=bool), index=g.index)
        if lo is not None: mm &= g.time >= lo
        if hi is not None: mm &= g.time < hi
        if liq: mm &= g.val20 >= liq
        g["p_" + key] = g["p_" + key] & mm
        out.append(g)
    return S.trade_sim(out, key, 1, "vn")
fmt = lambda t: "    n<15             " if not t else f"n={t['n']:5d} w={t['win']*100:4.1f}% {t['avg']*100:+.2f}%"
SPLIT, RECENT = pd.Timestamp("2020-01-01"), pd.Timestamp("2026-06-14")
SPL = {
    "tất cả": lambda g: np.ones(len(g), bool),
    "giá > EMA200": lambda g: g.up200 & (g.age >= 200),
    "giá < EMA200": lambda g: ~g.up200 & (g.age >= 200),
    "EMA50 dốc lên": lambda g: g.s50,
    "EMA50 dốc xuống": lambda g: ~g.s50,
    ">EMA200 & EMA50 lên": lambda g: g.up200 & g.s50 & (g.age >= 200),
    "<EMA200 & EMA50 xuống": lambda g: ~g.up200 & ~g.s50 & (g.age >= 200),
    "mã mới (<200 phiên)": lambda g: g.age < 200,
    "+ độ rộng>50%": lambda g: g.mb > .5,
    ">EMA200 & độ rộng>50%": lambda g: g.up200 & (g.age >= 200) & (g.mb > .5),
}
# xác nhận đảo chiều trong xu hướng giảm (giá < EMA200 và EMA50 dốc xuống)
for f in wf.values():
    c, o, h, l, v = f.close, f.open, f.high, f.low, f.volume
    dn = (~f.up200) & (~f.s50) & (f.age >= 200)
    first = lambda x: x & ~x.shift(1).fillna(False).astype(bool)
    f["p_r_bos"] = first(dn & (c > h.shift(1).rolling(10).max()))                      # phá đỉnh 10 phiên
    f["p_r_ema20"] = dn & (c > f.ema20) & (c.shift(1) <= f.ema20.shift(1))             # lấy lại EMA20
    low20 = l.rolling(20).min()
    newlow = l <= low20
    prev_rsi_low = f.rsi.where(newlow).shift(1).ffill()
    div = newlow & (f.rsi > prev_rsi_low + 3)
    f["p_r_div"] = dn & div.rolling(5).max().fillna(0).astype(bool) & (c > o) & (c > h.shift(1))   # phân kỳ RSI + nến xác nhận
    rng = (h - l).replace(0, np.nan)
    f["p_r_climax"] = dn & (v > 2.5 * f.vol20) & ((np.minimum(o, c) - l) / rng > .5) & ((c - l) / rng > .6)  # cao trào bán, rút chân
    w20 = h.shift(1).rolling(20).max() / l.shift(1).rolling(20).min() - 1
    f["p_r_base"] = first(dn & (w20 < .15) & (c > h.shift(1).rolling(20).max()))        # nền chặt rồi vượt biên
    f["p_r_hl"] = first(dn & (l.rolling(10).min() > l.shift(10).rolling(20).min()) & (c > h.shift(1).rolling(10).max()))  # đáy sau cao hơn + phá đỉnh
    f["p_r_3ou_ema20"] = dn & f.p_three_outside_up & (c > f.ema20)
    f["p_r_3ou_dn"] = dn & f.p_three_outside_up
    f["p_r_any_dn"] = dn & f.p_live
frames = list(wf.values())
print("\n=== ĐẢO CHIỀU TRONG XU HƯỚNG GIẢM (giá<EMA200, EMA50 dốc xuống) | 2014-2019 | 2020-nay | từ 14/6/2026 ===")
keys = ["r_any_dn", "r_3ou_dn", "r_3ou_ema20", "r_bos", "r_ema20", "r_div", "r_climax", "r_base", "r_hl"] + ["live", "breakout55", "three_outside_up"] + [k for k in live if k not in ("breakout55", "three_outside_up")]
for key in keys:
    if "p_" + key not in frames[0]: continue
    if key.startswith("r_"):
        print(f"{key:24s} | {fmt(run(frames, key, SPL['tất cả'], None, SPLIT))} | {fmt(run(frames, key, SPL['tất cả'], SPLIT, None))} | {fmt(run(frames, key, SPL['tất cả'], RECENT, None))}"); continue
    print(f"\n=== {key} (toàn TT, thanh khoản >=3 tỷ, quy tắc app: cắt lỗ app, 2R, 20 phiên, T+2, phí 0,4%) | 2014-2019 | 2020-nay | từ 14/6/2026 ===")
    for nm, m in SPL.items():
        print(f"{nm:24s} | {fmt(run(frames, key, m, None, SPLIT))} | {fmt(run(frames, key, m, SPLIT, None))} | {fmt(run(frames, key, m, RECENT, None))}")
print(f"xong {time.time()-t0:.0f}s")
