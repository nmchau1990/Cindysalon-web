"""Nhận diện mô hình giá dựa trên đỉnh/đáy (pivot): vai đầu vai (thuận/ngược), tam giác,
nêm, chữ nhật (kênh ngang), cấu trúc xu hướng (đỉnh-đáy cao dần / thấp dần).

Quy tắc chống nhìn trước tương lai: một pivot ở phiên i chỉ được biết từ phiên i + W
(cần W nến hai bên để xác nhận). Tín hiệu chỉ phát ở phiên giá ĐÓNG CỬA phá đường viền cổ /
trendline, dùng các pivot đã xác nhận trước phiên đó.
"""
from __future__ import annotations

import numpy as np
import pandas as pd

W = 4            # số nến mỗi bên để xác nhận đỉnh/đáy
MAX_AGE = 25     # pivot cuối của mô hình phải nằm trong ~25 phiên trước điểm phá vỡ
MAX_SPAN = 160   # mô hình không dài quá ~8 tháng

GEO = {
    "ihs": ("Vai đầu vai ngược (Inverse H&S)", 1, "dao_chieu",
            "Ba đáy, đáy giữa sâu nhất, hai vai gần ngang nhau; giá đóng cửa vượt đường viền cổ nối hai đỉnh giữa: mô hình đảo chiều tăng. "
            "Mục tiêu đo bằng chiều cao từ đầu tới viền cổ."),
    "hs": ("Vai đầu vai (H&S)", -1, "dao_chieu",
           "Ba đỉnh, đỉnh giữa cao nhất, hai vai gần ngang nhau; giá đóng cửa thủng đường viền cổ: mô hình đảo chiều giảm."),
    "tri_up": ("Phá tam giác lên", 1, "tiem_nang",
               "Đỉnh thấp dần/ngang, đáy cao dần (biên độ co hẹp), giá đóng cửa vượt cạnh trên tam giác."),
    "tri_dn": ("Thủng tam giác xuống", -1, "tiem_nang",
               "Tam giác co hẹp, giá đóng cửa thủng cạnh dưới."),
    "wedge_fall": ("Nêm giảm phá lên (Falling Wedge)", 1, "dao_chieu",
                   "Đỉnh và đáy cùng thấp dần nhưng hội tụ (đà giảm yếu dần), giá đóng cửa vượt cạnh trên của nêm."),
    "wedge_rise": ("Nêm tăng thủng xuống (Rising Wedge)", -1, "dao_chieu",
                   "Đỉnh và đáy cùng cao dần nhưng hội tụ (đà tăng yếu dần), giá đóng cửa thủng cạnh dưới của nêm."),
    "rect_up": ("Phá chữ nhật / kênh ngang lên", 1, "tiem_nang",
                "Giá đi ngang trong biên độ (ít nhất 2 đỉnh và 2 đáy gần ngang nhau) rồi đóng cửa vượt biên trên."),
    "rect_dn": ("Thủng chữ nhật / kênh ngang", -1, "tiem_nang",
                "Giá đi ngang trong biên độ rồi đóng cửa thủng biên dưới."),
    # --- thêm 14/12/2026 theo thư viện mô hình của TradingView (sếp gửi) ---
    "flag_bull": ("Cờ tăng (Bull Flag)", 1, "tiem_nang",
                  "Một nhịp tăng mạnh (cán cờ) rồi giá đi ngang/hơi giảm trong biên hẹp vài phiên, sau đó đóng cửa vượt biên trên: tiếp diễn xu hướng tăng."),
    "flag_bear": ("Cờ giảm (Bear Flag)", -1, "tiem_nang",
                  "Một nhịp giảm mạnh rồi giá hồi nhẹ trong biên hẹp, sau đó đóng cửa thủng biên dưới: tiếp diễn xu hướng giảm."),
    "pennant_bull": ("Cờ đuôi nheo tăng (Bull Pennant)", 1, "tiem_nang",
                     "Như cờ tăng nhưng phần tích lũy co hẹp dần (tam giác nhỏ) trước khi giá vượt lên."),
    "pennant_bear": ("Cờ đuôi nheo giảm (Bear Pennant)", -1, "tiem_nang",
                     "Như cờ giảm nhưng phần tích lũy co hẹp dần trước khi giá thủng xuống."),
    "cup_handle": ("Cốc và tay cầm (Cup & Handle)", 1, "tiem_nang",
                   "Giá giảm 12-40% rồi hồi lại gần đỉnh cũ tạo hình cốc, điều chỉnh nhẹ (tay cầm), rồi đóng cửa vượt miệng cốc."),
    "cup_handle_inv": ("Cốc và tay cầm ngược", -1, "tiem_nang",
                       "Ngược của cốc tay cầm: giá tăng rồi giảm về gần đáy cũ, hồi nhẹ, rồi thủng đáy."),
    "triple_bottom": ("Ba đáy (Triple Bottom)", 1, "dao_chieu",
                      "Ba đáy gần ngang nhau, giá đóng cửa vượt đỉnh cao nhất giữa các đáy."),
    "triple_top": ("Ba đỉnh (Triple Top)", -1, "dao_chieu",
                   "Ba đỉnh gần ngang nhau, giá đóng cửa thủng đáy thấp nhất giữa các đỉnh."),
    "gap_up": ("Khoảng trống tăng (Gap up)", 1, "tiem_nang",
               "Giá mở cửa cao hơn hẳn đỉnh phiên trước (khoảng trống) với khối lượng lớn và giữ được trên đỉnh đó khi đóng cửa."),
    "gap_dn": ("Khoảng trống giảm (Gap down)", -1, "tiem_nang",
               "Giá mở cửa thấp hơn hẳn đáy phiên trước với khối lượng lớn và đóng cửa vẫn dưới đáy đó."),
}
GEO_SHORT = {"flag_bull": "Cờ↑", "flag_bear": "Cờ↓", "pennant_bull": "Đuôi nheo↑", "pennant_bear": "Đuôi nheo↓", "cup_handle": "Cốc",
             "cup_handle_inv": "Cốc ngược", "triple_bottom": "3 đáy", "triple_top": "3 đỉnh", "gap_up": "Gap↑", "gap_dn": "Gap↓",
             "ihs": "VĐV ngược", "hs": "VĐV", "tri_up": "Tam giác↑", "tri_dn": "Tam giác↓",
             "wedge_fall": "Nêm giảm↑", "wedge_rise": "Nêm tăng↓", "rect_up": "Chữ nhật↑", "rect_dn": "Chữ nhật↓"}


def pivots(h: np.ndarray, l: np.ndarray, w: int = W):
    """Trả về list (idx, giá, +1 đỉnh / -1 đáy), xen kẽ đỉnh-đáy."""
    n = len(h)
    raw = []
    for i in range(w, n - w):
        if h[i] == h[i - w:i + w + 1].max() and h[i] > h[i - w:i].max():
            raw.append((i, h[i], 1))
        if l[i] == l[i - w:i + w + 1].min() and l[i] < l[i - w:i].min():
            raw.append((i, l[i], -1))
    raw.sort()
    out = []
    for p in raw:  # gộp các pivot cùng loại liên tiếp, giữ cái cực trị hơn
        if out and out[-1][2] == p[2]:
            if (p[2] == 1 and p[1] >= out[-1][1]) or (p[2] == -1 and p[1] <= out[-1][1]):
                out[-1] = p
        else:
            out.append(p)
    return out


def _line(a, b):
    (i1, p1), (i2, p2) = a, b
    s = (p2 - p1) / (i2 - i1) if i2 != i1 else 0.0
    return lambda i: p1 + s * (i - i1), s


def detect(df: pd.DataFrame):
    """flags: dict key -> np.bool array (phiên phá vỡ); shapes: list các mô hình đã kích hoạt (để vẽ)."""
    h, l, c = df.high.to_numpy(float), df.low.to_numpy(float), df.close.to_numpy(float)
    atr = df.atr.to_numpy(float)
    n = len(df)
    flags = {k: np.zeros(n, dtype=bool) for k in GEO}
    shapes = []
    P = pivots(h, l)
    known = 0          # số pivot đã xác nhận tại phiên t
    fired = set()      # (key, idx pivot cuối) đã phát tín hiệu, tránh lặp
    for t in range(30, n):
        while known < len(P) and P[known][0] + W <= t - 1:
            known += 1
        if known < 4 or not np.isfinite(atr[t]) or atr[t] <= 0:
            continue
        piv = P[:known]
        last_i = piv[-1][0]
        if t - last_i > MAX_AGE:
            continue
        hi = [p for p in piv[-6:] if p[2] == 1]
        lo = [p for p in piv[-6:] if p[2] == -1]

        def fire(key, lines, stop, target, anchor):
            if (key, anchor) in fired:
                return
            fired.add((key, anchor))
            flags[key][t] = True
            shapes.append({"k": key, "t": t, "lines": lines, "stop": float(stop), "target": float(target)})

        # --- vai đầu vai ngược / thuận: 5 pivot cuối L H L H L (hoặc H L H L H)
        if known >= 5:
            a, b, cc, d, e = piv[-5:]
            if a[2] == -1 and e[2] == -1 and e[0] - a[0] <= MAX_SPAN:
                ls, h1, hd, h2, rs = a, b, cc, d, e
                tol = 0.6 * max(ls[1], rs[1]) * 0.0 + 1.5 * atr[t]
                if hd[1] < ls[1] and hd[1] < rs[1] and abs(ls[1] - rs[1]) <= tol and min(ls[1], rs[1]) - hd[1] >= 0.8 * atr[t] \
                        and max(ls[1], rs[1]) < min(h1[1], h2[1]) and abs(h1[1] - h2[1]) <= 0.5 * (min(h1[1], h2[1]) - hd[1]):
                    neck, _ = _line((h1[0], h1[1]), (h2[0], h2[1]))
                    if c[t] > neck(t) and c[t - 1] <= neck(t - 1):
                        height = neck(hd[0]) - hd[1]
                        fire("ihs", [[(ls[0], ls[1]), (h1[0], h1[1]), (hd[0], hd[1]), (h2[0], h2[1]), (rs[0], rs[1]), (t, c[t])],
                                     [(h1[0], neck(h1[0])), (t, neck(t))]], rs[1], neck(t) + height, rs[0])
            if a[2] == 1 and e[2] == 1 and e[0] - a[0] <= MAX_SPAN:
                ls, l1, hd, l2, rs = a, b, cc, d, e
                tol = 1.5 * atr[t]
                if hd[1] > ls[1] and hd[1] > rs[1] and abs(ls[1] - rs[1]) <= tol and hd[1] - max(ls[1], rs[1]) >= 0.8 * atr[t] \
                        and min(ls[1], rs[1]) > max(l1[1], l2[1]) and abs(l1[1] - l2[1]) <= 0.5 * (hd[1] - max(l1[1], l2[1])):
                    neck, _ = _line((l1[0], l1[1]), (l2[0], l2[1]))
                    if c[t] < neck(t) and c[t - 1] >= neck(t - 1):
                        height = hd[1] - neck(hd[0])
                        fire("hs", [[(ls[0], ls[1]), (l1[0], l1[1]), (hd[0], hd[1]), (l2[0], l2[1]), (rs[0], rs[1]), (t, c[t])],
                                    [(l1[0], neck(l1[0])), (t, neck(t))]], rs[1], neck(t) - height, rs[0])

        # --- ba đỉnh / ba đáy: 3 đỉnh (đáy) gần nhất gần ngang nhau (trong 1 ATR), phá đáy (đỉnh) giữa chúng
        if len(hi) >= 3 and hi[-1][0] - hi[-3][0] <= MAX_SPAN:
            t3 = hi[-3:]
            if max(p[1] for p in t3) - min(p[1] for p in t3) <= 1.0 * atr[t]:
                mids = [p for p in piv if t3[0][0] < p[0] < t3[-1][0] and p[2] == -1]
                if mids:
                    floor = min(p[1] for p in mids)
                    if max(p[1] for p in t3) - floor >= 2 * atr[t] and c[t] < floor and c[t - 1] >= floor:
                        fire("triple_top", [[(p[0], p[1]) for p in t3], [(t3[0][0], floor), (t, floor)]], max(p[1] for p in t3),
                             floor - (max(p[1] for p in t3) - floor), t3[-1][0])
        if len(lo) >= 3 and lo[-1][0] - lo[-3][0] <= MAX_SPAN:
            b3 = lo[-3:]
            if max(p[1] for p in b3) - min(p[1] for p in b3) <= 1.0 * atr[t]:
                mids = [p for p in piv if b3[0][0] < p[0] < b3[-1][0] and p[2] == 1]
                if mids:
                    ceil_ = max(p[1] for p in mids)
                    if ceil_ - min(p[1] for p in b3) >= 2 * atr[t] and c[t] > ceil_ and c[t - 1] <= ceil_:
                        fire("triple_bottom", [[(p[0], p[1]) for p in b3], [(b3[0][0], ceil_), (t, ceil_)]], min(p[1] for p in b3),
                             ceil_ + (ceil_ - min(p[1] for p in b3)), b3[-1][0])

        # --- tam giác / nêm / chữ nhật: 2 đỉnh + 2 đáy gần nhất
        if len(hi) >= 2 and len(lo) >= 2:
            H1, H2 = hi[-2], hi[-1]
            L1, L2 = lo[-2], lo[-1]
            start = min(H1[0], L1[0])
            if t - start > MAX_SPAN or t - start < 15:
                continue
            up, su = _line((H1[0], H1[1]), (H2[0], H2[1]))
            dn, sd = _line((L1[0], L1[1]), (L2[0], L2[1]))
            width0 = up(start) - dn(start)
            width1 = up(t) - dn(t)
            if width0 <= 0 or width1 <= 0:
                continue
            flat = 0.25 * atr[t] / 10      # độ dốc coi như ngang (giá / phiên)
            anchor = max(H2[0], L2[0])
            lines = [[(H1[0], H1[1]), (t, up(t))], [(L1[0], L1[1]), (t, dn(t))]]
            height = width0
            brk_up = c[t] > up(t) and c[t - 1] <= up(t - 1)
            brk_dn = c[t] < dn(t) and c[t - 1] >= dn(t - 1)
            converging = width1 < 0.8 * width0
            if abs(H1[1] - H2[1]) <= 0.7 * atr[t] and abs(L1[1] - L2[1]) <= 0.7 * atr[t] and width0 >= 2 * atr[t]:
                if brk_up:
                    fire("rect_up", lines, dn(t), up(t) + height, anchor)
                elif brk_dn:
                    fire("rect_dn", lines, up(t), dn(t) - height, anchor)
            elif converging and su <= flat and sd >= -flat and not (su < -flat and sd < -flat) and not (su > flat and sd > flat):          # tam giác (đỉnh thấp dần/ngang, đáy cao dần/ngang)
                if brk_up:
                    fire("tri_up", lines, L2[1], up(t) + height, anchor)
                elif brk_dn:
                    fire("tri_dn", lines, H2[1], dn(t) - height, anchor)
            elif converging and su < -flat and sd < -flat and brk_up:  # nêm giảm
                fire("wedge_fall", lines, L2[1], H1[1], anchor)
            elif converging and su > flat and sd > flat and brk_dn:    # nêm tăng
                fire("wedge_rise", lines, H2[1], L1[1], anchor)
    for k, arr in extra(df).items():
        flags[k] = arr
    return flags, shapes


def _first(x: pd.Series) -> pd.Series:
    x = x.fillna(False).astype(bool)
    return x & ~x.shift(1, fill_value=False)


def extra(df: pd.DataFrame) -> dict:
    """Cờ, cờ đuôi nheo, cốc tay cầm, khoảng trống: chỉ dùng dữ liệu tới phiên hiện tại (không nhìn trước)."""
    o, h, l, c, a = df.open, df.high, df.low, df.close, df.atr
    v = df.volume if "volume" in df else pd.Series(1.0, index=df.index)
    vol20 = v.rolling(20).mean().shift(1)
    out = {}
    m = 8                                    # số phiên tích lũy (lá cờ)
    chi, clo = h.rolling(m).max().shift(1), l.rolling(m).min().shift(1)
    rng = chi - clo
    first_half = (h.shift(1 + m // 2).rolling(m // 2).max() - l.shift(1 + m // 2).rolling(m // 2).min())
    second_half = (h.shift(1).rolling(m // 2).max() - l.shift(1).rolling(m // 2).min())
    conv = second_half < 0.6 * first_half
    c0, a0 = c.shift(m + 1), a.shift(m + 1)   # cuối cán cờ
    pole_up = c0 - l.shift(m + 1).rolling(12).min()
    pole_dn = h.shift(m + 1).rolling(12).max() - c0
    bull = (pole_up >= 4 * a0) & (rng <= 0.5 * pole_up) & (clo >= c0 - 0.6 * pole_up) & (c > chi)
    bear = (pole_dn >= 4 * a0) & (rng <= 0.5 * pole_dn) & (chi <= c0 + 0.6 * pole_dn) & (c < clo)
    out["flag_bull"] = _first(bull & ~conv)
    out["pennant_bull"] = _first(bull & conv)
    out["flag_bear"] = _first(bear & ~conv)
    out["pennant_bear"] = _first(bear & conv)
    # cốc tay cầm: miệng trái (40-130 phiên trước), đáy cốc, miệng phải trong 15 phiên gần, tay cầm 10 phiên
    left = h.shift(40).rolling(90).max()
    bot = l.shift(10).rolling(40).min()
    right = h.shift(1).rolling(15).max()
    hlow = l.rolling(10).min()
    depth = (left - bot) / left
    rim = pd.concat([left, right], axis=1).max(axis=1)
    cup = (depth.between(0.12, 0.40)) & ((right - left).abs() <= 0.05 * left) & \
          ((right - hlow) <= 0.4 * (left - bot)) & ((right - hlow) >= 0.1 * (left - bot)) & (c > rim) & (c.shift(1) <= rim.shift(1))
    out["cup_handle"] = _first(cup)
    leftl = l.shift(40).rolling(90).min()
    top = h.shift(10).rolling(40).max()
    rightl = l.shift(1).rolling(15).min()
    hhigh = h.rolling(10).max()
    hgt = (top - leftl) / leftl
    rim2 = pd.concat([leftl, rightl], axis=1).min(axis=1)
    icup = (hgt.between(0.12, 0.40)) & ((rightl - leftl).abs() <= 0.05 * leftl) & \
           ((hhigh - rightl) <= 0.4 * (top - leftl)) & ((hhigh - rightl) >= 0.1 * (top - leftl)) & (c < rim2) & (c.shift(1) >= rim2.shift(1))
    out["cup_handle_inv"] = _first(icup)
    ph, pl = h.shift(1), l.shift(1)
    out["gap_up"] = ((o > ph + 0.3 * a) & (c > ph) & (v > 1.5 * vol20)).fillna(False).to_numpy()
    out["gap_dn"] = ((o < pl - 0.3 * a) & (c < pl) & (v > 1.5 * vol20)).fillna(False).to_numpy()
    for k in list(out):
        out[k] = np.asarray(out[k], dtype=bool)
    return out


def structure(df: pd.DataFrame) -> tuple[int, str]:
    """Cấu trúc đỉnh-đáy theo các pivot đã xác nhận: +1 đỉnh-đáy cao dần, -1 thấp dần, 0 đi ngang."""
    P = pivots(df.high.to_numpy(float), df.low.to_numpy(float))
    P = [p for p in P if p[0] + W <= len(df) - 1]
    hi = [p[1] for p in P if p[2] == 1][-2:]
    lo = [p[1] for p in P if p[2] == -1][-2:]
    if len(hi) < 2 or len(lo) < 2:
        return 0, "chưa đủ đỉnh/đáy để xác định cấu trúc"
    if hi[1] > hi[0] and lo[1] > lo[0]:
        return 1, "đỉnh sau cao hơn đỉnh trước, đáy sau cao hơn đáy trước (uptrend)"
    if hi[1] < hi[0] and lo[1] < lo[0]:
        return -1, "đỉnh sau thấp hơn đỉnh trước, đáy sau thấp hơn đáy trước (downtrend)"
    return 0, "đỉnh/đáy không cùng chiều (sideway / tích lũy)"


# ---------------------------------------------------------------------------
# Mô hình ĐANG HÌNH THÀNH (chưa phá vỡ): dự kiến phần còn lại + mức kích hoạt
# ---------------------------------------------------------------------------
FORM_NAME = {
    "ihs": "Vai đầu vai ngược đang hình thành (đang làm vai phải)",
    "hs": "Vai đầu vai đang hình thành (đang làm vai phải)",
    "db": "Hai đáy đang hình thành",
    "dt": "Hai đỉnh đang hình thành",
    "tri": "Tam giác đang co hẹp",
    "wedge_fall": "Nêm giảm đang hình thành",
    "wedge_rise": "Nêm tăng đang hình thành",
    "rect": "Đi ngang trong biên độ (chữ nhật)",
}
# mô hình đang hình thành -> các tín hiệu phá vỡ coi là "hoàn thành" (đúng hướng kỳ vọng / ngược hướng)
FORM_DONE = {"ihs": (["ihs"], []), "hs": (["hs"], []), "db": (["double_bottom"], []), "dt": (["double_top"], []),
             "tri": (["tri_up"], ["tri_dn"]), "wedge_fall": (["wedge_fall"], []), "wedge_rise": (["wedge_rise"], []),
             "rect": (["rect_up"], ["rect_dn"])}
FORM_DIR = {"ihs": 1, "hs": -1, "db": 1, "dt": -1, "tri": 0, "wedge_fall": 1, "wedge_rise": -1, "rect": 0}


def _forming_at(piv, t, h, l, c, atr):
    out = []
    if len(piv) < 3 or not np.isfinite(atr) or atr <= 0:
        return out
    a = atr
    c = float(c[t])
    # vai đầu vai ngược: L(vai trái) H L(đầu) H, giá đang hồi xuống làm vai phải, chưa vượt viền cổ
    if len(piv) >= 4:
        ls, h1, hd, h2 = piv[-4:]
        if ls[2] == -1 and hd[2] == -1 and hd[1] < ls[1] - 0.8 * a and h2[0] - ls[0] <= MAX_SPAN and t - h2[0] <= MAX_AGE \
                and ls[1] < min(h1[1], h2[1]) and abs(h1[1] - h2[1]) <= 0.5 * (min(h1[1], h2[1]) - hd[1]):
            neck, _ = _line((h1[0], h1[1]), (h2[0], h2[1]))
            if hd[1] < c < neck(t) and l[h2[0]:t + 1].min() > hd[1]:
                rs_i = t + max(3, (h2[0] - h1[0]) // 2)
                out.append({"k": "ihs", "dir": 1, "trigger": neck(t), "stop": min(ls[1], l[h2[0]:t + 1].min()) - 0.2 * a,
                            "target": neck(t) + (neck(hd[0]) - hd[1]), "anchor": h2[0],
                            "lines": [[(ls[0], ls[1]), (h1[0], h1[1]), (hd[0], hd[1]), (h2[0], h2[1]), (t, c)],
                                      [(h1[0], neck(h1[0])), (t, neck(t))]],
                            "proj": [[(t, c), (rs_i, ls[1]), (rs_i + 5, neck(rs_i + 5))], [(t, neck(t)), (rs_i + 5, neck(rs_i + 5))]]})
        if ls[2] == 1 and hd[2] == 1 and hd[1] > ls[1] + 0.8 * a and h2[0] - ls[0] <= MAX_SPAN and t - h2[0] <= MAX_AGE \
                and ls[1] > max(h1[1], h2[1]) and abs(h1[1] - h2[1]) <= 0.5 * (hd[1] - max(h1[1], h2[1])):
            neck, _ = _line((h1[0], h1[1]), (h2[0], h2[1]))
            if neck(t) < c < hd[1] and h[h2[0]:t + 1].max() < hd[1]:
                rs_i = t + max(3, (h2[0] - h1[0]) // 2)
                out.append({"k": "hs", "dir": -1, "trigger": neck(t), "stop": max(ls[1], h[h2[0]:t + 1].max()) + 0.2 * a,
                            "target": neck(t) - (hd[1] - neck(hd[0])), "anchor": h2[0],
                            "lines": [[(ls[0], ls[1]), (h1[0], h1[1]), (hd[0], hd[1]), (h2[0], h2[1]), (t, c)],
                                      [(h1[0], neck(h1[0])), (t, neck(t))]],
                            "proj": [[(t, c), (rs_i, ls[1]), (rs_i + 5, neck(rs_i + 5))], [(t, neck(t)), (rs_i + 5, neck(rs_i + 5))]]})
    # hai đáy / hai đỉnh: đáy1 - đỉnh giữa, giá quay về gần đáy1
    L1, M = piv[-2], piv[-1]
    if L1[2] == -1 and M[2] == 1 and M[1] - L1[1] >= 2 * a and t - L1[0] <= 60 and abs(c - L1[1]) <= 1.0 * a and c < M[1]:
        out.append({"k": "db", "dir": 1, "trigger": M[1], "stop": L1[1] - 0.5 * a, "target": M[1] + (M[1] - L1[1]), "anchor": M[0],
                    "lines": [[(L1[0], L1[1]), (M[0], M[1]), (t, c)], [(M[0], M[1]), (t, M[1])]],
                    "proj": [[(t, c), (t + 6, M[1])]]})
    if L1[2] == 1 and M[2] == -1 and L1[1] - M[1] >= 2 * a and t - L1[0] <= 60 and abs(c - L1[1]) <= 1.0 * a and c > M[1]:
        out.append({"k": "dt", "dir": -1, "trigger": M[1], "stop": L1[1] + 0.5 * a, "target": M[1] - (L1[1] - M[1]), "anchor": M[0],
                    "lines": [[(L1[0], L1[1]), (M[0], M[1]), (t, c)], [(M[0], M[1]), (t, M[1])]],
                    "proj": [[(t, c), (t + 6, M[1])]]})
    # tam giác / nêm / chữ nhật: giá vẫn nằm trong hai đường
    hi = [p for p in piv[-6:] if p[2] == 1]
    lo = [p for p in piv[-6:] if p[2] == -1]
    if len(hi) >= 2 and len(lo) >= 2:
        H1, H2, L1_, L2 = hi[-2], hi[-1], lo[-2], lo[-1]
        start = min(H1[0], L1_[0])
        if 15 <= t - start <= MAX_SPAN and t - max(H2[0], L2[0]) <= MAX_AGE:
            up, su = _line((H1[0], H1[1]), (H2[0], H2[1]))
            dn, sd = _line((L1_[0], L1_[1]), (L2[0], L2[1]))
            w0, w1 = up(start) - dn(start), up(t) - dn(t)
            if w0 > 0 and w1 > 0 and dn(t) < c < up(t):
                flat = 0.025 * a
                key = None
                if abs(H1[1] - H2[1]) <= 0.7 * a and abs(L1_[1] - L2[1]) <= 0.7 * a and w0 >= 2 * a:
                    key = "rect"
                elif w1 < 0.8 * w0 and su < -flat and sd < -flat:
                    key = "wedge_fall"
                elif w1 < 0.8 * w0 and su > flat and sd > flat:
                    key = "wedge_rise"
                elif w1 < 0.8 * w0 and su <= flat and sd >= -flat:
                    key = "tri"
                if key:
                    apex = t + 15
                    d = FORM_DIR[key]
                    trig = up(t) if d >= 0 else dn(t)
                    out.append({"k": key, "dir": d, "trigger": trig, "trigger_dn": dn(t), "stop": dn(t) - 0.3 * a if d >= 0 else up(t) + 0.3 * a,
                                "target": (up(t) + w0) if d >= 0 else (dn(t) - w0), "anchor": max(H2[0], L2[0]),
                                "lines": [[(H1[0], H1[1]), (t, up(t))], [(L1_[0], L1_[1]), (t, dn(t))]],
                                "proj": [[(t, up(t)), (apex, up(apex))], [(t, dn(t)), (apex, dn(apex))]]})
    return out


def forming(df: pd.DataFrame):
    """Mô hình đang hình thành ở phiên cuối."""
    h, l, c = df.high.to_numpy(float), df.low.to_numpy(float), df.close.to_numpy(float)
    t = len(df) - 1
    piv = [p for p in pivots(h, l) if p[0] + W <= t]
    return _forming_at(piv, t, h, l, c, float(df.atr.iloc[-1]))


def forming_history(df: pd.DataFrame, flags: dict, horizon: int = 40):
    """Mọi lần một mô hình bắt đầu 'đang hình thành' trong quá khứ và kết cục của nó:
    hoàn thành đúng hướng (phá vỡ kích hoạt trong `horizon` phiên), phá ngược, hay tan rã."""
    h, l, c = df.high.to_numpy(float), df.low.to_numpy(float), df.close.to_numpy(float)
    atr = df.atr.to_numpy(float)
    n = len(df)
    P = pivots(h, l)
    known, seen, ev = 0, set(), []
    for t in range(30, n - horizon):
        while known < len(P) and P[known][0] + W <= t:
            known += 1
        for f in _forming_at(P[:known], t, h, l, c, atr[t]):
            key = (f["k"], f["anchor"])
            if key in seen:
                continue
            seen.add(key)
            good, bad = FORM_DONE[f["k"]]
            win = slice(t + 1, t + horizon + 1)
            g = min([np.argmax(flags[k][win]) if flags[k][win].any() else 999 for k in good] + [999])
            b = min([np.argmax(flags[k][win]) if flags[k][win].any() else 999 for k in bad] + [999])
            outcome = "done" if g < b and g < 999 else ("opposite" if b < 999 else "none")
            ev.append({"k": f["k"], "t": t, "outcome": outcome})
    return ev
