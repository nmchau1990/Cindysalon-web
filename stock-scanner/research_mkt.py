"""Nghiên cứu: vì sao lệnh giả định 3-6 tháng gần đây thua? Kiểm định bộ lọc thị trường (độ rộng, chỉ số EW so EMA)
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

FILTERS = {
    "không lọc": lambda g: True,
    "độ rộng>50%": lambda g: g.mb > .5,
    "độ rộng>60%": lambda g: g.mb > .6,
    "EW>EMA50": lambda g: g.m50,
    "EW>EMA200": lambda g: g.m200,
    "EW>EMA50&EMA200": lambda g: g.m50 & g.m200,
    "EW tăng 20p": lambda g: g.mr20,
    "độ rộng<40% (ngược)": lambda g: g.mb < .4,
}
def run(frames, key, mask, lo=None, hi=None, liq=None):
    out = []
    for f in frames:
        g = f.copy()
        mv = mask(g)
        mm = pd.Series(True, index=g.index) if isinstance(mv, bool) else pd.Series(np.asarray(mv, dtype=bool), index=g.index)
        if lo is not None: mm &= g.time >= lo
        if hi is not None: mm &= g.time < hi
        if liq: mm &= g.val20 >= liq
        g["p_" + key] = g["p_" + key] & mm.fillna(False).astype(bool)
        out.append(g)
    return S.trade_sim(out, key, 1, "vn")
fmt = lambda t: "    n<15            " if not t else f"n={t['n']:5d} w={t['win']*100:4.1f}% {t['avg']*100:+.2f}%"
SPLIT, RECENT = pd.Timestamp("2020-01-01"), pd.Timestamp("2026-06-14")
U = {"lõi 91": list(cf.values()), "toàn TT ≥3 tỷ": list(wf.values()), "toàn TT tất cả": list(wf.values())}
LIQ = {"lõi 91": None, "toàn TT ≥3 tỷ": 3, "toàn TT tất cả": None}
for key in ("breakout55", "live", "retA", "retB", "retC"):
    print(f"\n=== {key} | 2014-2019 | 2020-nay | 6 tháng gần (từ 14/6/2026) ===")
    for un, frames in U.items():
        for fn, mask in FILTERS.items():
            a = run(frames, key, mask, None, SPLIT, LIQ[un]); b = run(frames, key, mask, SPLIT, None, LIQ[un]); c = run(frames, key, mask, RECENT, None, LIQ[un])
            print(f"{un:15s} {fn:20s} | {fmt(a)} | {fmt(b)} | {fmt(c)}")
for key in ("breakout55", "live", "retB"):
    print(f"\n=== {key} theo năm, toàn TT ≥3 tỷ: không lọc vs độ rộng>50% vs EW>EMA50 ===")
    fr = U["toàn TT ≥3 tỷ"]
    for y in range(2014, 2027):
        lo, hi = pd.Timestamp(f"{y}-01-01"), pd.Timestamp(f"{y+1}-01-01")
        print(y, " | ".join(fmt(run(fr, key, FILTERS[fn], lo, hi, 3)) for fn in ("không lọc", "độ rộng>50%", "EW>EMA50")))
print("\nChú thích retest: L = đỉnh 55 phiên bị phá. retA: chạm về <=L+2% & đóng >=L. retB: retA + nến tăng. retC: râu chạm L-3%..L+1%, đóng >=L+1%, nến tăng. Vào ở giá đóng cửa phiên retest.")
fr = wf.get("FRT")
if fr is not None:
    print("FRT retest:", [str(t.date()) for t, a, b, c in zip(fr.time, fr.p_retA, fr.p_retB, fr.p_retC) if a or b or c][-6:])
print(f"xong {time.time()-t0:.0f}s")
