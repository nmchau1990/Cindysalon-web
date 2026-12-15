"""Hai quy tắc phụ vàng H4 sếp yêu cầu đưa lên (15/12/2026), từ nghiên cứu /mnt/project-files/xau-bot-telegram/ (fib.py, fibs.py, BAO_CAO.md mục 6-8).
CẢNH BÁO: chỉ có lãi trong 2020/2025-2026; kiểm trên vàng 2004-2019 đều ÂM. Đây là tín hiệu theo dõi, rủi ro cao.
Nến H4/D1 giờ UTC từ PAXGUSDT 1h (giữ cả cuối tuần như nghiên cứu). ATR14 = trung bình cộng true range.
  MUA Fib 38,2: D1 (hôm trước) đóng trên EMA50 và EMA50 cao hơn 10 ngày trước. Nến H4 lập đỉnh 20 nến -> sóng tăng = đáy thấp nhất 40 nến
    trước đỉnh tới đỉnh (cần >= 3 ATR). Đặt lệnh chờ MUA ở mức hồi 38,2% sóng. Hủy nếu giá vượt đỉnh, thủng đáy sóng, hoặc sau 40 nến.
  BÁN dưới EMA20: đối xứng, D1 dưới EMA50 dốc xuống, nến H4 lập đáy 20 nến -> sóng giảm. Giá hồi lên đóng trên EMA20 H4 (đã hồi >= 23,6%)
    rồi nến H4 đóng lại dưới EMA20 -> BÁN ở giá mở nến kế. Hủy nếu giá thủng đáy, vượt đỉnh sóng, hoặc sau 40 nến.
  Cả hai: cắt lỗ 1,5 ATR (ATR của nến trước nến vào), chốt lời 1R, giữ tối đa 60 nến H4 (10 ngày) rồi đóng theo giá.
  Mỗi sóng tối đa 1 lệnh mỗi quy tắc; các lệnh của các sóng khác nhau có thể chồng nhau (giống nghiên cứu)."""
import numpy as np
import pandas as pd

FIB, SLK, HOLD, WIN, COST, SWAP = 0.382, 1.5, 60, 40, 0.0001, 0.0001
AGG = {"open": "first", "high": "max", "low": "min", "close": "last"}


def frames(h1: pd.DataFrame, now_utc: pd.Timestamp):
    d = h1.copy()
    d.index = d.index.tz_localize(None) if d.index.tz is not None else d.index
    h4 = d.resample("4h").agg(AGG).dropna()
    h4 = h4[h4.index + pd.Timedelta(hours=4) <= now_utc]
    d1 = d.close.resample("1D").last().dropna()
    d1 = d1[d1.index + pd.Timedelta(days=1) <= now_utc]
    return h4, d1


def run(h4: pd.DataFrame, d1: pd.Series, side: int):
    """side=1: MUA Fib 38,2 (lệnh chờ). side=-1: BÁN khi đóng lại dưới EMA20. Tính trong không gian đã lật dấu cho chiều bán."""
    o, h, l, c = (h4[x].values.astype(float) for x in ("open", "high", "low", "close"))
    T, n = h4.index, len(h4)
    pc = np.r_[c[0], c[:-1]]
    atr = pd.Series(np.maximum(h - l, np.maximum(abs(h - pc), abs(l - pc)))).rolling(14).mean().values
    e20 = pd.Series(c).ewm(span=20).mean().values
    de = d1.ewm(span=50).mean()
    tr = ((d1 > de) & (de > de.shift(10))) if side == 1 else ((d1 < de) & (de < de.shift(10)))
    tr = tr.copy(); tr.index = tr.index + pd.Timedelta(days=1)   # dùng D1 của hôm trước
    trend = tr.reindex(T.normalize()).fillna(False).values.astype(bool)
    if side == -1:
        o, h, l, c, e20 = -o, -l, -h, -c, -e20
    trades, events, pending = [], [], None

    def follow(k, e, sl, tp, lim):
        """Đi theo lệnh từ nến k. Trả về (j, giá ra, lý do) hoặc None nếu còn mở."""
        for j in range(k, min(k + HOLD, n)):
            if l[j] <= sl: return j, sl, "SL"
            if h[j] >= tp and not (lim and j == k): return j, tp, "TP"
        if k + HOLD <= n: return k + HOLD - 1, c[k + HOLD - 1], "hết 10 ngày"
        return None

    i, opened = 300, []
    while i < n:
        if not (h[i] >= h[i - 20:i].max() and trend[i]): i += 1; continue
        H, hi = h[i], i
        j = i + 1
        while j < n and h[j] >= H: H, hi, j = h[j], j, j + 1
        L = l[max(0, hi - 40):hi + 1].min(); leg = H - L
        if leg < 3 * atr[hi]: i = hi + 1; continue
        lv = H - FIB * leg
        trig, was_below, done = None, False, False
        for k in range(hi + 1, min(hi + 1 + WIN, n)):
            if h[k] > H: done = True; break
            if side == 1 and l[k] <= lv: trig = (k, min(o[k], lv), True); break
            if side == -1:
                if c[k] < e20[k]: was_below = True
                if was_below and c[k] > e20[k] and (H - l[k]) / leg >= 0.236:
                    trig = (k + 1, o[k + 1], False) if k + 1 < n else ("next", c[k], False); break
            if l[k] < L: done = True; break
        else:
            done = hi + WIN < n   # hết cửa sổ 40 nến
        if trig is None and not done:   # sóng còn hiệu lực ở nến cuối
            sg = 1 if side == 1 else -1
            pending = dict(kind="limit" if side == 1 else "watch", peak=float(sg * H), base=float(sg * L), level=float(sg * lv) if side == 1 else None,
                           sl_d=float(SLK * atr[n - 1]), e20=float(sg * e20[n - 1]), until=str(T[hi] + pd.Timedelta(hours=4 * (WIN + 1))),
                           peak_t=str(T[hi]))
        if trig and trig[0] == "next":   # tín hiệu bán ở nến vừa đóng, vào ở giá mở nến kế
            events.append(dict(i=n - 1, kind="signal", side=side, est=float(-c[n - 1] if side == -1 else c[n - 1]), sl_d=float(SLK * atr[n - 1])))
            pending = dict(kind="enter_now", est=float(-trig[1]), sl_d=float(SLK * atr[n - 1]))
        elif trig:
            k, e, lim = trig
            a = atr[k - 1]; sl = e - SLK * a; tp = e + (e - sl)
            sg = 1 if side == 1 else -1
            if side == -1: events.append(dict(i=k - 1, kind="signal", side=side, est=float(-c[k - 1]), sl_d=float(SLK * a)))
            else: events.append(dict(i=k, kind="fill", side=side, price=float(e), sl=float(sg * sl), tp=float(sg * tp)))
            res = follow(k, e, sl, tp, lim)
            if res:
                jx, x, why = res
                R = (x - e) / (e - sl) - (COST * abs(e) + SWAP * abs(e) * (jx - k + 1) / 6) / (e - sl)
                trades.append(dict(side=side, t_in=T[k], entry=sg * e, sl=sg * sl, tp=sg * tp, t_out=T[jx] + pd.Timedelta(hours=4), exit=sg * x, why=why, R=R))
                events.append(dict(i=jx, kind=why, side=side, price=float(sg * x), entry=float(sg * e)))
            else:
                opened.append(dict(side=side, t_in=str(T[k]), entry=float(sg * e), sl=float(sg * sl), tp=float(sg * tp),
                                   due=str(T[k] + pd.Timedelta(hours=4 * HOLD)), R=float((c[n - 1] - e) / (e - sl))))
        i = hi + 1
    return trades, events, opened, pending
