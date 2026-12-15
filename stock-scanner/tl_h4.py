"""Tín hiệu phụ "phá trendline thuận xu hướng" H4, chỉ lấy khi hệ Donchian H4 đang có lệnh CÙNG CHIỀU (kiểm định 15/12/2026,
/mnt/project-files/xau-bot-telegram/BAO_CAO.md mục 10-12, trendline-h4/tl2.py + don.py). Dùng cho BTC (ftmo.py) và vàng (xau.py).
Nến H4 giờ UTC (gồm cả cuối tuần như nghiên cứu).
- Đỉnh/đáy xoay chiều: cao/thấp nhất trong ±5 nến, chỉ dùng sau khi đủ 5 nến xác nhận.
- MUA: nối 2 đỉnh liền nhau, đỉnh sau thấp hơn, cách <= 60 nến (trendline nhịp chỉnh). Trong 40 nến sau khi đỉnh thứ 2 xác nhận,
  nến đầu tiên ĐÓNG trên đường (nến trước còn dưới) và D1 hôm trước trên EMA50 dốc lên (EMA50 > 10 ngày trước) -> tín hiệu.
  BÁN đối xứng với 2 đáy, đáy sau cao hơn, D1 dưới EMA50 dốc xuống.
- Chỉ lấy khi hệ Donchian H4 (vào 150 / thoát 50, SL 2 ATR20, lọc D1 EMA100) đang có lệnh cùng chiều ở nến tín hiệu.
- Vào giá mở nến sau. Cắt lỗ 1,5 ATR14, chốt lời 2R, tối đa 60 nến (10 ngày) rồi đóng theo giá. Các lệnh có thể chồng nhau."""
import numpy as np
import pandas as pd

K, MAXGAP, WIN, SLK, TPR, HOLD = 5, 60, 40, 1.5, 2.0, 60
AGG = {"open": "first", "high": "max", "low": "min", "close": "last"}


def donstate(f):
    o, h, l, c = (f[x].values for x in ("open", "high", "low", "close")); n = len(c)
    tr = np.maximum(h - l, np.maximum(abs(h - np.roll(c, 1)), abs(l - np.roll(c, 1)))); atr = pd.Series(tr).rolling(20).mean().values
    hh = pd.Series(h).rolling(150).max().shift(1).values; ll = pd.Series(l).rolling(150).min().shift(1).values
    xh = pd.Series(h).rolling(50).max().shift(1).values; xl = pd.Series(l).rolling(50).min().shift(1).values
    d1 = f.resample("1D").agg(AGG).dropna(); e = d1.close.ewm(span=100).mean()
    ab = (d1.close > e).shift(1).reindex(f.index.floor("1D")).ffill().fillna(False).values.astype(bool)
    st = np.zeros(n, int); pos = 0; sl = 0
    for t in range(151, n):
        if pos == 1 and (l[t] <= sl or c[t] < xl[t]): pos = 0
        elif pos == -1 and (h[t] >= sl or c[t] > xh[t]): pos = 0
        if pos == 0:
            if c[t] > hh[t] and ab[t]: pos = 1; sl = c[t] - 2 * atr[t]
            elif c[t] < ll[t] and not ab[t]: pos = -1; sl = c[t] + 2 * atr[t]
        st[t] = pos
    return st


def trades(f, cost_abs=0.0, cost_pct=0.0, swap_day=0.0):
    """f: nến H4 đã đóng (index UTC naive, cột open/high/low/close). Trả về list lệnh (đã lọc Donchian cùng chiều)."""
    o, h, l, c = (f[x].values for x in ("open", "high", "low", "close")); n = len(c); T = f.index
    tr = np.maximum(h - l, np.maximum(abs(h - np.roll(c, 1)), abs(l - np.roll(c, 1)))); atr = pd.Series(tr).rolling(14).mean().values
    d1 = f.resample("1D").agg(AGG).dropna(); e = d1.close.ewm(span=50).mean()
    up = ((d1.close > e) & (e > e.shift(10))).shift(1).reindex(T.floor("1D")).fillna(False).values.astype(bool)
    dn = ((d1.close < e) & (e < e.shift(10))).shift(1).reindex(T.floor("1D")).fillna(False).values.astype(bool)
    don = donstate(f)
    ph = [i for i in range(K, n - K) if h[i] == h[i - K:i + K + 1].max()]
    pl = [i for i in range(K, n - K) if l[i] == l[i - K:i + K + 1].min()]
    sig = []
    def scan(piv, arr, sign, ctx, side):
        for a, b in zip(piv[:-1], piv[1:]):
            if not (sign * (arr[b] - arr[a]) < 0) or b - a > MAXGAP: continue
            slp = (arr[b] - arr[a]) / (b - a)
            for t in range(b + K, min(b + K + WIN, n)):
                v = arr[a] + slp * (t - a)
                if sign * (c[t] - v) > 0:
                    if sign * (c[t - 1] - (arr[a] + slp * (t - 1 - a))) <= 0 and ctx[t]: sig.append((t, side, a, b, arr[a], arr[b]))
                    break
    scan(ph, h, 1, up, 1); scan(pl, l, -1, dn, -1)
    out, seen = [], set()
    for t, s, a, b, va, vb in sorted(sig):
        if (t, s) in seen or don[t] != s: continue
        seen.add((t, s))
        d = SLK * atr[t]
        row = dict(i=t, side=s, a=a, b=b, va=float(va), vb=float(vb), t_sig=T[t], t_a=T[a], t_b=T[b], dist=float(d), est=float(c[t]))
        if t + 1 >= n:
            row.update(status="cho_vao"); out.append(row); continue
        en = o[t + 1]; sl = en - s * d; tp = en + s * TPR * d
        row.update(t_in=T[t + 1], entry=float(en), sl=float(sl), tp=float(tp))
        r, why, j = None, None, t + 1
        for j in range(t + 1, min(t + 1 + HOLD, n)):
            lo = (en - l[j]) if s == 1 else (h[j] - en); hi = (h[j] - en) if s == 1 else (en - l[j])
            if lo >= d: r, why = -1.0, "SL"; break
            if hi >= TPR * d: r, why = TPR, "TP"; break
        else:
            if j == t + HOLD: r, why = s * (c[j] - en) / d, "hết 10 ngày"
        if r is None:
            row.update(status="mo", R=float(s * (c[-1] - en) / d), due=T[t + 1] + pd.Timedelta(hours=4 * HOLD)); out.append(row); continue
        r -= (cost_abs + cost_pct * en + swap_day * en * (j - t) / 6) / d
        ex = {"SL": sl, "TP": tp}.get(why, c[j])
        row.update(status="dong", why=why, R=float(r), j=j, t_out=T[j] + pd.Timedelta(hours=4), exit=float(ex))
        out.append(row)
    return out


def _s(x): return str(x)[:16]


def block(f, prev_last_bar, fmt, lots_txt, asset, cost_abs=0.0, cost_pct=0.0, swap_day=0.0):
    """Trả về (dict JSON, list thông báo (title, body, prio)). fmt: hàm định dạng giá; lots_txt(dist, entry) -> câu khối lượng."""
    tl = trades(f, cost_abs, cost_pct, swap_day)
    T = f.index; last = str(T[-1]); msgs = []
    sd = lambda s: "MUA" if s == 1 else "BÁN"
    for r in tl:
        tag = f"{asset} {sd(r['side'])} phá trendline"
        if prev_last_bar and str(r["t_sig"]) > prev_last_bar:
            t = (r["t_sig"] + pd.Timedelta(hours=4)).strftime("%d/%m %H:%M")
            sg = "-" if r["side"] == 1 else "+"
            msgs.append((f"{tag} (tín hiệu phụ)", f"Nến H4 đóng {t} UTC {'vượt lên' if r['side'] == 1 else 'thủng'} trendline, hệ H4 đang có lệnh {sd(r['side'])} cùng chiều. "
                         f"Vào ở giá mở nến kế (~{fmt(r['est'])}). Cắt lỗ = giá khớp {sg} {fmt(r['dist'])} USD, chốt lời = giá khớp {'+' if r['side'] == 1 else '-'} {fmt(TPR * r['dist'])} USD (2R), "
                         f"tối đa 10 ngày. {lots_txt(r['dist'], r['est'])} Đây là lệnh nhồi thêm cùng chiều lệnh H4: thị trường quay đầu thì cả hai cùng thua.", "high"))
        if r["status"] == "dong" and prev_last_bar and str(T[r["j"]]) > prev_last_bar:
            why = {"SL": "chạm cắt lỗ", "TP": "chạm chốt lời (+2R)", "hết 10 ngày": "hết 10 ngày, đóng theo giá"}[r["why"]]
            msgs.append((f"{tag}: {why}", f"Lệnh vào {fmt(r['entry'])} {why} ở {fmt(r['exit'])}.", "default"))
    def js(r):
        d = dict(side=r["side"], t_sig=_s(r["t_sig"]), t_a=_s(r["t_a"]), t_b=_s(r["t_b"]), va=round(r["va"], 2), vb=round(r["vb"], 2),
                 status=r["status"], dist=round(r["dist"], 2), est=round(r["est"], 2),
                 vs=round(r["va"] + (r["vb"] - r["va"]) / (r["b"] - r["a"]) * (r["i"] - r["a"]), 2))
        for k in ("entry", "sl", "tp", "exit", "R"):
            if k in r: d[k] = round(r[k], 2)
        for k in ("t_in", "t_out", "due"):
            if k in r: d[k] = _s(r[k])
        if "why" in r: d["why"] = r["why"]
        return d
    done = [r for r in tl if r["status"] == "dong"]
    R = np.array([r["R"] for r in done]) if done else np.array([])
    out = {"last_bar": last, "open": [js(r) for r in tl if r["status"] != "dong"], "trades": [js(r) for r in done[-20:]],
           "stats": dict(n=len(R), win=round(float((R > 0).mean()) * 100) if len(R) else None, avgR=round(float(R.mean()), 2) if len(R) else None,
                         since=_s(done[0]["t_sig"])[:10] if done else None)}
    return out, msgs
