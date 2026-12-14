"""Nghiên cứu tỷ lệ thắng >=70% (lưới SL/TP/giữ/lọc, chọn 2014-21, kiểm tra 2022-26). Phần đầu giống research_mkt: vì sao lệnh giả định 3-6 tháng gần đây thua? Kiểm định bộ lọc thị trường (độ rộng, chỉ số EW so EMA)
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


FILT = {"không lọc": None, "độ rộng>50%": "mb50", "EW>EMA50": "m50"}
for f in wf.values():
    f["mb50"] = f.mb > .5
COST = 0.004
def sim(frames, key, k_atr, tp_r, hold, filt, lo, hi, liq=3):
    res = []
    for f in frames:
        sig = f["p_" + key].values & (f.time.values >= np.datetime64(lo)) & (f.time.values < np.datetime64(hi))
        if liq: sig &= (f.val20.values >= liq)
        if filt: sig &= f[filt].values.astype(bool)
        idx = np.flatnonzero(sig)
        if not len(idx): continue
        o, h, l, c, a = (f[x].values for x in ("open", "high", "low", "close", "atr"))
        n = len(f); last = -1
        for i in idx:
            if i <= last or i + hold >= n or not np.isfinite(a[i]): continue
            e = c[i]; st = e - k_atr * a[i]; tg = e + tp_r * (e - st); x = None; j = i + hold
            for k in range(i + 2, i + hold + 1):
                if l[k] <= st: x = min(o[k], st); j = k; break
                if h[k] >= tg: x = max(o[k], tg); j = k; break
            if x is None: x = c[i + hold]
            res.append(x / e - 1 - COST); last = j
    r = np.array(res)
    return (len(r), (r > 0).mean() if len(r) else 0, r.mean() if len(r) else 0)

frames = list(wf.values())
rows = []
keys = ["breakout55", "live", "retB"]
for key in keys:
    for k_atr in (1.5, 2, 3, 4):
        for tp in (1, 1.25, 1.5, 2, 3):   # sếp: chốt lời không gần hơn cắt lỗ (R:R >= 1)
            for hold in (5, 10, 20):
                for fn, fc in FILT.items():
                    a = sim(frames, key, k_atr, tp, hold, fc, "2014-01-01", "2022-01-01")
                    b = sim(frames, key, k_atr, tp, hold, fc, "2022-01-01", "2030-01-01")
                    rows.append((key, k_atr, tp, hold, fn, *a, *b))
D = pd.DataFrame(rows, columns=["key", "SLxATR", "TP_R", "hold", "lọc", "n_is", "win_is", "avg_is", "n_oos", "win_oos", "avg_oos"])
print(f"Số cấu hình thử: {len(D)} (chọn trên 2014-2021, kiểm tra 2022-2026 chưa dùng để chọn). Toàn TT, thanh khoản >=3 tỷ, phí+thuế 0,4%, T+2.")
pd.set_option("display.width", 250); pd.set_option("display.max_rows", 500)
ok = D[(D.win_is >= .7) & (D.avg_is > 0) & (D.n_is >= 100)].sort_values("avg_is", ascending=False)
print(f"\n=== Đạt thắng>=70% VÀ lãi TB>0 giai đoạn chọn 2014-2021: {len(ok)} cấu hình ===")
print(ok.round(4).head(40).to_string())
print("\n=== Top 15 theo lãi TB 2014-2021 (bất kể tỷ lệ thắng) và kết quả 2022-2026 ===")
print(D[D.n_is >= 100].sort_values("avg_is", ascending=False).round(4).head(15).to_string())
print("\n=== Tỷ lệ thắng cao nhất đạt được (IS) và OOS ===")
print(D[D.n_is >= 100].sort_values("win_is", ascending=False).round(4).head(15).to_string())
print("\n=== Thắng >=70% ở 2014-2021: phân bố lãi TB ===")
w = D[(D.win_is >= .7) & (D.n_is >= 100)]
print(len(w), "cấu hình; lãi TB IS dương:", int((w.avg_is > 0).sum()), "; OOS dương:", int((w.avg_oos > 0).sum()), "; OOS thắng>=70%:", int((w.win_oos >= .7).sum()))
D.to_csv("wr_grid.csv", index=False)
print(f"xong {time.time()-t0:.0f}s")
