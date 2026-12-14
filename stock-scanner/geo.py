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
}
GEO_SHORT = {"ihs": "VĐV ngược", "hs": "VĐV", "tri_up": "Tam giác↑", "tri_dn": "Tam giác↓",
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
    return flags, shapes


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
