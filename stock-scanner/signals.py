"""Chỉ báo, mô hình nến/mô hình giá và logic ra quyết định.

Mọi mô hình được tính dạng chuỗi boolean theo từng phiên, để vừa xét phiên mới nhất
vừa đo được tỷ lệ đúng lịch sử của chính mô hình đó trên toàn bộ rổ cổ phiếu.
"""
from __future__ import annotations

import json
import math
import numpy as np
import pandas as pd

import geo

FWD = 20  # số phiên nhìn về phía trước khi đo kết quả
SPLIT = pd.Timestamp("2020-01-01")  # chia 2 giai đoạn để kiểm tra độ ổn định

# key: (tên hiển thị, hướng +1 tăng / -1 giảm, loại, giải thích)
PATTERNS = {
    "hammer": ("Nến búa (Hammer)", 1, "dao_chieu",
               "Sau nhịp giảm, giá bị đạp sâu trong phiên nhưng bên mua kéo lên lại, để lại râu dưới dài gấp 2 lần thân: bên bán bắt đầu đuối."),
    "bull_engulf": ("Nhấn chìm tăng (Bullish Engulfing)", 1, "dao_chieu",
                    "Nến xanh thân lớn bao trùm hoàn toàn thân nến đỏ trước đó sau một nhịp giảm: lực mua áp đảo."),
    "morning_star": ("Sao Mai (Morning Star)", 1, "dao_chieu",
                     "Ba nến: đỏ dài, nến nhỏ do dự, rồi xanh đóng cửa trên nửa thân nến đỏ đầu: mô hình đảo chiều tăng kinh điển."),
    "rsi_bull_div": ("Phân kỳ dương RSI", 1, "dao_chieu",
                     "Giá tạo đáy thấp hơn nhưng RSI tạo đáy cao hơn (từ vùng quá bán): đà giảm yếu dần."),
    "double_bottom": ("Hai đáy (Double Bottom)", 1, "dao_chieu",
                      "Giá tạo hai đáy gần ngang nhau rồi vượt đỉnh ngắn hạn: vùng đáy được giữ hai lần."),
    "sell_climax": ("Cao trào bán (Selling Climax)", 1, "dao_chieu",
                    "Khối lượng tăng vọt trên 2,5 lần trung bình kèm râu dưới dài sau nhịp giảm: dấu hiệu bán tháo cạn kiệt (theo Wyckoff)."),
    "three_outside_up": ("Ba nến bao ngoài tăng (Three Outside Up)", 1, "dao_chieu",
                         "Nến đỏ, rồi nến xanh nhấn chìm thân nến đỏ, phiên thứ ba đóng cửa cao hơn nữa: nhấn chìm tăng đã được xác nhận. "
                         "Trong kiểm định 61 mô hình nến (TA-Lib), đây là mô hình tăng duy nhất vượt rõ mức mua ngẫu nhiên."),
    "breakout55": ("Vượt đỉnh 55 phiên + khối lượng", 1, "tiem_nang",
                   "Giá đóng cửa vượt đỉnh cao nhất 55 phiên với khối lượng trên 1,5 lần trung bình: dòng tiền xác nhận xu hướng."),
    "pullback50": ("Điều chỉnh về EMA50 trong xu hướng tăng", 1, "tiem_nang",
                   "Xu hướng tăng (EMA50 > EMA200), giá lùi về chạm EMA50 rồi bật lên bằng nến xanh: điểm mua thuận xu hướng."),
    "shooting_star": ("Nến sao băng (Shooting Star)", -1, "dao_chieu",
                      "Sau nhịp tăng, giá bị đẩy lên rồi bị bán xuống, râu trên dài gấp 2 lần thân: bên mua đuối ở vùng cao."),
    "bear_engulf": ("Nhấn chìm giảm (Bearish Engulfing)", -1, "dao_chieu",
                    "Nến đỏ thân lớn bao trùm nến xanh trước đó sau nhịp tăng: bên bán chiếm ưu thế."),
    "evening_star": ("Sao Hôm (Evening Star)", -1, "dao_chieu",
                     "Ba nến: xanh dài, nến nhỏ do dự, rồi đỏ đóng cửa dưới nửa thân nến xanh đầu: đảo chiều giảm kinh điển."),
    "rsi_bear_div": ("Phân kỳ âm RSI", -1, "dao_chieu",
                     "Giá tạo đỉnh cao hơn nhưng RSI tạo đỉnh thấp hơn (từ vùng quá mua): đà tăng yếu dần."),
    "double_top": ("Hai đỉnh (Double Top)", -1, "dao_chieu",
                   "Giá tạo hai đỉnh gần ngang nhau rồi thủng đáy ngắn hạn: vùng đỉnh bị từ chối hai lần."),
    "breakdown55": ("Thủng đáy 55 phiên + khối lượng", -1, "tiem_nang",
                    "Giá đóng cửa dưới đáy thấp nhất 55 phiên với khối lượng lớn: áp lực bán được xác nhận."),
}


SHORT = {"three_outside_up": "3 nến bao", "hammer": "Búa", "bull_engulf": "Nhấn chìm", "morning_star": "Sao Mai", "rsi_bull_div": "PK RSI",
         "double_bottom": "2 đáy", "sell_climax": "Cao trào", "breakout55": "Vượt đỉnh", "pullback50": "Về EMA50",
         "shooting_star": "Sao băng", "bear_engulf": "Nhấn chìm", "evening_star": "Sao Hôm", "rsi_bear_div": "PK RSI",
         "double_top": "2 đỉnh", "breakdown55": "Thủng đáy"}

PATTERNS.update(geo.GEO)
SHORT.update(geo.GEO_SHORT)


def ema(s: pd.Series, n: int) -> pd.Series:
    return s.ewm(span=n, adjust=False).mean()


def rsi(c: pd.Series, n: int = 14) -> pd.Series:
    d = c.diff()
    up = d.clip(lower=0).ewm(alpha=1 / n, adjust=False).mean()
    dn = (-d.clip(upper=0)).ewm(alpha=1 / n, adjust=False).mean()
    return 100 - 100 / (1 + up / dn.replace(0, np.nan))


def enrich(df: pd.DataFrame) -> pd.DataFrame:
    df = df.copy()
    o, h, l, c, v = df.open, df.high, df.low, df.close, df.volume
    df["ema20"], df["ema50"], df["ema200"] = ema(c, 20), ema(c, 50), ema(c, 200)
    df["rsi"] = rsi(c)
    tr = pd.concat([h - l, (h - c.shift()).abs(), (l - c.shift()).abs()], axis=1).max(axis=1)
    df["atr"] = tr.ewm(alpha=1 / 14, adjust=False).mean()
    df["vol20"] = v.rolling(20).mean()
    atr = df.atr
    body = (c - o).abs()
    rng = (h - l).replace(0, np.nan)
    upper = h - np.maximum(o, c)
    lower = np.minimum(o, c) - l
    prior_down = (c.shift(1) < c.shift(6) * 0.97) & (c.shift(1) < df.ema20.shift(1))
    prior_up = (c.shift(1) > c.shift(6) * 1.03) & (c.shift(1) > df.ema20.shift(1))
    o1, c1, b1 = o.shift(1), c.shift(1), body.shift(1)
    o2, c2, b2 = o.shift(2), c.shift(2), body.shift(2)

    p = {}
    p["hammer"] = prior_down & (lower >= 2 * body) & (upper <= 0.25 * rng) & (rng > 0.7 * atr)
    p["shooting_star"] = prior_up & (upper >= 2 * body) & (lower <= 0.25 * rng) & (rng > 0.7 * atr)
    p["bull_engulf"] = prior_down & (c > o) & (c1 < o1) & (c >= o1) & (o <= c1) & (body > b1) & (body > 0.5 * atr)
    p["bear_engulf"] = prior_up & (c < o) & (c1 > o1) & (c <= o1) & (o >= c1) & (body > b1) & (body > 0.5 * atr)
    pd2 = prior_down.shift(1).fillna(False).astype(bool)
    pu2 = prior_up.shift(1).fillna(False).astype(bool)
    p["morning_star"] = pd2 & (c2 < o2) & (b2 > 0.6 * atr) & (b1 < 0.3 * atr) & (c > o) & (c > (o2 + c2) / 2)
    p["evening_star"] = pu2 & (c2 > o2) & (b2 > 0.6 * atr) & (b1 < 0.3 * atr) & (c < o) & (c < (o2 + c2) / 2)

    hh55 = h.shift(1).rolling(55).max()
    ll55 = l.shift(1).rolling(55).min()
    big_vol = v > 1.5 * df.vol20
    p["breakout55"] = (c > hh55) & (c.shift(1) <= hh55.shift(1)) & big_vol
    p["breakdown55"] = (c < ll55) & (c.shift(1) >= ll55.shift(1)) & big_vol
    up_tr = (df.ema50 > df.ema200) & (c > df.ema200)
    p["pullback50"] = up_tr & (l <= df.ema50 + 0.3 * atr) & (c > df.ema50) & (c > o) & (c > c1) & (h.shift(1).rolling(15).max() > df.ema50 + 2 * atr)

    r = df.rsi
    l_now, l_prev = l.rolling(5).min(), l.shift(5).rolling(25).min()
    r_now, r_prev = r.rolling(5).min(), r.shift(5).rolling(25).min()
    p["rsi_bull_div"] = (l_now < l_prev) & (r_now > r_prev + 3) & (r_prev < 35) & (c > o) & (c > c1) & (l.shift(1) == l_now.shift(1))
    h_now, h_prev = h.rolling(5).max(), h.shift(5).rolling(25).max()
    rh_now, rh_prev = r.rolling(5).max(), r.shift(5).rolling(25).max()
    p["rsi_bear_div"] = (h_now > h_prev) & (rh_now < rh_prev - 3) & (rh_prev > 65) & (c < o) & (c < c1) & (h.shift(1) == h_now.shift(1))

    L1, L2 = l.shift(10).rolling(30).min(), l.rolling(10).min()
    brk_hi = c > h.shift(1).rolling(15).max()
    p["double_bottom"] = ((L2 - L1).abs() / L1 < 0.03) & brk_hi & ~brk_hi.shift(1).fillna(False).astype(bool) & (c.shift(45) > L1 * 1.12)
    H1, H2 = h.shift(10).rolling(30).max(), h.rolling(10).max()
    brk_lo = c < l.shift(1).rolling(15).min()
    p["double_top"] = ((H2 - H1).abs() / H1 < 0.03) & brk_lo & ~brk_lo.shift(1).fillna(False).astype(bool) & (c.shift(45) < H1 * 0.88)

    p["three_outside_up"] = (c.shift(2) < o.shift(2)) & (c1 > o.shift(1)) & (o.shift(1) < c.shift(2)) & (c1 > o.shift(2)) & (c > c1)
    p["sell_climax"] = prior_down & (v > 2.5 * df.vol20) & (lower >= 0.5 * (h - l)) & (c < df.ema50)

    for k, s in p.items():
        df["p_" + k] = s.fillna(False).astype(bool)
    gflags, gshapes = geo.detect(df)
    for k, arr in gflags.items():
        df["p_" + k] = arr
    df.attrs["geo"] = gshapes
    df["fwd"] = c.shift(-FWD) / c - 1
    up = (c > df.ema50) & (df.ema50 > df.ema200) & (df.ema200 > df.ema200.shift(20))
    dn = (c < df.ema50) & (df.ema50 < df.ema200) & (df.ema200 < df.ema200.shift(20))
    df["trend"] = np.where(up, 1, np.where(dn, -1, 0))
    return df


COST_VN = 0.004      # phí mua 0,15% + phí bán 0,15% + thuế bán 0,1%
COST_CRYPTO = 0.002  # phí taker ~0,1% x2 (spot) / trượt giá


def _stop_series(df: pd.DataFrame) -> pd.Series:
    """Cùng công thức cắt lỗ với decide(): dưới đáy 10 phiên hoặc 1,5 ATR, không xa quá 3 ATR."""
    c, atr = df.close, df.atr
    swing = df.low.rolling(10).min() - 0.2 * atr
    return np.maximum(np.minimum(swing, c - 1.5 * atr), c - 3 * atr)


def trade_sim(frames: list[pd.DataFrame], key: str, d: int, market: str = "vn") -> dict | None:
    """Mô phỏng lệnh như người thật đánh: vào ở giá đóng cửa phiên có tín hiệu, cắt lỗ theo công thức của app,
    chốt lời 2R, tối đa FWD phiên. VN: T+2 -> sớm nhất bán được ở phiên thứ 2 sau ngày mua (chiều T+2);
    nếu mở cửa đã vượt qua điểm cắt lỗ/mục tiêu thì khớp ở giá mở cửa. Trừ phí + thuế."""
    cost = COST_VN if market == "vn" else COST_CRYPTO
    first = 2 if market == "vn" else 1
    res = []
    for df in frames:
        sig = np.flatnonzero(df["p_" + key].values)
        if not len(sig):
            continue
        o, h, l, c = (df[x].values for x in ("open", "high", "low", "close"))
        st = _stop_series(df).values
        n = len(df)
        last_exit = -1
        for i in sig:
            if i <= last_exit or i + FWD >= n or not np.isfinite(st[i]):
                continue  # không chồng lệnh trên cùng một mã
            e = c[i]
            stop = st[i] if d > 0 else 2 * e - st[i]
            risk = abs(e - stop)
            if risk <= 0:
                continue
            tgt = e + 2 * risk * d
            x, j = None, i + FWD
            for k in range(i + first, i + FWD + 1):
                if d > 0:
                    if l[k] <= stop: x = min(o[k], stop); j = k; break
                    if h[k] >= tgt: x = max(o[k], tgt); j = k; break
                else:
                    if h[k] >= stop: x = max(o[k], stop); j = k; break
                    if l[k] <= tgt: x = min(o[k], tgt); j = k; break
            if x is None:
                x = c[i + FWD]
            res.append((d * (x - e) / e - cost, risk / e, j - i))
            last_exit = j
    if len(res) < 15:
        return None
    r = np.array(res)
    return {"n": int(len(r)), "win": float((r[:, 0] > 0).mean()), "avg": float(r[:, 0].mean()),
            "med_risk": float(np.median(r[:, 1])), "hold": float(r[:, 2].mean()), "cost": cost,
            "t": float(r[:, 0].mean() / (r[:, 0].std(ddof=1) / np.sqrt(len(r)))) if r[:, 0].std() > 0 else 0.0}


class PerfTracker:
    """Hiệu suất thực tế các lệnh giả định (mô phỏng theo tín hiệu app, ~6 tháng gần) theo tháng vào lệnh,
    so với biến động trung vị của toàn bộ mã cùng tháng."""

    def __init__(self, months: int = 6):
        self.months = months
        self.trades, self.mret = [], {}

    def add(self, df: pd.DataFrame, trades: list[dict]):
        self.trades += trades or []
        m = df.set_index("time").close.resample("ME").last().pct_change().tail(self.months + 1)
        for k, v in m.items():
            if np.isfinite(v):
                self.mret.setdefault(k.strftime("%m/%Y"), []).append(float(v))

    def summary(self) -> dict:
        by = {}
        for t in self.trades:
            by.setdefault(t["date"][3:], []).append(t)
        keys = sorted(by, key=lambda k: (k[3:], k[:2]))[-self.months:]
        rows = []
        for k in keys:
            cl = [x["ret"] for x in by[k] if not x["open"]]
            op = [x["ret"] for x in by[k] if x["open"]]
            mk = self.mret.get(k)
            rows.append({"month": k, "n": len(cl), "win": round(100 * float(np.mean(np.array(cl) > 0)), 1) if cl else None,
                         "avg": round(float(np.mean(cl)), 2) if cl else None,
                         "tp": sum(x["why"].startswith("chốt") for x in by[k]), "sl": sum(x["why"] == "cắt lỗ" for x in by[k]),
                         "open": len(op), "open_avg": round(float(np.mean(op)), 2) if op else None,
                         "mkt": round(100 * float(np.median(mk)), 1) if mk else None})
        cl = [x["ret"] for k in keys for x in by[k] if not x["open"]]
        tot = {"n": len(cl), "win": round(100 * float(np.mean(np.array(cl) > 0)), 1) if cl else None,
               "avg": round(float(np.mean(cl)), 2) if cl else None}
        return {"rows": rows, "total": tot}


def pattern_stats(frames: list[pd.DataFrame], market: str = "vn") -> dict:
    """Thống kê mỗi mô hình trên toàn rổ: số lần, tỷ lệ đúng, lãi TB sau FWD phiên."""
    allf = pd.concat([f[["time", "fwd", "trend"] + ["p_" + k for k in PATTERNS]] for f in frames], ignore_index=True)
    allf = allf[allf.fwd.notna()]
    base_mean = float(allf.fwd.mean())
    base_up = float((allf.fwd > 0).mean())
    out = {"_base": {"n": int(len(allf)), "mean": base_mean, "up": base_up, "fwd": FWD}}
    for k, (name, d, cat, _) in PATTERNS.items():
        sub = allf.fwd[allf["p_" + k]]
        n = int(len(sub))
        if n == 0:
            out[k] = {"name": name, "dir": d, "n": 0}
            continue
        win = float(((sub > 0) if d > 0 else (sub < 0)).mean())
        base_win = base_up if d > 0 else 1 - base_up
        mean = float(sub.mean())
        out[k] = {"name": name, "dir": d, "n": n, "win": win, "base_win": base_win,
                  "mean": mean, "edge": d * (mean - base_mean)}
        out[k]["valid"] = is_valid(out[k])
        # kiểm tra ổn định: edge riêng từng giai đoạn (trước / từ 2020), nền tính riêng mỗi giai đoạn
        per = []
        for lo, hi in ((None, SPLIT), (SPLIT, None)):
            m = pd.Series(True, index=allf.index)
            if lo is not None:
                m &= allf.time >= lo
            if hi is not None:
                m &= allf.time < hi
            sub_p = allf.fwd[m & allf["p_" + k]]
            per.append({"n": int(len(sub_p)), "edge": float(d * (sub_p.mean() - allf.fwd[m].mean())) if len(sub_p) else None})
        out[k]["periods"] = per
        out[k]["candidate"] = bool(not out[k]["valid"] and n >= 100 and all(x["n"] >= 50 and (x["edge"] or 0) > 0.003 for x in per))
        if out[k]["valid"] or out[k]["candidate"]:
            out[k]["trade"] = trade_sim(frames, k, d, market)
    tr = {}
    for t, lab in ((1, "Xu hướng tăng"), (0, "Đi ngang"), (-1, "Xu hướng giảm")):
        sub = allf.fwd[allf.trend == t]
        if len(sub):
            tr[str(t)] = {"name": lab, "n": int(len(sub)), "up": float((sub > 0).mean()), "mean": float(sub.mean())}
    out["_trend"] = tr
    out["_forming"] = forming_stats(frames)
    return out


def forming_stats(frames: list[pd.DataFrame], horizon: int = 40) -> dict:
    """Bao nhiêu % mô hình đang hình thành (như hiện tại) thực sự hoàn thành đúng hướng trong `horizon` phiên,
    và lãi/lỗ TB 20 phiên tính từ lúc phát hiện (theo hướng kỳ vọng)."""
    agg = {}
    for f in frames:
        flags = {k: f["p_" + k].to_numpy() for k in PATTERNS}
        fwd = f.fwd.to_numpy()
        for e in geo.forming_history(f, flags, horizon):
            a = agg.setdefault(e["k"], {"n": 0, "done": 0, "opposite": 0, "none": 0, "fwd": []})
            a["n"] += 1
            a[e["outcome"]] += 1
            d = geo.FORM_DIR[e["k"]]
            if d and np.isfinite(fwd[e["t"]]):
                a["fwd"].append(d * fwd[e["t"]])
    out = {}
    for k, a in agg.items():
        out[k] = {"name": geo.FORM_NAME[k], "n": a["n"], "done": a["done"] / a["n"], "opposite": a["opposite"] / a["n"],
                  "none": a["none"] / a["n"], "fwd": float(np.mean(a["fwd"])) if a["fwd"] else None, "horizon": horizon}
    return out


def is_valid(st: dict) -> bool:
    """Tín hiệu chỉ được dùng để ra quyết định khi vượt nền rõ ràng trên dữ liệu thật."""
    return bool(st and st.get("n", 0) >= 30 and st.get("edge", 0) > 0.005 and st.get("win", 0) > st.get("base_win", 1) + 0.03)


def _stat_text(st: dict) -> str:
    if not st or st.get("n", 0) < 15:
        return "Chưa đủ mẫu lịch sử để đánh giá (dưới 15 lần)."
    if st.get("candidate"):
        p1, p2 = st["periods"]
        return (f"Lịch sử: {st['n']} lần, đúng hướng {st['win']*100:.0f}% (nền {st['base_win']*100:.0f}%), lãi TB sau {FWD} phiên {st['mean']*100:+.1f}%. "
                f"Edge 2014-2019: {p1['edge']*100:+.2f}%, 2020-nay: {p2['edge']*100:+.2f}% → ỨNG VIÊN: dương ổn định nhưng còn mỏng, chưa trừ phí ~0,3-0,4%.")
    q = ("CÓ EDGE, được dùng để ra khuyến nghị" if is_valid(st)
         else "KHÔNG có edge trên dữ liệu, chỉ để tham khảo, app không dùng nó để khuyến nghị")
    return (f"Lịch sử rổ này: {st['n']} lần, đúng hướng {st['win']*100:.0f}% (nền ngẫu nhiên {st['base_win']*100:.0f}%), "
            f"lãi TB sau {FWD} phiên {st['mean']*100:+.1f}% → {q}.")


def _sig(x: float) -> float:
    return float(f"{float(x):.6g}")


def _fmt(x: float) -> str:
    x = float(x)
    if abs(x) >= 1:
        return f"{x:,.2f}".rstrip("0").rstrip(".")
    return f"{x:.6g}"


def recent_trades(df: pd.DataFrame, keys: list[str], crypto: bool, lookback: int = 120) -> list[dict]:
    """Các lệnh theo đúng quy tắc app từ tín hiệu đã kiểm định/ứng viên trong ~lookback phiên gần đây
    (không chồng lệnh, T+2 với cổ phiếu VN, cắt lỗ / chốt 2R / tối đa FWD phiên)."""
    if not keys:
        return []
    o, h, l, c = (df[x].values for x in ("open", "high", "low", "close"))
    st = _stop_series(df).values
    t = df.time.values
    n = len(df)
    first = 1 if crypto else 2
    cost = COST_CRYPTO if crypto else COST_VN
    sig = np.zeros(n, dtype=bool)
    for k in keys:
        sig |= df["p_" + k].values
    out, busy_until = [], -1
    for i in range(max(0, n - lookback), n):
        if not sig[i] or i <= busy_until or not np.isfinite(st[i]):
            continue
        e, stop = c[i], st[i]
        tgt = e + 2 * (e - stop)
        x, j, why = None, None, None
        for k in range(i + first, min(i + FWD, n - 1) + 1):
            if l[k] <= stop:
                x, j, why = min(o[k], stop), k, "cắt lỗ"
                break
            if h[k] >= tgt:
                x, j, why = max(o[k], tgt), k, "chốt lời 2R"
                break
        if x is None:
            if i + FWD <= n - 1:
                j = i + FWD; x, why = c[j], f"hết {FWD} phiên"
            else:
                j = n - 1; x, why = c[j], "đang giữ"
        out.append({"date": pd.Timestamp(t[i]).strftime("%d/%m/%Y"), "entry": _sig(e), "stop": _sig(stop), "target": _sig(tgt),
                    "exit_date": pd.Timestamp(t[j]).strftime("%d/%m/%Y"), "exit": _sig(x), "why": why,
                    "ret": round((x / e - 1 - (0 if why == "đang giữ" else cost)) * 100, 1), "open": why == "đang giữ",
                    "age": int(n - 1 - i)})
        busy_until = j
    return out


SHRINK_K = 20  # số mẫu "ảo" của toàn thị trường khi gộp với số liệu riêng của mã


def symbol_history(df: pd.DataFrame, stats: dict) -> list[dict]:
    """Mã này đã từng đi theo những mô hình nào: số lần, tỷ lệ đúng hướng, lãi TB 20 phiên của riêng mã,
    và ước lượng gộp với toàn thị trường (shrinkage) vì mỗi mã ít mẫu."""
    out = []
    fwd = df.fwd
    for k, (name, d, _, _) in PATTERNS.items():
        m = df["p_" + k].to_numpy() & fwd.notna().to_numpy()
        n = int(m.sum())
        if n == 0:
            continue
        sub = fwd[m]
        mean_s = float(d * sub.mean())
        win_s = float(((sub > 0) if d > 0 else (sub < 0)).mean())
        g = stats.get(k, {})
        mean_g = float(d * g["mean"]) if g.get("n") else 0.0
        win_g = float(g.get("win", 0.5)) if g.get("n") else 0.5
        out.append({"k": k, "name": name, "dir": d, "n": n, "win": round(win_s * 100, 1), "mean": round(mean_s * 100, 2),
                    "win_all": round(win_g * 100, 1), "mean_all": round(mean_g * 100, 2),
                    "win_mix": round((n * win_s + SHRINK_K * win_g) / (n + SHRINK_K) * 100, 1),
                    "mean_mix": round((n * mean_s + SHRINK_K * mean_g) / (n + SHRINK_K) * 100, 2),
                    "valid": bool(g.get("valid")), "cand": bool(g.get("candidate"))})
    out.sort(key=lambda x: -x["mean_mix"])
    return out


def decide(sym: str, df: pd.DataFrame, stats: dict, divs: list[dict], today, market: str = "vn", ctx: dict | None = None) -> dict:
    crypto = market == "crypto"
    last = df.iloc[-1]
    c, atr = float(last.close), float(last.atr)
    recent = df.tail(3)
    recent5 = df.tail(5)
    fresh = [k for k in PATTERNS if recent["p_" + k].any()]
    rev5 = [k for k in PATTERNS if PATTERNS[k][2] == "dao_chieu" and recent5["p_" + k].any()]
    bull = [k for k in fresh if PATTERNS[k][1] > 0]
    bear = [k for k in fresh if PATTERNS[k][1] < 0]
    trend = int(last.trend)
    ext = (c - float(last.ema20)) / atr if atr else 0
    # thanh khoản TB 20 phiên: tỷ đồng (VN) hoặc triệu USDT (coin)
    val20 = float((df.close * df.volume).tail(20).mean()) * (1e-6 if crypto else 1000 / 1e9)
    unit = "triệu USDT/ngày" if crypto else "tỷ/phiên"
    low_warn, low_block = (3, 0.5) if crypto else (5, 1)
    ret63 = c / float(df.close.iloc[-64]) - 1 if len(df) > 64 else 0.0

    reasons = []
    tname = {1: "TĂNG", -1: "GIẢM", 0: "ĐI NGANG / chưa rõ"}[trend]
    reasons.append({"t": "trend", "txt":
        f"Xu hướng {tname}: giá {_fmt(c)}, EMA20 {_fmt(last.ema20)}, EMA50 {_fmt(last.ema50)}, EMA200 {_fmt(last.ema200)}. "
        + ("Giá nằm trên các đường trung bình xếp chồng tăng." if trend == 1 else
           "Giá dưới các đường trung bình xếp chồng giảm, bắt đáy là ngược dòng." if trend == -1 else
           "Các đường trung bình đan xen, chưa có xu hướng rõ.")})
    for k in fresh:
        name, d, _, expl = PATTERNS[k]
        when = df.time[df["p_" + k]].iloc[-1].strftime("%d/%m")
        reasons.append({"t": "bull" if d > 0 else "bear", "txt": f"{name} phiên {when}. {expl} {_stat_text(stats.get(k))}"})
    sdir, stxt = geo.structure(df)
    reasons.append({"t": "trend", "txt": f"Cấu trúc đỉnh-đáy: {stxt}."})
    forming_now = geo.forming(df)
    fst = stats.get("_forming", {})
    for fm in forming_now:
        st_ = fst.get(fm["k"])
        dtxt = {1: "tăng", -1: "giảm", 0: "lên hoặc xuống"}[fm["dir"]]
        trig = (f"vượt {_fmt(fm['trigger'])}" if fm["dir"] > 0 else f"thủng {_fmt(fm['trigger'])}" if fm["dir"] < 0
                else f"vượt {_fmt(fm['trigger'])} (lên) hoặc thủng {_fmt(fm['trigger_dn'])} (xuống)")
        prob = (f" Lịch sử rổ này: {st_['n']} lần gặp tình huống tương tự, {st_['done']*100:.0f}% hoàn thành đúng hướng trong {st_['horizon']} phiên"
                + (f", {st_['opposite']*100:.0f}% phá ngược" if st_["opposite"] else "") + f", còn lại tan rã"
                + (f"; lãi/lỗ TB 20 phiên theo hướng kỳ vọng {st_['fwd']*100:+.1f}%" if st_.get("fwd") is not None else "") + "."
                if st_ and st_["n"] >= 20 else " Chưa đủ mẫu lịch sử để ước xác suất hoàn thành.")
        reasons.append({"t": "form", "txt": f"Dự báo: {geo.FORM_NAME[fm['k']]}, hướng kỳ vọng {dtxt}. Kích hoạt khi giá đóng cửa {trig}; "
                        f"cắt lỗ ~{_fmt(fm['stop'])}, mục tiêu đo theo chiều cao mô hình ~{_fmt(fm['target'])}.{prob} "
                        f"Đây là xác suất, không phải chắc chắn: chưa phá vỡ thì chưa có tín hiệu."})
        fm["prob"] = st_["done"] if st_ and st_["n"] >= 20 else None
    vr = float(last.volume / last.vol20) if last.vol20 else 1
    if vr >= 1.5:
        reasons.append({"t": "vol", "txt": f"Khối lượng phiên gần nhất gấp {vr:.1f} lần trung bình 20 phiên: dòng tiền đang chú ý."})
    elif vr <= 0.6:
        reasons.append({"t": "vol", "txt": f"Khối lượng chỉ bằng {vr:.1f} lần trung bình: thị trường thờ ơ, tín hiệu kém tin cậy hơn."})
    r = float(last.rsi)
    if r >= 70:
        reasons.append({"t": "bear", "txt": f"RSI {r:.0f}: quá mua, dễ rung lắc, không nên mua đuổi."})
    elif r <= 30:
        reasons.append({"t": "bull", "txt": f"RSI {r:.0f}: quá bán. Một mình RSI thấp không phải tín hiệu mua, cần nến xác nhận."})
    if val20 < low_warn:
        reasons.append({"t": "warn", "txt": f"Thanh khoản thấp (~{val20:.1f} {unit}): dễ bị kéo xả, khó thoát hàng."})

    MT = mtf(df) if not crypto else {}
    # quyết định: chỉ dùng mô hình đã qua kiểm định trên dữ liệu thật
    tr = stats.get("_trend", {})
    tup, tdn = tr.get("1"), tr.get("-1")
    # xu hướng chỉ được dùng nếu dữ liệu cho thấy nó thực sự phân biệt được (tăng tốt hơn giảm rõ rệt)
    trend_ok = bool(tup and tdn and tup["mean"] - tdn["mean"] > 0.005 and tup["up"] > tdn["up"] + 0.03)
    if not trend_ok:
        trend_eff = 0
        tnote = (" Lưu ý: trên dữ liệu hiện tại, xu hướng EMA không dự báo được giá 20 phiên tới "
                 "(nhóm xu hướng giảm còn tăng không kém nhóm tăng), nên app không dùng xu hướng để khuyên mua/bán.")
    else:
        trend_eff = trend
        tnote = ""
    filtered = []
    if not crypto:   # bộ lọc lệnh thua (14/12/2026): tín hiệu không qua lọc thì không dùng để khuyên mua
        for k in list(bull):
            if PATTERNS[k][1] <= 0 or not (stats.get(k, {}).get("valid") or stats.get(k, {}).get("candidate")):
                continue
            fl = (bo_filters(df, k, ctx) if k in ("breakout55", "three_outside_up") else []) \
                + buy_blocks(df, int(np.flatnonzero(df["p_" + k].values)[-1]))
            if fl:
                bull = [b for b in bull if b != k]
                filtered.append(k)
                reasons.append({"t": "warn", "txt": f"{PATTERNS[k][0]}: KHÔNG qua bộ lọc lệnh thua: {'; '.join(fl)}. "
                                "Kiểm định 2013-2026 cho thấy lệnh kiểu này thua nhiều hơn, nên app bỏ qua tín hiệu."})
            elif k == "breakout55":
                reasons.append({"t": "bull", "txt": "Vượt đỉnh 55 phiên qua đủ các bộ lọc lệnh thua (thị trường khoẻ, đã phá vùng tích luỹ tuần, không cản cứng, không từ vùng tranh chấp). "
                                "Kiểm định 2020-6/2026 sau 7 lọc: thắng 52%, lãi TB +3,2%/lệnh sau phí (trước lọc 46%, +1,43%); bỏ thêm vùng tranh chấp: ~53%, +3,7%."})
    cbull = [k for k in bull if stats.get(k, {}).get("candidate")]
    vbull = [k for k in bull if stats.get(k, {}).get("valid")]
    vbear = [k for k in bear if stats.get(k, {}).get("valid")]
    note = "" if (vbull or vbear or not fresh) else " Các mô hình nến xuất hiện gần đây không có edge thống kê nên không làm thay đổi khuyến nghị."
    if vbull and vbear:
        action = "THEO DÕI"
        why = "Có cả tín hiệu tăng và giảm đã kiểm định cùng lúc, chờ thị trường chọn hướng."
    elif vbear:
        if trend_eff == 1:
            action = "CHỐT LỜI MỘT PHẦN"
            why = "Tín hiệu giảm (đã kiểm định) xuất hiện trong xu hướng tăng: hạ tỷ trọng, nâng điểm cắt lỗ."
        elif crypto:
            action = "BÁN KHỐNG"
            why = ("Tín hiệu giảm (đã kiểm định)" + (" khi xu hướng không tăng" if trend_ok else "") + ": có thể bán khống trên Futures với đòn bẩy thấp, đặt cắt lỗ trên đỉnh gần nhất.")
        else:
            action = "BÁN / TRÁNH MUA"
            why = ("Tín hiệu giảm (đã kiểm định)" + (" khi xu hướng không tăng" if trend_ok else "") + ": thoát hàng, không bắt đáy. (Cổ phiếu VN gần như không bán khống được, bán ở đây là thoát hàng.)")
    elif (vbull or cbull) and trend == -1 and not crypto:
        # tạm thời (14/12/2026): lệnh giả định thực tế cho thấy mua tín hiệu nến/vượt đỉnh khi đang xu hướng giảm thua liên tục.
        # Chưa khuyên mua cho tới khi có xác nhận đảo chiều đã kiểm định.
        action = "THEO DÕI"
        why = ("Có tín hiệu tăng nhưng giá đang trong XU HƯỚNG GIẢM (dưới các đường EMA). Kết quả thực tế gần đây cho thấy mua sớm "
               "kiểu này hay bị bắt dao rơi, nên app chưa khuyên mua. Chờ xác nhận đảo chiều (vd. vượt đỉnh gần nhất, lấy lại EMA20).")
    elif vbull:
        if trend_eff == -1:
            action = "MUA THĂM DÒ" if c > float(last.ema20) else "THEO DÕI"
            why = ("Tín hiệu tăng đã kiểm định nhưng ngược xu hướng lớn: chỉ vào tỷ trọng nhỏ." if action == "MUA THĂM DÒ"
                   else "Tín hiệu tăng đã kiểm định nhưng giá còn dưới EMA20 trong xu hướng giảm. Chờ xác nhận.")
        else:
            action = "MUA" if ext < 2.5 else "MUA KHI ĐIỀU CHỈNH"
            why = ("Tín hiệu tăng đã kiểm định, không ngược xu hướng." if trend != -1 else
                   "Tín hiệu tăng đã kiểm định nhưng giá đang trong XU HƯỚNG GIẢM (dưới các đường EMA): rủi ro bắt dao rơi, chỉ vào tỷ trọng nhỏ và tuân thủ cắt lỗ.") + (" Giá đã cách EMA20 hơn 2,5 ATR, chờ lùi về gần EMA20 để giảm rủi ro." if ext >= 2.5 else "")
    elif [k for k in bear if stats.get(k, {}).get("candidate")]:
        action = "THEO DÕI BÁN"
        why = ("Có tín hiệu giảm thuộc nhóm ứng viên: edge dương ổn định ở cả hai giai đoạn lịch sử nhưng còn mỏng. "
               + ("Chưa đủ để bán khống, chỉ nên hạ tỷ trọng nếu đang giữ." if crypto else
                  "Đang giữ thì cân nhắc bán bớt/thoát hàng; chưa có hàng thì không mua. (Chỉ tham khảo, chưa qua kiểm định đầy đủ.)"))
    elif cbull:
        action = "THEO DÕI MUA"
        why = ("Có tín hiệu tăng thuộc nhóm ứng viên: edge dương ổn định ở cả hai giai đoạn 2014-2019 và 2020-nay, "
               "nhưng tỷ lệ thắng chưa đủ cao để khuyên mua thẳng. Nếu vào, chỉ tỷ trọng nhỏ và đặt cắt lỗ.")
    elif trend_eff == 1:
        action = "NẮM GIỮ"
        why = "Xu hướng tăng còn nguyên, chưa có tín hiệu đảo chiều đáng tin. Giữ và dời cắt lỗ theo EMA50." + (" Không mua đuổi lúc này." if ext >= 2.5 else "")
    elif trend_eff == -1:
        action = "TRÁNH MUA"
        why = "Xu hướng giảm, chưa có tín hiệu đảo chiều đáng tin. Đang giữ thì cân nhắc theo điểm cắt lỗ của mình, chưa có hàng thì đứng ngoài."
    else:
        action = "ĐỨNG NGOÀI"
        why = "Chưa có tín hiệu đã kiểm định. Không có lý do thống kê để hành động." if not trend_ok else "Không xu hướng, không tín hiệu đáng tin. Không có lý do để hành động."
    why += note + tnote
    # lệnh từ tín hiệu cũ (đã kiểm định/ứng viên) còn đang mở theo quy tắc app?
    gkeys = [k for k in PATTERNS if PATTERNS[k][1] > 0 and (stats.get(k, {}).get("valid") or stats.get(k, {}).get("candidate"))]
    trades = recent_trades(df, gkeys, crypto)
    if trades and trades[-1]["open"] and not (action.startswith("MUA") or action in ("THEO DÕI MUA", "BÁN / TRÁNH MUA", "CHỐT LỜI MỘT PHẦN", "BÁN KHỐNG", "THEO DÕI BÁN")):
        tr0 = trades[-1]
        action = "NẮM GIỮ"
        why = (f"Lệnh GIẢ ĐỊNH (app tự mô phỏng theo tín hiệu, không phải danh mục thật của ai): mở từ tín hiệu ngày {tr0['date']} (giá {_fmt(tr0['entry'])}): chưa chạm cắt lỗ {_fmt(tr0['stop'])} "
               f"hay mục tiêu {_fmt(tr0['target'])}, lãi tạm tính {tr0['ret']:+.1f}%. Ai đã mua theo tín hiệu thì giữ; "
               f"chưa mua thì không đuổi, chờ tín hiệu mới. Tự đóng sau {FWD} phiên (còn {FWD - tr0['age']} phiên).")
    if trades:
        done = [x for x in trades if not x["open"]]
        reasons.append({"t": "hist", "txt": "Tín hiệu mua gần đây theo quy tắc app (không chồng lệnh, đã trừ phí): " + "; ".join(
            f"{x['date']} mua {_fmt(x['entry'])} → {x['why']} {x['exit_date']} {x['ret']:+.1f}%" for x in trades[-5:])
            + (f". Tổng {len(done)} lệnh đã đóng: thắng {sum(x['ret'] > 0 for x in done)}." if done else "")})
    if val20 < low_block and action not in ("ĐỨNG NGOÀI", "TRÁNH MUA", "BÁN / TRÁNH MUA"):
        action = "ĐỨNG NGOÀI"
        why = f"Thanh khoản chỉ ~{val20:.2f} {unit}: tín hiệu kỹ thuật ở mã này không đáng tin (dễ bị làm giá, khó thoát hàng), app không khuyên mua."
    if len(df) < 220:
        reasons.append({"t": "warn", "txt": f"Mã mới có {len(df)} phiên dữ liệu: EMA200 và các mô hình dài hạn chưa đủ tin cậy."})
    reasons.insert(0, {"t": "act", "txt": why})

    swing_lo = float(df.low.tail(10).min())
    stop = max(min(swing_lo - 0.2 * atr, c - 1.5 * atr), c - 3 * atr)
    levels = {"entry": _sig(c), "stop": _sig(stop), "target": _sig(c + 2 * (c - stop)),
              "risk_pct": round((c - stop) / c * 100, 1), "target_pct": round(2 * (c - stop) / c * 100, 1)}
    if trades and trades[-1]["open"] and action == "NẮM GIỮ":
        tr0 = trades[-1]
        levels["entry"], levels["stop"], levels["target"] = tr0["entry"], tr0["stop"], tr0["target"]
        levels["risk_pct"] = round((tr0["entry"] - tr0["stop"]) / tr0["entry"] * 100, 1)
        levels["target_pct"] = round(2 * levels["risk_pct"], 1)
        levels["open_trade"] = tr0
    sellish = action in ("BÁN KHỐNG", "THEO DÕI BÁN", "BÁN / TRÁNH MUA", "CHỐT LỜI MỘT PHẦN", "KHUYẾN NGHỊ BÁN")
    if sellish:   # mức giá cho chiều bán: đối xứng công thức cắt lỗ của lệnh mua (giống trade_sim)
        sstop = 2 * c - stop
        levels = {"side": -1, "entry": _sig(c), "stop": _sig(sstop), "target": _sig(c - 2 * (sstop - c)),
                  "risk_pct": round((sstop - c) / c * 100, 1), "target_pct": round(2 * (sstop - c) / c * 100, 1)}
    # kỳ vọng theo kiểm định lệnh thật (phí, thuế, T+2) của mô hình đang kích hoạt
    buyish = action.startswith("MUA") or action in ("THEO DÕI MUA", "NẮM GIỮ")
    # chỉ lấy số kiểm định của tín hiệu ĐANG kích hoạt (trước đây lấy nhầm mô hình tốt nhất toàn bảng)
    active = (vbull + cbull) if buyish else (vbear + [b for b in bear if stats.get(b, {}).get("candidate")])
    if not active and levels.get("open_trade"):
        active = gkeys
    used = [k for k in active if stats.get(k, {}).get("trade")]
    if used:
        k = max(used, key=lambda x: stats[x]["trade"]["avg"])
        t = stats[k]["trade"]
        levels["exp"] = {"pattern": PATTERNS[k][0], "n": t["n"], "win": round(t["win"] * 100, 1), "avg": round(t["avg"] * 100, 2),
                         "hold": round(t["hold"], 1), "cost": round(t["cost"] * 100, 2)}
        reasons.insert(1, {"t": "act", "txt":
            f"Kỳ vọng theo kiểm định ({PATTERNS[k][0]}, {t['n']} lệnh mô phỏng, không chồng lệnh): thắng {t['win']*100:.0f}%, "
            f"lãi/lỗ TB {t['avg']*100:+.2f}%/lệnh SAU phí{' + thuế' if not crypto else ''} {t['cost']*100:.1f}%, giữ TB {t['hold']:.0f} phiên. "
            f"Cắt lỗ cách giá ~{levels['risk_pct']}%, mục tiêu 2R ~+{levels['target_pct']}%."
            + (" Đã tính T+2: không bán được trước chiều T+2, nếu giá thủng cắt lỗ sớm hơn thì lỗ thực có thể lớn hơn mức cắt lỗ." if not crypto else "")})

    # QUY TẮC CỦA SẾP (14/12/2026, sửa lần 2): tín hiệu có lãi sau phí trong kiểm định -> khuyến nghị MUA/BÁN bình thường,
    # ghi tỷ lệ thắng; đạt thắng >= 70% thì đánh dấu SAO. Không có lãi sau phí -> chỉ THEO DÕI.
    WIN_STAR = 70.0
    star = False
    regime_rule = None
    strong_buy = action.startswith("MUA")
    strong_sell = action in ("BÁN KHỐNG", "BÁN / TRÁNH MUA", "CHỐT LỜI MỘT PHẦN")
    if strong_buy or strong_sell:
        e = levels.get("exp")
        if e and e["avg"] > 0:
            star = e["win"] >= WIN_STAR
        else:
            action = "THEO DÕI MUA" if strong_buy else "THEO DÕI BÁN"
            why = ("Tỷ lệ thắng trong kiểm định " + (f"{e['win']:.0f}%" if e else "chưa đo được")
                   + ", chưa có lãi sau phí rõ ràng: chỉ theo dõi. ") + why
            reasons[0] = {"t": "act", "txt": why}
    # quy tắc theo thời tiết thị trường (kiểm định 715 mã 2012-2026, xem /mnt/project-files/fable-research/BAO_CAO.md)
    if ctx and not crypto and action in ("ĐỨNG NGOÀI", "THEO DÕI", "NẮM GIỮ", "THEO DÕI MUA", "TRÁNH MUA") and val20 >= 1 and c >= 3:
        hi250 = float(df.high.tail(250).max())
        rs = ctx.get("rs120")
        if ctx.get("A1") and rs is not None and rs > 0.7 and MT.get("m_above", True):
            regime_rule = ("A1", "Thị trường vừa bị bán tháo rồi bật lại, mã thuộc nhóm khỏe nhất 6 tháng", 56, 60, 2.0)
        elif ctx.get("A3") and c >= hi250 * 0.95:
            regime_rule = ("A3", "Thị trường yên và đang lên, mã sát đỉnh 52 tuần", 56, 60, 1.1)
        if regime_rule:
            bb = buy_blocks(df, len(df) - 1)
            if bb:
                reasons.append({"t": "warn", "txt": f"Quy tắc {regime_rule[0]} ({regime_rule[1].lower()}) bị loại: {'; '.join(bb)}."})
                regime_rule = None
        if regime_rule and action != "NẮM GIỮ":
            k_, txt_, w1, w2, avg2 = regime_rule
            action = "MUA"
            levels = {"entry": _sig(c), "stop": _sig(c - 2 * atr), "target": _sig(c + 2 * atr),
                      "risk_pct": round(2 * atr / c * 100, 1), "target_pct": round(2 * atr / c * 100, 1),
                      "exp": {"pattern": txt_, "n": 0, "win": float(w2), "avg": avg2, "hold": 15, "cost": 0.4}, "rule": k_}
            why = (f"{txt_}. Kiểm định 715 mã 2012-2026: thắng {w1}% (2012-19) và {w2}% (2020-26), lãi TB ~+{str(avg2).replace('.', ',')}%/lệnh sau phí "
                   "(cắt lỗ 2 ATR, chốt lời 2 ATR, tối đa 40 phiên, T+2). Năm thị trường xấu vẫn thua (2018, 2022, 2026 chỉ thắng 44-51%).")
            reasons[0] = {"t": "act", "txt": why}
    buyish = action.startswith("MUA") or action in ("THEO DÕI MUA", "NẮM GIỮ")
    upcoming = []
    for d in divs:
        try:
            dd = pd.Timestamp(d["exdate"]).date()
        except Exception:
            continue
        if 0 <= (dd - today).days <= 45:
            upcoming.append({**d, "days": (dd - today).days})
    if upcoming and not crypto:
        u = upcoming[0]
        reasons.append({"t": "div", "txt": f"Sắp GDKHQ cổ tức {u['kind'].lower()} ngày {pd.Timestamp(u['exdate']).strftime('%d/%m/%Y')} "
                        f"(còn {u['days']} ngày){', ' + u['value'] if u.get('value') else ''}. Lưu ý: giá được điều chỉnh giảm tương ứng "
                        f"vào ngày GDKHQ, mua chỉ để ăn cổ tức không tự tạo ra lợi nhuận (còn mất thuế 5%)."})

    # bản tóm tắt dễ hiểu cho người xem
    tplain = {1: "đang trong xu hướng TĂNG (giá trên các đường trung bình)", -1: "đang trong xu hướng GIẢM (giá dưới các đường trung bình)",
              0: "đang đi ngang, chưa rõ xu hướng"}[trend]
    pw = [f"Giá {tplain}."]
    sig_names = [f"{PATTERNS[k][0]} (phiên {df.time[df['p_' + k]].iloc[-1].strftime('%d/%m')})" for k in fresh
                 if (stats.get(k, {}).get("valid") or stats.get(k, {}).get("candidate")) and k not in filtered]
    if filtered:
        pw.append("Bị loại vì không qua bộ lọc lệnh thua: " + ", ".join(PATTERNS[k][0] for k in filtered) + ".")
    pw.append("Tín hiệu đang có: " + "; ".join(sig_names) + "." if sig_names else "Hiện không có tín hiệu mua/bán nào đáng tin.")
    pw.append(why.split(". ")[0].rstrip(".") + ".")
    vnd = (lambda x: f"{x:,.0f}".replace(",", ".") if x >= 1000 else f"{x:.4g}".replace(".", ",")) if crypto else (lambda x: f"{x * 1000:,.0f}".replace(",", "."))
    pc = lambda x: f"{x:g}".replace(".", ",")
    plan = None
    if (buyish and action != "NẮM GIỮ") or levels.get("open_trade"):
        L = levels
        plan = (f"{'Lệnh giả định đã mua ở' if L.get('open_trade') else 'Mua quanh'} {vnd(L['entry'])}. Cắt lỗ {vnd(L['stop'])} (-{pc(L['risk_pct'])}%). "
                f"Chốt lời {vnd(L['target'])} (+{pc(L.get('target_pct', 2 * L['risk_pct']))}%). Tối đa {40 if L.get('rule') else 20} phiên"
                + (", sớm nhất bán chiều T+2." if not crypto else "."))
    if sellish:
        L = levels
        if action == "CHỐT LỜI MỘT PHẦN":
            plan = (f"Đang giữ thì chốt bớt quanh {vnd(L['entry'])} và dời cắt lỗ lên gần giá. Nếu giá đóng cửa vượt {vnd(L['stop'])} (+{pc(L['risk_pct'])}%) thì tín hiệu giảm sai. "
                    f"Chưa có hàng thì không mua lúc này." + ("" if not crypto else " Không bán khống ngược xu hướng tăng."))
        elif crypto:
            plan = (f"Bán khống (Futures) quanh {vnd(L['entry'])}. Cắt lỗ {vnd(L['stop'])} (+{pc(L['risk_pct'])}%). "
                    f"Chốt lời {vnd(L['target'])} (-{pc(L['target_pct'])}%). Tối đa 20 ngày, đòn bẩy thấp (2-3x).")
        else:
            plan = (f"Đang giữ thì bán quanh {vnd(L['entry'])}. Nếu giá đóng cửa vượt lại {vnd(L['stop'])} (+{pc(L['risk_pct'])}%) thì tín hiệu giảm sai. "
                    f"Giá có thể về {vnd(L['target'])} (-{pc(L['target_pct'])}%). Chưa có hàng thì không mua. Cổ phiếu VN không bán khống được.")
    odds = None
    if levels.get("exp"):
        e = levels["exp"]
        odds = (f"Trong quá khứ, cứ 10 lần có tín hiệu \"{e['pattern']}\" thì khoảng {round(e['win'] / 10)} lần "
                + ("lãi. " if buyish else "giá giảm tiếp (bán ra là đúng). ")
                + f"Tính cả lần đúng lẫn sai, trung bình mỗi lệnh {'+' if e['avg'] >= 0 else ''}{pc(e['avg'])}% sau phí, giữ khoảng {round(e['hold'])} phiên.")
    risk = []
    if trend == -1 and buyish:
        risk.append("Đang xu hướng giảm: dễ bắt dao rơi.")
    if val20 < low_warn:
        risk.append(f"Thanh khoản thấp (~{pc(round(val20, 1))} {unit}): khó mua bán đúng giá.")
    if not crypto and buyish:
        risk.append("T+2: giá giảm mạnh ngay sau khi mua thì chưa bán được.")
    if not risk:
        risk.append("Mọi tín hiệu đều có thể sai; luôn đặt cắt lỗ.")
    plain = {"verdict": action, "why": pw, "plan": plan, "odds": odds, "risk": " ".join(risk)}
    if MT:
        plain["mtf"] = mtf_lines(MT, vnd, float(df.low.tail(10).min()))

    # SÓNG NGẮN / SÓNG DÀI (sếp 14/12/2026: sóng dài = mục tiêu +20%; fable-research/SONG_20.md)
    wave = None
    if not crypto and action.startswith("MUA"):
        sma50 = float(df.close.tail(50).mean())
        szz = (MT or {}).get("supply") or {}
        long_ok = bool(MT.get("w_up") and szz.get("pct", 100) < 25 and MT.get("oh", 100) < 10 and c > sma50)
        wave = "dai" if long_ok else "ngan"
        if plain.get("plan"):
            plain["plan"] = "SÓNG NGẮN (giữ 2-3 tuần): " + plain["plan"]
        if long_ok:
            st8 = c * 0.92
            levels["long"] = {"stop": _sig(st8), "ma50": _sig(sma50)}
            plain["plan_long"] = (f"SÓNG DÀI (giữ 1-3 tháng, nhắm +20% trở lên): mua quanh {vnd(c)}, cắt lỗ 8% ở {vnd(st8)}, KHÔNG chốt lời cố định, "
                                  f"giữ tới khi giá đóng cửa dưới MA50 (hiện {vnd(sma50)}) thì bán. Mã đủ điều kiện vì khung tuần đang lên và trên đầu thoáng. "
                                  "Lịch sử: cứ 10 lệnh thì khoảng 4 lệnh đạt +20%, 6 lệnh thua (lỗ nhỏ); lãi chủ yếu đến từ vài lệnh chạy rất xa.")
        else:
            why_n = [x for x, ok in (("khung tuần chưa lên", MT.get("w_up")), ("còn vùng cản tuần dày", szz.get("pct", 100) < 25),
                                      ("có cản cứng gần", MT.get("oh", 100) < 10), ("giá dưới MA50", c > sma50)) if not ok]
            plain["plan_long"] = "Không hợp ăn sóng dài: " + ", ".join(why_n) + ". Chỉ đánh sóng ngắn."
    cats = []
    if action.startswith("MUA") or action in ("THEO DÕI MUA", "KHUYẾN NGHỊ MUA"):
        cats.append("tiem_nang")
    if wave == "dai":
        cats.append("song_dai")
    if rev5:
        cats.append("dao_chieu")
    if upcoming:
        cats.append("co_tuc")

    edge = sum(PATTERNS[k][1] * (stats.get(k, {}).get("edge", 0) or 0) for k in fresh if stats.get(k, {}).get("valid") or stats.get(k, {}).get("candidate")) * 100
    score = round(edge + trend_eff * 2 + ret63 * 10 + (1 if vr >= 1.5 else 0), 2)
    return {"symbol": sym, "price": _sig(c), "chg": round((c / float(df.close.iloc[-2]) - 1) * 100, 2),
            "date": last.time.strftime("%Y-%m-%d"), "trend": trend, "rsi": round(r, 1), "volRatio": round(vr, 2),
            "value20": round(val20, 1), "ret63": round(ret63 * 100, 1), "action": action, "score": score,
            "patterns": [{"k": k, "name": PATTERNS[k][0], "dir": PATTERNS[k][1], "valid": bool(stats.get(k, {}).get("valid")), "cand": bool(stats.get(k, {}).get("candidate"))} for k in fresh],
            "reversal5": rev5, "reasons": reasons, "levels": levels, "dividends": upcoming, "cats": cats,
            "trades": trades, "forming": forming_now, "phist": symbol_history(df, stats), "plain": plain, "star": bool(star), "wave": wave, "supply": MT.get("supply") if MT else None,
            "f": filter_metrics(df, MT, ctx) if MT else None,
            "years": round((df.time.iloc[-1] - df.time.iloc[0]).days / 365.25, 1)}


def chart_payload(df: pd.DataFrame, bars: int = 200) -> dict:
    t = df.tail(bars)
    ts = t.time.dt.strftime("%Y-%m-%d").tolist()
    markers = []
    for k, (name, d, _, _) in PATTERNS.items():
        last_i = -99
        for i in np.flatnonzero(t["p_" + k].to_numpy()):
            if i - last_i > 5:  # bỏ tín hiệu lặp lại liên tiếp cho chart đỡ rối
                markers.append({"time": t.time.iloc[i].strftime("%Y-%m-%d"), "dir": d, "k": k, "name": name, "short": SHORT[k]})
            last_i = i
    markers.sort(key=lambda m: m["time"])
    off = len(df) - len(t)
    day = lambda i: df.time.iloc[int(i)].strftime("%Y-%m-%d")
    shapes = []
    for g in df.attrs.get("geo", []):
        if g["t"] < off + 10:
            continue
        lines = [[[day(max(i, off)), _sig(p if i >= off else _interp(seg, off))] for i, p in seg] for seg in g["lines"]]
        shapes.append({"k": g["k"], "name": PATTERNS[g["k"]][0], "dir": PATTERNS[g["k"]][1], "time": day(g["t"]),
                       "lines": lines, "stop": _sig(g["stop"]), "target": _sig(g["target"])})
    bd = pd.offsets.BDay() if (df.time.dt.dayofweek < 5).all() else pd.offsets.Day()
    last_t = df.time.iloc[-1]
    def day2(i):
        i = int(i)
        return df.time.iloc[i].strftime("%Y-%m-%d") if i < len(df) else (last_t + bd * (i - len(df) + 1)).strftime("%Y-%m-%d")
    forming = []
    for fm in (geo.forming(df) if len(df) else []):
        conv = lambda segs: [[[day2(max(i, off)), _sig(p if i >= off else _interp(seg, off))] for i, p in seg] for seg in segs]
        forming.append({"k": fm["k"], "name": geo.FORM_NAME[fm["k"]], "dir": fm["dir"], "lines": conv(fm["lines"]), "proj": conv(fm["proj"]),
                        "trigger": _sig(fm["trigger"]), "trigger_dn": _sig(fm.get("trigger_dn", fm["trigger"])),
                        "stop": _sig(fm["stop"]), "target": _sig(fm["target"])})
    r = lambda s: [_sig(x) for x in s]
    return {"forming": forming, "t": ts, "o": r(t.open), "h": r(t.high), "l": r(t.low), "c": r(t.close), "v": [int(x) for x in t.volume],
            "ema20": r(t.ema20), "ema50": r(t.ema50), "ema200": r(t.ema200), "markers": markers, "geo": shapes[-6:]}


def _interp(seg, i):
    """Giá trên đoạn thẳng của mô hình tại phiên i (dùng khi cắt chart)."""
    for (i1, p1), (i2, p2) in zip(seg, seg[1:]):
        if i1 <= i <= i2 and i2 != i1:
            return p1 + (p2 - p1) * (i - i1) / (i2 - i1)
    return seg[0][1]


def _nan2none(o):
    if isinstance(o, float):
        return None if (math.isnan(o) or math.isinf(o)) else o
    if isinstance(o, dict):
        return {k: _nan2none(v) for k, v in o.items()}
    if isinstance(o, (list, tuple)):
        return [_nan2none(v) for v in o]
    return o


def jdumps(o, **kw):
    """JSON hợp lệ cho trình duyệt: NaN/Inf -> null."""
    return json.dumps(_nan2none(o), ensure_ascii=False, allow_nan=False, **kw)


def supply_zone(df: pd.DataFrame, i: int | None = None) -> dict | None:
    """Độ dày vùng tích luỹ cũ trên đầu (bộ lọc 7, ý của sếp 14/12/2026): trong 104 tuần đã đóng trước tuần của phiên i,
    tỉ lệ số tuần có giá đóng cửa nằm trong (giá, giá x 1,20]. Cần >= 62 tuần. Trả về pct (%), lo/hi (biên giá các tuần đó)."""
    i = len(df) - 1 if i is None else i
    c = float(df.close.iloc[i])
    d = df.iloc[: i + 1].set_index("time")
    wk = d.close.resample("W-FRI").last().dropna()
    wk = wk[wk.index.to_period("W-FRI") < d.index[-1].to_period("W-FRI")].tail(104)
    if len(wk) < 62:
        return None
    inb = wk[(wk > c) & (wk <= c * 1.2)]
    pct = len(inb) / len(wk) * 100
    sup = wk[(wk >= c * 0.8) & (wk <= c)]   # vùng hỗ trợ: cùng cách đo, phía dưới (giá -20% tới giá)
    return {"pct": round(pct, 1), "lo": _sig(float(inb.min())) if len(inb) else None, "hi": _sig(float(inb.max())) if len(inb) else None,
            "s_pct": round(len(sup) / len(wk) * 100, 1), "s_lo": _sig(float(sup.min())) if len(sup) else None,
            "s_hi": _sig(float(sup.max())) if len(sup) else None}


def overhead_daily(df: pd.DataFrame, i: int) -> float:
    """Cản cứng (điều kiện 9): % số phiên trong 90 phiên trước phiên i có giá đóng cửa trong (giá, giá +10%]."""
    c = float(df.close.iloc[i])
    w = df.close.iloc[max(0, i - 90): i]
    return float(((w > c) & (w <= c * 1.1)).mean() * 100) if len(w) else 0.0


def chop_zone(df: pd.DataFrame, i: int) -> tuple[bool, int, float]:
    """Vùng tranh chấp (điều kiện 10): 30 phiên trước phiên i, biên độ đóng cửa < 6 ATR và cắt qua mức giữa >= 6 lần."""
    w = df.close.iloc[max(0, i - 30): i]
    a = float(df.atr.iloc[i - 1]) if i > 0 else float(df.atr.iloc[i])
    if len(w) < 30 or not a:
        return False, 0, 0.0
    mid = (w.max() + w.min()) / 2
    side = np.sign(w.values - mid)
    side = side[side != 0]
    crosses = int((np.diff(side) != 0).sum())
    rng = float((w.max() - w.min()) / a)
    return bool(rng < 6 and crosses >= 6), crosses, rng


def weekly_downtrend(df: pd.DataFrame, i: int) -> float | None:
    """Điều kiện 8: đường xu hướng giảm khung tuần nối 2 đỉnh tuần gần nhất (đỉnh sau thấp hơn, đã xác nhận 4 tuần mỗi bên).
    Trả về giá trị đường tại tuần hiện tại nếu giá đang DƯỚI đường, ngược lại None."""
    d = df.iloc[: i + 1].set_index("time")
    wk = d.high.resample("W-FRI").max().dropna()
    wkc = wk[wk.index.to_period("W-FRI") < d.index[-1].to_period("W-FRI")]
    if len(wkc) < 20:
        return None
    v = wkc.values
    piv = [j for j in range(4, len(v) - 4) if v[j] == v[j - 4: j + 5].max()]
    if len(piv) < 2:
        return None
    j1, j2 = piv[-2], piv[-1]
    if v[j2] >= v[j1]:
        return None
    line = v[j2] + (v[j2] - v[j1]) / (j2 - j1) * (len(v) - j2)
    c = float(df.close.iloc[i])
    return float(line) if c < line else None


def daily_trendline(df: pd.DataFrame, k: int = 5, gap: int = 60, win: int = 40) -> dict | None:
    """Trendline nhịp chỉnh khung ngày (cách vàng/BTC H4, xau-bot-telegram/trendline-h4/tl2.py): nối 2 đỉnh xoay chiều liền nhau
    (cao nhất ±5 phiên, đã đủ 5 phiên xác nhận), đỉnh sau thấp hơn, cách <= 60 phiên; theo dõi 40 phiên sau xác nhận,
    phá = phiên đầu tiên đóng cửa trên đường. Trả về đường gần nhất còn hiệu lực hoặc vừa bị phá (offset tính từ phiên cuối)."""
    h, c = df.high.values, df.close.values
    n = len(c)
    ph = [i for i in range(k, n - k) if h[i] == h[i - k:i + k + 1].max()]
    for a, b in reversed(list(zip(ph[:-1], ph[1:]))):
        if b + k + win <= n - 4:
            break
        if not h[b] < h[a] or b - a > gap:
            continue
        slp = (h[b] - h[a]) / (b - a)
        line = lambda t: h[a] + slp * (t - a)
        brk = None
        for t in range(b + k, min(b + k + win, n)):
            if c[t] > line(t):
                brk = t if c[t - 1] <= line(t - 1) else -1
                break
        if brk == -1 or (brk is not None and brk < n - 3):
            continue
        end = brk if brk is not None else n - 1
        return {"a": int(n - 1 - a), "va": round(float(h[a]), 3), "e": int(n - 1 - end), "ve": round(float(line(end)), 3), "brk": brk is not None}
    return None


def classic_metrics(df: pd.DataFrame) -> dict:
    """Điều kiện kỹ thuật của các bộ lọc kinh điển cho trang Bộ lọc (bản gần đúng trên nến ngày đóng cửa).
    t20/t55: Turtle (Dennis/Eckhardt) - đóng cửa vượt đỉnh 20/55 phiên trước đó, trong 3 phiên gần nhất.
    dv: Darvas - vượt nóc hộp (đỉnh 20 phiên trước, đã giữ >= 3 phiên), nóc hộp sát đỉnh 52 tuần (>= 95%),
        hộp sâu <= 15%, khối lượng >= 1,5 lần TB 20 phiên, trong 3 phiên gần nhất.
    w2: Weinstein giai đoạn 2 - tuần đóng trên MA30 tuần, MA30 tuần đi lên so với 4 tuần trước.
    w2b: Weinstein điểm mua - trong 2 tuần gần nhất tuần đóng vượt đỉnh 20 tuần trước đó, khối lượng tuần >= 2 lần TB 4 tuần trước,
        và đang ở giai đoạn 2."""
    h, l, c, v = df.high.values, df.low.values, df.close.values, df.volume.values.astype(float)
    n = len(c)
    out = {"t20": False, "t55": False, "dv": False, "w2": False, "w2b": False}
    for k, key in ((20, "t20"), (55, "t55")):
        out[key] = any(c[t] > h[t - k:t].max() for t in range(max(k, n - 3), n))
    for t in range(max(260, n - 3), n):
        win = h[t - 20:t]
        j = int(win.argmax()) + t - 20
        top = h[j]
        if t - j < 4 or c[t] <= top or top < 0.95 * h[t - 250:t].max():
            continue
        if (top - l[j:t].min()) / top > 0.15 or v[t] < 1.5 * v[t - 20:t].mean():
            continue
        out["dv"] = True
    try:
        w = df.set_index(pd.to_datetime(df.time)).resample("W-FRI").agg({"high": "max", "close": "last", "volume": "sum"}).dropna()
        if len(w) >= 36:
            ma = w.close.rolling(30).mean()
            st2 = lambda i: w.close.iloc[i] > ma.iloc[i] and ma.iloc[i] > ma.iloc[i - 4]
            out["w2"] = bool(st2(-1))
            for i in (-2, -1):
                if st2(i) and w.close.iloc[i] > w.high.iloc[i - 20:i].max() and w.volume.iloc[i] >= 2 * w.volume.iloc[i - 4:i].mean():
                    out["w2b"] = True
    except Exception:
        pass
    return {k: bool(x) for k, x in out.items()}


def filter_metrics(df: pd.DataFrame, MT: dict, ctx: dict | None) -> dict:
    """Số liệu cho trang Bộ lọc tự chọn (stock/loc.html): tính sẵn mỗi ngày, lọc ở trình duyệt."""
    c = df.close
    n = len(df) - 1
    px = float(c.iloc[-1])
    sma = lambda k: float(c.tail(k).mean()) if len(c) >= k else None
    s50, s150, s200 = sma(50), sma(150), sma(200)
    s200_prev = float(c.iloc[-221:-21].mean()) if len(c) >= 221 else None
    hi52, lo52 = float(df.high.tail(250).max()), float(df.low.tail(250).min())
    val = float((c * df.volume).tail(20).median()) * 1000 / 1e9
    rs = (ctx or {}).get("rs120")
    last = df.iloc[-1]
    mm = None
    if s200 and s150 and s200_prev:
        mm = sum([px > s150 and px > s200, s150 > s200, s200 > s200_prev, s50 > s150 and s50 > s200, px > s50,
                  px >= lo52 * 1.3, px >= hi52 * 0.75, rs is not None and rs >= 0.7])
    bo = bool(df["p_breakout55"].tail(3).any()) if "p_breakout55" in df else False
    dtl_brk = False
    if n > 5 and not MT.get("dtl"):
        try:
            dtl_brk = weekly_downtrend(df, n - 5) is not None
        except Exception:
            dtl_brk = False
    r = lambda x, d=1: None if x is None or not np.isfinite(x) else round(float(x), d)
    return {"v": r(val), "a50": bool(s50 and px > s50), "a200": bool(s200 and px > s200),
            "stk": bool(px > last.ema20 > last.ema50 > last.ema200),
            "r60": r((px / float(c.iloc[-61]) - 1) * 100) if len(c) > 61 else None,
            "h52": r((1 - px / hi52) * 100), "l52": r((px / lo52 - 1) * 100),
            "rs": r(rs * 100, 0) if rs is not None else None, "mm": mm,
            "sz": r((MT.get("supply") or {}).get("pct"), 0), "dtl": bool(MT.get("dtl")), "oh": r(MT.get("oh"), 0),
            "chop": bool((MT.get("chop") or (False,))[0]), "bo": bo, "tlb": bool(dtl_brk), "tdl": daily_trendline(df), **classic_metrics(df)}


def buy_blocks(df: pd.DataFrame, i: int) -> list[str]:
    """Điều kiện 8 và 9: áp cho MỌI tín hiệu mua."""
    fail = []
    ln = weekly_downtrend(df, i)
    if ln:
        fail.append(f"giá còn dưới đường xu hướng giảm khung tuần (~{_fmt(ln)})")
    oh = overhead_daily(df, i)
    if oh >= 10:
        fail.append(f"cản cứng ngay trên đầu: {oh:.0f}% số phiên 90 ngày qua đóng cửa trong khoảng giá mua tới +10% (cần < 10%)")
    return fail


def bo_filters(df: pd.DataFrame, key: str, ctx: dict | None) -> list[str]:
    """Bộ lọc lệnh thua (fable-research/BO_LOC_LENH_THUA.md, kiểm 2013-2026). Trả về danh sách điều kiện KHÔNG đạt.
    breakout55: lọc 1-7 + 10 (vùng tranh chấp). Three Outside Up: lọc 1-4 + vùng trên đầu < 25%. Lọc 8, 9 áp cho mọi tín hiệu mua (buy_blocks)."""
    fail = []
    i = int(np.flatnonzero(df["p_" + key].values)[-1])
    val = float((df.close * df.volume).iloc[max(0, i - 19): i + 1].median()) * 1000 / 1e9
    if val < 1:
        fail.append(f"thanh khoản trung vị 20 phiên chỉ ~{val:.2f} tỷ (cần ≥ 1 tỷ)")
    if ctx:
        if ctx.get("br50") is not None and ctx["br50"] < 50:
            fail.append(f"chỉ {ctx['br50']:.0f}% mã thanh khoản trên MA50 (cần ≥ 50%)")
        if ctx.get("idx200") is False:
            fail.append("VN-Index dưới MA200")
        if ctx.get("low20") is not None and ctx["low20"] >= 3:
            fail.append(f"{str(ctx['low20']).replace('.', ',')}% mã thủng đáy 20 phiên (cần < 3%)")
    sz = supply_zone(df, i)
    lim = 10 if key == "breakout55" else 25
    if sz and sz["pct"] >= lim:
        fail.append(f"vùng tích luỹ cũ khung tuần ngay trên đầu còn dày ({sz['pct']:.0f}% số tuần 2 năm qua đóng cửa trong khoảng giá vào tới +20%, cần < {lim}%): chưa phá cản")
    if key == "breakout55":
        ch, ncr, crng = chop_zone(df, i)
        if ch:
            fail.append(f"đi ra từ vùng tranh chấp (30 phiên lình xình trong {crng:.1f} ATR, cắt qua lại {ncr} lần)")
        rng, a = float(df.high.iloc[i] - df.low.iloc[i]), float(df.atr.iloc[i - 1]) if i > 0 else float(df.atr.iloc[i])
        if a and rng > 2.7 * a:
            fail.append(f"nến vượt đỉnh quá dài ({rng / a:.1f} ATR, tối đa 2,7)")
        if i >= 60:
            r60 = float(df.close.iloc[i] / df.close.iloc[i - 60] - 1)
            if r60 < 0.07:
                fail.append(f"60 phiên trước mã chỉ {r60 * 100:+.0f}% (cần ≥ +7%)")
    return fail


def _pivots(hi: pd.Series, lo: pd.Series, k: int):
    """Đỉnh/đáy đã xác nhận: cao (thấp) nhất so với k nến trước và k nến sau."""
    w = 2 * k + 1
    ph = hi[(hi == hi.rolling(w, center=True).max())].dropna()
    pl = lo[(lo == lo.rolling(w, center=True).min())].dropna()
    return ph, pl


def mtf(df: pd.DataFrame) -> dict:
    """Đa khung Tháng -> Tuần -> Ngày (fable-research/DA_KHUNG.md). Chỉ để đọc, kiểm định cho thấy tác dụng nhỏ."""
    d = df.set_index("time")
    c = float(d.close.iloc[-1])
    agg = {"high": "max", "low": "min", "close": "last"}
    mo = d.resample("ME").agg(agg).dropna()
    wk = d.resample("W-FRI").agg(agg).dropna()
    cur_m, cur_w = d.index[-1].to_period("M"), d.index[-1].to_period("W-FRI")
    moc = mo[mo.index.to_period("M") < cur_m]     # chỉ tháng/tuần đã đóng
    wkc = wk[wk.index.to_period("W-FRI") < cur_w]
    n = len(df) - 1
    out = {"price": c, "supply": supply_zone(df), "oh": overhead_daily(df, n), "chop": chop_zone(df, n), "dtl": weekly_downtrend(df, n)}
    ma10 = moc.close.rolling(10).mean()
    if len(moc) >= 13 and np.isfinite(ma10.iloc[-1]):
        out["m_up"] = bool(moc.close.iloc[-1] > ma10.iloc[-1] and ma10.iloc[-1] > ma10.iloc[-4])
        out["m_above"] = bool(moc.close.iloc[-1] > ma10.iloc[-1])
        out["m_ma"] = float(ma10.iloc[-1])
    ma30 = wkc.close.rolling(30).mean()
    if len(wkc) >= 35 and np.isfinite(ma30.iloc[-1]):
        out["w_up"] = bool(wkc.close.iloc[-1] > ma30.iloc[-1] and ma30.iloc[-1] > ma30.iloc[-6])
        out["w_ma"] = float(ma30.iloc[-1])
    s50, s200 = d.close.rolling(50).mean(), d.close.rolling(200).mean()
    if np.isfinite(s200.iloc[-1]):
        out["d_up"] = bool(c > s50.iloc[-1] > s200.iloc[-1])
    elif np.isfinite(s50.iloc[-1]):
        out["d_up"] = bool(c > s50.iloc[-1])
    for tag, bars_, k in (("m", mo, 3), ("w", wk[wk.index >= wk.index[-1] - pd.Timedelta(days=5 * 365)], 4)):
        ph, pl = _pivots(bars_.high, bars_.low, k)
        above, below = ph[ph > c], pl[pl < c]
        out[tag + "_res"] = float(above.min()) if len(above) else None
        out[tag + "_sup"] = float(below.max()) if len(below) else None
    return out


def mtf_lines(m: dict, fmt, entry_sup: float) -> list[str]:
    pct = lambda x: f"{(x / m['price'] - 1) * 100:+.0f}%"
    def lv(tag):
        r, s_ = m.get(tag + "_res"), m.get(tag + "_sup")
        return ("cản gần nhất " + (f"{fmt(r)} ({pct(r)})" if r else "không còn (đang ở vùng giá cao nhất)")
                + (f", hỗ trợ {fmt(s_)} ({pct(s_)})" if s_ else ""))
    word = lambda u: "LÊN" if u else "XUỐNG / chưa lên"
    L = []
    if "m_up" in m:
        L.append(f"Tháng: {word(m['m_up'])} (giá {'trên' if m['m_above'] else 'dưới'} MA10 tháng {fmt(m['m_ma'])}); {lv('m')}.")
    else:
        L.append("Tháng: chưa đủ dữ liệu.")
    if "w_up" in m:
        L.append(f"Tuần: {word(m['w_up'])} (so với MA30 tuần {fmt(m['w_ma'])}); {lv('w')}.")
    if "d_up" in m:
        L.append("Ngày: LÊN (giá trên MA50, MA50 trên MA200)." if m["d_up"] else "Ngày: chưa lên (cần giá trên MA50 và MA50 trên MA200).")
    sz = m.get("supply")
    if sz:
        if sz["pct"] < 10:
            L.append(f"Vùng cản khung tuần phía trên (giá tới +20%): TRỐNG, không có vùng tích luỹ cũ trên đầu (đã phá cản hoặc chưa từng tích luỹ ở đó) ({sz['pct']:.0f}% số tuần 2 năm qua).")
        else:
            L.append(f"Vùng cản khung tuần phía trên: {'DÀY' if sz['pct'] >= 25 else 'MỎNG'} ({sz['pct']:.0f}% số tuần 2 năm qua đóng cửa trong khoảng "
                     f"{fmt(sz['lo'])} – {fmt(sz['hi'])}). " + ("Chưa phá cản: vượt đỉnh lúc này hay thất bại, chờ giá đóng tuần trên vùng này." if sz["pct"] >= 25
                     else "Còn ít hàng cũ trên đầu."))
    if sz:
        sp = sz.get("s_pct", 0)
        if sp >= 25 and sz.get("s_lo"):
            L.append(f"Vùng hỗ trợ khung tuần phía dưới (giá tới -20%): DÀY ({sp:.0f}% số tuần 2 năm qua đóng cửa trong khoảng {fmt(sz['s_lo'])} – {fmt(sz['s_hi'])}): "
                     "chỉ để đọc, mua khi về hỗ trợ bật lên không có lãi trong kiểm định; thủng vùng này thì nó thành cản.")
        elif sp >= 10 and sz.get("s_lo"):
            L.append(f"Vùng hỗ trợ khung tuần phía dưới: MỎNG ({sp:.0f}% số tuần, {fmt(sz['s_lo'])} – {fmt(sz['s_hi'])}).")
        else:
            L.append(f"Vùng hỗ trợ khung tuần phía dưới (giá tới -20%): gần như TRỐNG ({sp:.0f}% số tuần): giảm thì ít lực đỡ.")
    oh, ch = m.get("oh"), m.get("chop")
    if oh is not None and oh >= 10:
        L.append(f"Cản cứng ngay trên đầu: CÓ ({oh:.0f}% số phiên 90 ngày qua đóng cửa trong khoảng giá tới +10%). Mua lúc này dễ bị hàng cũ xả, chờ vượt hẳn.")
    if ch and ch[0]:
        L.append(f"Đang trong vùng tranh chấp (30 phiên lình xình trong {ch[2]:.1f} ATR, cắt qua lại {ch[1]} lần): không mua, chờ thoát hẳn khỏi vùng.")
    if not (oh is not None and oh >= 10) and not (ch and ch[0]):
        L.append("Không có cản cứng hay vùng tranh chấp ngay trên đầu.")
    if m.get("dtl"):
        L.append(f"Đường xu hướng giảm khung tuần: giá còn DƯỚI đường (~{fmt(m['dtl'])}): không mua.")
    L.append(f"H4/H1: chỉ để canh điểm vào (xem nút H4/H1 trên chart): vào khi giá giữ trên {fmt(entry_sup)}, tránh mua lúc nến H1 vừa tăng dựng đứng. Phần này chưa kiểm định được.")
    n = sum(bool(m.get(k)) for k in ("m_up", "w_up", "d_up"))
    L.insert(0, f"Thuận {n}/3 khung lớn (tháng, tuần, ngày). Thuận khung lớn chỉ giúp nhẹ; điều quan trọng là cản phía trên (các dòng dưới).")
    return L


def market_ctx(core_dfs: list[pd.DataFrame], idx: pd.DataFrame | None = None) -> dict:
    """Thời tiết thị trường VN + 2 quy tắc đã kiểm định (thread nghiên cứu 70%, 14/12/2026):
    A1: trong 10 phiên gần nhất tỷ lệ mã trên MA20 từng < 15% (bán tháo) và chỉ số tăng > 2% trong 5 phiên -> mua mã khỏe (top 30% lợi suất 6 tháng).
    A3: biến động chỉ số 20 phiên < 0,6 lần mức 1 năm, chỉ số trên MA50 và MA200 -> mua mã cách đỉnh 52 tuần < 5%.
    Độ rộng và sức mạnh tương đối tính trên rổ lõi thanh khoản cao (xấp xỉ rổ ~300-700 mã của nghiên cứu)."""
    closes = pd.concat({i: d.set_index("time").close for i, d in enumerate(core_dfs)}, axis=1).sort_index().ffill(limit=5)
    closes = closes[closes.index >= closes.index[-1] - pd.Timedelta(days=800)]
    ma20 = closes.rolling(20).mean()
    br20 = ((closes > ma20).sum(axis=1) / closes.notna().sum(axis=1)).fillna(0)
    ma50 = closes.rolling(50).mean()
    br50 = ((closes > ma50).sum(axis=1) / closes.notna().sum(axis=1)).fillna(0)
    lows = pd.concat({i: d.set_index("time").low for i, d in enumerate(core_dfs)}, axis=1).sort_index().reindex(closes.index)
    lo20 = lows.shift(1).rolling(20).min()
    new_lo = float(((closes < lo20).sum(axis=1) / closes.notna().sum(axis=1)).fillna(0).iloc[-1])
    src = "VN-Index"
    if idx is not None and len(idx) > 260:
        ic = idx.set_index("time").close
    else:
        src = "chỉ số đều trọng số rổ lõi"
        ic = (1 + closes.pct_change().mean(axis=1).fillna(0).clip(-0.07, 0.07)).cumprod()
    r = ic.pct_change()
    volr = float(r.tail(20).std() / r.tail(250).std())
    dma50 = float(ic.iloc[-1] / ic.tail(50).mean() - 1)
    dma200 = float(ic.iloc[-1] / ic.tail(200).mean() - 1)
    r5 = float(ic.iloc[-1] / ic.iloc[-6] - 1)
    dd = float(ic.iloc[-1] / ic.tail(250).max() - 1)
    br_min10 = float(br20.tail(10).min())
    A1 = br_min10 < 0.15 and r5 > 0.02
    A3 = volr < 0.6 and dma50 > 0 and dma200 > 0
    r120 = np.sort(np.array([d.close.iloc[-1] / d.close.iloc[-121] - 1 for d in core_dfs if len(d) > 121]))
    if dma50 > 0 and dma200 > 0:
        mood, tone = "TĂNG", 1
    elif dma50 < 0 and dma200 < 0:
        mood, tone = "GIẢM", -1
    else:
        mood, tone = "ĐI NGANG / LƯỠNG LỰ", 0
    f1 = lambda x: f"{x*100:+.1f}".replace(".", ",")
    txt = (f"Thị trường đang {mood}: {src} {'trên' if dma50 > 0 else 'dưới'} đường trung bình 50 phiên ({f1(dma50)}%), "
           f"{'trên' if dma200 > 0 else 'dưới'} 200 phiên ({f1(dma200)}%), thấp hơn đỉnh 1 năm {abs(dd)*100:.0f}%. "
           f"{br20.iloc[-1]*100:.0f}% mã đang trên MA20, {br50.iloc[-1]*100:.0f}% trên MA50. 5 phiên gần nhất {f1(r5)}%.")
    if A1:
        txt += " Vừa có bán tháo rồi bật lại: lúc mua mã khỏe có xác suất tốt nhất (thắng ~60%)."
    elif A3:
        txt += " Thị trường yên và đang lên: mua mã sát đỉnh 52 tuần có lợi thế (thắng ~60%)."
    elif tone < 0:
        txt += " Thị trường xấu: mọi tín hiệu mua đều kém hơn bình thường, giảm tỷ trọng."
    return {"A1": bool(A1), "A3": bool(A3), "tone": tone, "mood": mood, "text": txt, "src": src,
            "br20": round(float(br20.iloc[-1]) * 100), "br50": round(float(br50.iloc[-1]) * 100), "br20_min10": round(br_min10 * 100), "low20": round(new_lo * 100, 1),
            "r5": round(r5 * 100, 1), "volr": round(volr, 2), "dma50": round(dma50 * 100, 1), "dma200": round(dma200 * 100, 1),
            "dd": round(dd * 100, 1), "_r120": r120}


def rs_of(df: pd.DataFrame, mk: dict) -> float | None:
    arr = mk.get("_r120")
    if arr is None or not len(arr) or len(df) <= 121:
        return None
    return float(np.searchsorted(arr, df.close.iloc[-1] / df.close.iloc[-121] - 1) / len(arr))
