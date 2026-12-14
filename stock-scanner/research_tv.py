"""Kiểm định mô hình + chỉ báo trong thư viện TradingView theo chuẩn của sếp.
- Vào lệnh ở giá đóng cửa phiên có tín hiệu, cắt lỗ theo công thức của app, chốt lời 1R / 1,5R / 2R, tối đa 20 phiên.
- VN: T+2, phí + thuế 0,4%. Coin: phí 0,2%.
- Hai giai đoạn: VN 2014-2019 / 2020-nay; coin trước 2022 / 2022-nay.
- Chuẩn: MUA/BÁN chính thức = thắng >= 70% và lãi TB > 0 ở CẢ HAI giai đoạn; KHUYẾN NGHỊ = lãi TB > 0 cả hai giai đoạn.
Chạy trên GitHub runner (container không vào được nguồn dữ liệu)."""
import time
from concurrent.futures import ThreadPoolExecutor
import numpy as np
import pandas as pd
import fetch
import signals as S
import coin_run as C
from run import UNIVERSE

FWD = 20


def ema(s, n): return s.ewm(span=n, adjust=False).mean()


def xup(a, b): return (a > b) & (a.shift(1) <= b.shift(1))


def xdn(a, b): return (a < b) & (a.shift(1) >= b.shift(1))


def indicators(df: pd.DataFrame) -> dict:
    o, h, l, c, v = df.open, df.high, df.low, df.close, df.volume
    out = {}
    m = ema(c, 12) - ema(c, 26); sg = ema(m, 9)
    out["macd_x_up"], out["macd_x_dn"] = xup(m, sg) & (m < 0), xdn(m, sg) & (m > 0)
    out["macd_zero_up"], out["macd_zero_dn"] = xup(m, 0 * m), xdn(m, 0 * m)
    mid = c.rolling(20).mean(); sd = c.rolling(20).std()
    up, lo = mid + 2 * sd, mid - 2 * sd
    out["bb_break_up"], out["bb_break_dn"] = xup(c, up), xdn(c, lo)
    out["bb_revert_up"], out["bb_revert_dn"] = xup(c, lo), xdn(c, up)      # quay lại trong dải sau khi thủng
    bw = (up - lo) / mid
    sq = bw <= bw.rolling(120).quantile(0.1)
    out["bb_squeeze_up"], out["bb_squeeze_dn"] = sq.shift(1) & (c > up), sq.shift(1) & (c < lo)
    ll, hh = l.rolling(14).min(), h.rolling(14).max()
    k = 100 * (c - ll) / (hh - ll); d = k.rolling(3).mean()
    out["stoch_up"], out["stoch_dn"] = xup(k, d) & (d < 20), xdn(k, d) & (d > 80)
    dl = c.diff(); g = dl.clip(lower=0).ewm(alpha=1 / 14, adjust=False).mean(); ls = (-dl.clip(upper=0)).ewm(alpha=1 / 14, adjust=False).mean()
    rsi = 100 - 100 / (1 + g / ls)
    out["rsi30_up"], out["rsi70_dn"] = xup(rsi, 30 + 0 * rsi), xdn(rsi, 70 + 0 * rsi)
    out["rsi50_up"], out["rsi50_dn"] = xup(rsi, 50 + 0 * rsi), xdn(rsi, 50 + 0 * rsi)
    tr = pd.concat([h - l, (h - c.shift()).abs(), (l - c.shift()).abs()], axis=1).max(axis=1)
    atr = tr.ewm(alpha=1 / 14, adjust=False).mean()
    upm, dnm = h.diff(), -l.diff()
    pdm = np.where((upm > dnm) & (upm > 0), upm, 0.0); ndm = np.where((dnm > upm) & (dnm > 0), dnm, 0.0)
    pdi = 100 * pd.Series(pdm, index=c.index).ewm(alpha=1 / 14, adjust=False).mean() / atr
    ndi = 100 * pd.Series(ndm, index=c.index).ewm(alpha=1 / 14, adjust=False).mean() / atr
    adx = (100 * (pdi - ndi).abs() / (pdi + ndi)).ewm(alpha=1 / 14, adjust=False).mean()
    out["adx_di_up"], out["adx_di_dn"] = xup(pdi, ndi) & (adx > 20), xdn(pdi, ndi) & (adx > 20)
    # SuperTrend(10,3)
    a10 = tr.ewm(alpha=1 / 10, adjust=False).mean(); hl2 = (h + l) / 2
    bu, bl = (hl2 + 3 * a10).values, (hl2 - 3 * a10).values
    cc = c.values; n = len(c); fu, fl = bu.copy(), bl.copy(); dirn = np.ones(n)
    for i in range(1, n):
        fu[i] = bu[i] if (bu[i] < fu[i - 1] or cc[i - 1] > fu[i - 1]) else fu[i - 1]
        fl[i] = bl[i] if (bl[i] > fl[i - 1] or cc[i - 1] < fl[i - 1]) else fl[i - 1]
        dirn[i] = 1 if cc[i] > fu[i - 1] else -1 if cc[i] < fl[i - 1] else dirn[i - 1]
    ds = pd.Series(dirn, index=c.index)
    out["supertrend_up"], out["supertrend_dn"] = (ds == 1) & (ds.shift(1) == -1), (ds == -1) & (ds.shift(1) == 1)
    # Ichimoku: giá vượt mây + tenkan > kijun
    tk = (h.rolling(9).max() + l.rolling(9).min()) / 2; kj = (h.rolling(26).max() + l.rolling(26).min()) / 2
    sa = ((tk + kj) / 2).shift(26); sb = ((h.rolling(52).max() + l.rolling(52).min()) / 2).shift(26)
    top, bot = pd.concat([sa, sb], axis=1).max(axis=1), pd.concat([sa, sb], axis=1).min(axis=1)
    out["ichi_up"], out["ichi_dn"] = xup(c, top) & (tk > kj), xdn(c, bot) & (tk < kj)
    obv = (np.sign(c.diff()).fillna(0) * v).cumsum()
    out["obv_break_up"] = (obv > obv.shift(1).rolling(20).max()) & (c > h.shift(1).rolling(20).max())
    out["obv_break_dn"] = (obv < obv.shift(1).rolling(20).min()) & (c < l.shift(1).rolling(20).min())
    tp = (h + l + c) / 3; mf = tp * v
    pos = mf.where(tp > tp.shift(), 0).rolling(14).sum(); neg = mf.where(tp < tp.shift(), 0).rolling(14).sum()
    mfi = 100 - 100 / (1 + pos / neg.replace(0, np.nan))
    out["mfi20_up"], out["mfi80_dn"] = xup(mfi, 20 + 0 * mfi), xdn(mfi, 80 + 0 * mfi)
    # Parabolic SAR
    hh_, ll_ = h.values, l.values; sar = np.zeros(n); up_ = True; af = 0.02; ep = hh_[0]; sar[0] = ll_[0]; trend = np.ones(n)
    for i in range(1, n):
        sar[i] = sar[i - 1] + af * (ep - sar[i - 1])
        if up_:
            sar[i] = min(sar[i], ll_[i - 1], ll_[i - 2] if i > 1 else ll_[i - 1])
            if ll_[i] < sar[i]: up_, sar[i], ep, af = False, ep, ll_[i], 0.02
            elif hh_[i] > ep: ep, af = hh_[i], min(af + 0.02, 0.2)
        else:
            sar[i] = max(sar[i], hh_[i - 1], hh_[i - 2] if i > 1 else hh_[i - 1])
            if hh_[i] > sar[i]: up_, sar[i], ep, af = True, ep, hh_[i], 0.02
            elif ll_[i] < ep: ep, af = ll_[i], min(af + 0.02, 0.2)
        trend[i] = 1 if up_ else -1
    ts = pd.Series(trend, index=c.index)
    out["psar_up"], out["psar_dn"] = (ts == 1) & (ts.shift(1) == -1), (ts == -1) & (ts.shift(1) == 1)
    e20 = ema(c, 20)
    out["keltner_up"], out["keltner_dn"] = xup(c, e20 + 2 * atr), xdn(c, e20 - 2 * atr)
    out["donchian20_up"], out["donchian20_dn"] = c > h.shift(1).rolling(20).max(), c < l.shift(1).rolling(20).min()
    cci = (tp - tp.rolling(20).mean()) / (0.015 * tp.rolling(20).apply(lambda x: np.abs(x - x.mean()).mean(), raw=True))
    out["cci_up"], out["cci_dn"] = xup(cci, -100 + 0 * cci), xdn(cci, 100 + 0 * cci)
    wr = -100 * (hh - c) / (hh - ll)
    out["willr_up"], out["willr_dn"] = xup(wr, -80 + 0 * wr), xdn(wr, -20 + 0 * wr)
    out["ema_golden"], out["ema_death"] = xup(ema(c, 50), ema(c, 200)), xdn(ema(c, 50), ema(c, 200))
    out["ema20_50_up"], out["ema20_50_dn"] = xup(ema(c, 20), ema(c, 50)), xdn(ema(c, 20), ema(c, 50))
    # chỉ lấy phiên đầu tiên của tín hiệu kiểu trạng thái
    for k in ("donchian20_up", "donchian20_dn", "obv_break_up", "obv_break_dn", "bb_squeeze_up", "bb_squeeze_dn"):
        s = out[k].fillna(False).astype(bool); out[k] = s & ~s.shift(1, fill_value=False)
    return {k: s.fillna(False).astype(bool).to_numpy() for k, s in out.items()}


def sim(frames, key, d, tpr, market, split):
    cost = S.COST_VN if market == "vn" else S.COST_CRYPTO
    first = 2 if market == "vn" else 1
    res = []
    for df in frames:
        sig = np.flatnonzero(df["s_" + key].values)
        if not len(sig): continue
        o, h, l, c = (df[x].values for x in ("open", "high", "low", "close"))
        st = S._stop_series(df).values; tm = df.time.values
        n = len(df); last = -1
        for i in sig:
            if i <= last or i + FWD >= n or not np.isfinite(st[i]): continue
            e = c[i]; stop = st[i] if d > 0 else 2 * e - st[i]; risk = abs(e - stop)
            if risk <= 0: continue
            tgt = e + tpr * risk * d; x, j = None, i + FWD
            for k in range(i + first, i + FWD + 1):
                if d > 0:
                    if l[k] <= stop: x = min(o[k], stop); j = k; break
                    if h[k] >= tgt: x = max(o[k], tgt); j = k; break
                else:
                    if h[k] >= stop: x = max(o[k], stop); j = k; break
                    if l[k] <= tgt: x = min(o[k], tgt); j = k; break
            if x is None: x = c[i + FWD]
            res.append((tm[i] >= split, d * (x - e) / e - cost)); last = j
    if not res: return None
    r = np.array(res, dtype=float)
    out = {}
    for p, lab in ((0, "A"), (1, "B")):
        rr = r[r[:, 0] == p, 1]
        out[lab] = (len(rr), (rr > 0).mean() * 100 if len(rr) else np.nan, rr.mean() * 100 if len(rr) else np.nan)
    return out


def run(frames, market, split):
    keys = {}
    for df in frames:
        ind = indicators(df)
        for k, arr in ind.items():
            df["s_" + k] = arr; keys[k] = 1 if (k.endswith("_up") or k in ("ema_golden",)) else -1
        for k, (_, d, _, _) in S.PATTERNS.items():
            df["s_" + k] = df["p_" + k].values; keys[k] = d
    rows = []
    for k, d in keys.items():
        for tpr in (1.0, 1.5, 2.0):
            r = sim(frames, k, d, tpr, market, split)
            if not r or r["A"][0] < 30 or r["B"][0] < 30: continue
            (na, wa, aa), (nb, wb, ab) = r["A"], r["B"]
            lvl = "MUA/BÁN" if min(wa, wb) >= 70 and min(aa, ab) > 0 else "KHUYẾN NGHỊ" if min(aa, ab) > 0 else ""
            rows.append(dict(sig=k, dir=d, tp=tpr, nA=na, winA=round(wa, 1), avgA=round(aa, 2), nB=nb, winB=round(wb, 1), avgB=round(ab, 2), lvl=lvl))
    t = pd.DataFrame(rows)
    pd.set_option("display.width", 250); pd.set_option("display.max_rows", 500)
    print(f"\n===== {market.upper()}: {len(frames)} mã, {len(t)} cấu hình =====")
    print("Đạt MUA/BÁN (thắng>=70% cả 2 giai đoạn, có lãi):", (t.lvl == "MUA/BÁN").sum())
    print("Đạt KHUYẾN NGHỊ (lãi cả 2 giai đoạn):", (t.lvl == "KHUYẾN NGHỊ").sum())
    print(t[t.lvl != ""].sort_values(["lvl", "winB"], ascending=[False, False]).to_string(index=False))
    t["minwin"] = t[["winA", "winB"]].min(axis=1)
    print("\nTop 15 tỷ lệ thắng thấp nhất 2 giai đoạn cao nhất (bất kể lãi):")
    print(t.sort_values("minwin", ascending=False).head(15).to_string(index=False))
    t.to_csv(f"tv_{market}.csv", index=False)


def load_vn(s):
    for k in range(3):
        try:
            df = fetch.get_ohlc(s, 4200); time.sleep(0.2)
            return S.enrich(df) if len(df) >= 300 else None
        except Exception:
            time.sleep(1 + k)
    return None


if __name__ == "__main__":
    t0 = time.time()
    core = [s for ex, lst in UNIVERSE.items() for s in lst]
    with ThreadPoolExecutor(4) as ex:
        vn = [f for f in ex.map(load_vn, core) if f is not None]
    print("VN", len(vn), f"{time.time()-t0:.0f}s")
    run(vn, "vn", np.datetime64("2020-01-01"))
    syms = C.universe()[:C.N_CORE]

    def load_c(s):
        try:
            df = C.klines(s, 3650); time.sleep(0.2); return S.enrich(df)
        except Exception:
            return None
    with ThreadPoolExecutor(4) as ex:
        cf = [f for f in ex.map(load_c, syms) if f is not None]
    print("coin", len(cf), f"{time.time()-t0:.0f}s")
    run(cf, "crypto", np.datetime64("2022-01-01"))
    btc = load_c("BTCUSDT")
    if btc is not None:
        run([btc], "crypto", np.datetime64("2022-01-01"))
    print(f"xong {time.time()-t0:.0f}s")
