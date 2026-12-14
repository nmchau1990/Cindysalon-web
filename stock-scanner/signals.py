"""Chỉ báo, mô hình nến/mô hình giá và logic ra quyết định.

Mọi mô hình được tính dạng chuỗi boolean theo từng phiên, để vừa xét phiên mới nhất
vừa đo được tỷ lệ đúng lịch sử của chính mô hình đó trên toàn bộ rổ cổ phiếu.
"""
from __future__ import annotations

import numpy as np
import pandas as pd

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


SHORT = {"hammer": "Búa", "bull_engulf": "Nhấn chìm", "morning_star": "Sao Mai", "rsi_bull_div": "PK RSI",
         "double_bottom": "2 đáy", "sell_climax": "Cao trào", "breakout55": "Vượt đỉnh", "pullback50": "Về EMA50",
         "shooting_star": "Sao băng", "bear_engulf": "Nhấn chìm", "evening_star": "Sao Hôm", "rsi_bear_div": "PK RSI",
         "double_top": "2 đỉnh", "breakdown55": "Thủng đáy"}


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

    p["sell_climax"] = prior_down & (v > 2.5 * df.vol20) & (lower >= 0.5 * (h - l)) & (c < df.ema50)

    for k, s in p.items():
        df["p_" + k] = s.fillna(False).astype(bool)
    df["fwd"] = c.shift(-FWD) / c - 1
    up = (c > df.ema50) & (df.ema50 > df.ema200) & (df.ema200 > df.ema200.shift(20))
    dn = (c < df.ema50) & (df.ema50 < df.ema200) & (df.ema200 < df.ema200.shift(20))
    df["trend"] = np.where(up, 1, np.where(dn, -1, 0))
    return df


def pattern_stats(frames: list[pd.DataFrame]) -> dict:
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
    tr = {}
    for t, lab in ((1, "Xu hướng tăng"), (0, "Đi ngang"), (-1, "Xu hướng giảm")):
        sub = allf.fwd[allf.trend == t]
        if len(sub):
            tr[str(t)] = {"name": lab, "n": int(len(sub)), "up": float((sub > 0).mean()), "mean": float(sub.mean())}
    out["_trend"] = tr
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


def _fmt(x: float) -> str:
    return f"{x:,.2f}".rstrip("0").rstrip(".")


def decide(sym: str, df: pd.DataFrame, stats: dict, divs: list[dict], today) -> dict:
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
    val20 = float((df.close * df.volume).tail(20).mean()) * 1000 / 1e9  # tỷ đồng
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
    if val20 < 5:
        reasons.append({"t": "warn", "txt": f"Thanh khoản thấp (~{val20:.1f} tỷ/phiên): dễ bị kéo xả, khó thoát hàng."})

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
        else:
            action = "BÁN / TRÁNH MUA"
            why = ("Tín hiệu giảm (đã kiểm định)" + (" khi xu hướng không tăng" if trend_ok else "") + ": thoát hàng, không bắt đáy. (Cổ phiếu VN gần như không bán khống được, bán ở đây là thoát hàng.)")
    elif vbull:
        if trend_eff == -1:
            action = "MUA THĂM DÒ" if c > float(last.ema20) else "THEO DÕI"
            why = ("Tín hiệu tăng đã kiểm định nhưng ngược xu hướng lớn: chỉ vào tỷ trọng nhỏ." if action == "MUA THĂM DÒ"
                   else "Tín hiệu tăng đã kiểm định nhưng giá còn dưới EMA20 trong xu hướng giảm. Chờ xác nhận.")
        else:
            action = "MUA" if ext < 2.5 else "MUA KHI ĐIỀU CHỈNH"
            why = "Tín hiệu tăng đã kiểm định, không ngược xu hướng." + (" Giá đã cách EMA20 hơn 2,5 ATR, chờ lùi về gần EMA20 để giảm rủi ro." if ext >= 2.5 else "")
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
    if val20 < 1 and action not in ("ĐỨNG NGOÀI", "TRÁNH MUA", "BÁN / TRÁNH MUA"):
        action = "ĐỨNG NGOÀI"
        why = f"Thanh khoản chỉ ~{val20:.2f} tỷ/phiên: tín hiệu kỹ thuật ở mã này không đáng tin (dễ bị làm giá, khó thoát hàng), app không khuyên mua."
    if len(df) < 220:
        reasons.append({"t": "warn", "txt": f"Mã mới có {len(df)} phiên dữ liệu: EMA200 và các mô hình dài hạn chưa đủ tin cậy."})
    reasons.insert(0, {"t": "act", "txt": why})

    swing_lo = float(df.low.tail(10).min())
    stop = max(min(swing_lo - 0.2 * atr, c - 1.5 * atr), c - 3 * atr)
    levels = {"entry": round(c, 2), "stop": round(stop, 2), "target": round(c + 2 * (c - stop), 2),
              "risk_pct": round((c - stop) / c * 100, 1)}

    upcoming = []
    for d in divs:
        try:
            dd = pd.Timestamp(d["exdate"]).date()
        except Exception:
            continue
        if 0 <= (dd - today).days <= 45:
            upcoming.append({**d, "days": (dd - today).days})
    if upcoming:
        u = upcoming[0]
        reasons.append({"t": "div", "txt": f"Sắp GDKHQ cổ tức {u['kind'].lower()} ngày {pd.Timestamp(u['exdate']).strftime('%d/%m/%Y')} "
                        f"(còn {u['days']} ngày){', ' + u['value'] if u.get('value') else ''}. Lưu ý: giá được điều chỉnh giảm tương ứng "
                        f"vào ngày GDKHQ, mua chỉ để ăn cổ tức không tự tạo ra lợi nhuận (còn mất thuế 5%)."})

    cats = []
    if action.startswith("MUA") or action == "THEO DÕI MUA":
        cats.append("tiem_nang")
    if rev5:
        cats.append("dao_chieu")
    if upcoming:
        cats.append("co_tuc")

    edge = sum(PATTERNS[k][1] * (stats.get(k, {}).get("edge", 0) or 0) for k in fresh if stats.get(k, {}).get("valid") or stats.get(k, {}).get("candidate")) * 100
    score = round(edge + trend_eff * 2 + ret63 * 10 + (1 if vr >= 1.5 else 0), 2)
    return {"symbol": sym, "price": round(c, 2), "chg": round((c / float(df.close.iloc[-2]) - 1) * 100, 2),
            "date": last.time.strftime("%Y-%m-%d"), "trend": trend, "rsi": round(r, 1), "volRatio": round(vr, 2),
            "value20": round(val20, 1), "ret63": round(ret63 * 100, 1), "action": action, "score": score,
            "patterns": [{"k": k, "name": PATTERNS[k][0], "dir": PATTERNS[k][1], "valid": bool(stats.get(k, {}).get("valid")), "cand": bool(stats.get(k, {}).get("candidate"))} for k in fresh],
            "reversal5": rev5, "reasons": reasons, "levels": levels, "dividends": upcoming, "cats": cats}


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
    r = lambda s: [round(float(x), 2) for x in s]
    return {"t": ts, "o": r(t.open), "h": r(t.high), "l": r(t.low), "c": r(t.close), "v": [int(x) for x in t.volume],
            "ema20": r(t.ema20), "ema50": r(t.ema50), "ema200": r(t.ema200), "markers": markers}
