"""Kiểm định ~61 mô hình nến của TA-Lib (gồm ~40 mô hình đảo chiều phổ biến) trên rổ 91 mã, 12 năm.
Mỗi mô hình tách chiều tăng (+) / giảm (-). Hiệu chỉnh thử nhiều lần: Bonferroni cho 2 x 61 phép thử."""
from concurrent.futures import ThreadPoolExecutor
import numpy as np
import pandas as pd
import talib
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
    frames = [f for f in ex.map(load, core) if f is not None]
print("mã:", len(frames))
CDL = sorted(f for f in talib.get_functions() if f.startswith("CDL"))
NT = 2 * len(CDL)
ZCRIT = 3.38  # Bonferroni 5% hai phía cho ~122 phép thử
for f in frames:
    o, h, l, c = (f[x].to_numpy(float) for x in ("open", "high", "low", "close"))
    for fn in CDL:
        v = getattr(talib, fn)(o, h, l, c)
        f["p_" + fn + "+"] = v > 0
        f["p_" + fn + "-"] = v < 0

allf = pd.concat([f[["time", "fwd"] + [c for c in f.columns if c.startswith("p_CDL")]] for f in frames], ignore_index=True)
allf = allf[allf.fwd.notna()]
SPLIT = S.SPLIT
rows = []
for fn in CDL:
    for sgn, d in (("+", 1), ("-", -1)):
        k = fn + sgn
        m = allf["p_" + k]
        n = int(m.sum())
        if n < 30:
            rows.append((fn, sgn, n) + (np.nan,) * 8)
            continue
        sub = allf.fwd[m]
        edge = d * (sub.mean() - allf.fwd.mean())
        e1 = d * (allf.fwd[m & (allf.time < SPLIT)].mean() - allf.fwd[allf.time < SPLIT].mean())
        e2 = d * (allf.fwd[m & (allf.time >= SPLIT)].mean() - allf.fwd[allf.time >= SPLIT].mean())
        win = ((sub > 0) if d > 0 else (sub < 0)).mean()
        tr = S.trade_sim(frames, k, d, "vn")
        rows.append((fn, sgn, n, win, edge, e1, e2,
                     tr["n"] if tr else np.nan, tr["avg"] if tr else np.nan, tr["win"] if tr else np.nan, tr["t"] if tr else np.nan))
R = pd.DataFrame(rows, columns=["mô hình", "chiều", "n", "đúng", "edge", "edge14_19", "edge20_nay", "lệnh", "lãi_lệnh", "thắng_lệnh", "t_lệnh"])
R["qua"] = (R.edge14_19 > 0.003) & (R.edge20_nay > 0.003) & (R.lãi_lệnh > 0) & (R.t_lệnh > ZCRIT)
R["ứng_viên"] = ~R.qua & (R.edge14_19 > 0.003) & (R.edge20_nay > 0.003) & (R.lãi_lệnh > 0)
pd.set_option("display.width", 250); pd.set_option("display.max_rows", 200)
fmt = R.copy()
for c_ in ("đúng", "edge", "edge14_19", "edge20_nay", "lãi_lệnh", "thắng_lệnh"):
    fmt[c_] = (fmt[c_] * 100).round(2)
fmt["t_lệnh"] = fmt["t_lệnh"].round(2)
print(f"Ngưỡng t (Bonferroni, {NT} phép thử): {ZCRIT}")
print(fmt.sort_values("edge", ascending=False).to_string(index=False))
print("QUA KIỂM ĐỊNH:", list(R[R.qua]["mô hình"] + R[R.qua]["chiều"]))
print("ỨNG VIÊN:", list(R[R["ứng_viên"]]["mô hình"] + R[R["ứng_viên"]]["chiều"]))
R.to_csv("cdl_results.csv", index=False)
