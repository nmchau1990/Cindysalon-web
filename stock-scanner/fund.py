"""Tự lấy số liệu cơ bản (P/E, P/B, ROE, EPS, cổ tức, vốn hoá) cho trang Báo cáo ngày.

Nguồn: VNDirect finfo (công khai, không cần đăng nhập), chạy trên GitHub runner.
Mã lấy: danh mục theo dõi (stock/watchlist.json) + các mã đang có điểm MUA trong signals.json.
Ghi ra stock/data/fundamentals.json. Không có ô nào nhập tay.

"Giá tham khảo" = EPS 4 quý gần nhất x P/E trung vị 5 năm của chính mã đó. Đây là
cách định giá thô (giả định lợi nhuận giữ nguyên và thị trường trả giá như trung bình 5 năm),
không phải giá trị nội tại theo dòng tiền.
"""
from __future__ import annotations

import datetime as dt
import json
import os
import sys
import time
from pathlib import Path

import numpy as np
import requests

import fetch

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(os.environ.get("STOCK_OUT", ROOT / "stock" / "data"))
WATCH = ROOT / "stock" / "watchlist.json"
B = "https://api-finfo.vndirect.com.vn/v4/ratios"
UA = fetch.UA
CODES = "PRICE_TO_EARNINGS,PRICE_TO_BOOK,DIVIDEND_YIELD,ROAE_TR_AVG5Q,EPS_TR,BVPS_CR,MARKETCAP"


def _get(url, params):
    for k in range(3):
        try:
            r = requests.get(url, params=params, headers=UA, timeout=30)
            r.raise_for_status()
            return r.json().get("data", [])
        except Exception:
            if k == 2:
                raise
            time.sleep(1 + k)


def _num(x):
    try:
        x = float(x)
        return None if np.isnan(x) else x
    except (TypeError, ValueError):
        return None


def fetch_batch(codes: list[str], today: dt.date) -> dict:
    """Lấy hàng loạt (tối đa ~50 mã/lần) rồi chia theo mã: {mã: (lat, peh, epsh, div12)}."""
    cl = ",".join(codes)
    lat = {}
    for d in _get(B + "/latest", {"filter": "ratioCode:" + CODES, "where": f"code:{cl}", "order": "reportDate",
                                  "fields": "code,ratioCode,value,reportDate", "size": 2000}):
        lat.setdefault(d["code"], {})[d["ratioCode"]] = (_num(d.get("value")), d.get("reportDate"))
    since = (today - dt.timedelta(days=5 * 365)).isoformat()
    peh = {}
    for d in _get(B, {"q": f"code:{cl}~ratioCode:PRICE_TO_EARNINGS~reportDate:gte:{since}", "size": 200000,
                      "fields": "code,value"}):
        x = _num(d.get("value"))
        if x is not None and 0 < x < 200:
            peh.setdefault(d["code"], []).append(x)
    epsh = {}
    for d in _get(B, {"q": f"code:{cl}~ratioCode:EPS_TR~reportDate:gte:{(today - dt.timedelta(days=3 * 365)).isoformat()}",
                      "size": 5000, "sort": "reportDate:desc", "fields": "code,reportDate,value"}):
        x = _num(d.get("value"))
        if x is not None:
            epsh.setdefault(d["code"], []).append((d["reportDate"], x))
    div = {}
    try:
        seen = set()
        for d in _get(fetch.VND_EVENTS, {"q": f"code:{cl}~type:DIVIDEND~effectiveDate:gte:{(today - dt.timedelta(days=365)).isoformat()}",
                                         "size": 3000, "fields": "code,dividend,effectiveDate"}):
            key = (d.get("code"), str(d.get("effectiveDate"))[:10], d.get("dividend"))
            if key in seen or not _num(d.get("dividend")) or str(d.get("effectiveDate"))[:10] > today.isoformat():
                continue
            seen.add(key)
            div[d["code"]] = div.get(d["code"], 0.0) + float(d["dividend"])
    except Exception:
        pass
    out = {}
    for c in codes:
        if c in lat:
            e = sorted(epsh.get(c, []), reverse=True)
            out[c] = analyze(lat[c], np.array(peh.get(c, [])), e, div.get(c, 0.0))
    return out


def analyze(lat: dict, peh, epsh: list, div12: float) -> dict:
    v = lambda k: lat.get(k, (None, None))[0]
    pe, pb, eps, roe = v("PRICE_TO_EARNINGS"), v("PRICE_TO_BOOK"), v("EPS_TR"), v("ROAE_TR_AVG5Q")
    o = {"pe": pe, "pb": pb, "eps": eps, "roe": roe, "bvps": v("BVPS_CR"), "dy": v("DIVIDEND_YIELD"),
         "mcap": v("MARKETCAP"), "div12": div12 or None,
         "eps_date": lat.get("EPS_TR", (None, None))[1], "px_date": lat.get("PRICE_TO_EARNINGS", (None, None))[1]}
    # tăng trưởng EPS 4 quý so với cùng kỳ
    if len(epsh) >= 5 and epsh[4][1]:
        o["eps_g"] = epsh[0][1] / epsh[4][1] - 1 if epsh[4][1] > 0 else None
    o["eps_hist"] = [[d, round(x)] for d, x in epsh[:8]]
    if len(peh) >= 200:
        o["pe_med"], o["pe_lo"], o["pe_hi"] = (float(np.percentile(peh, q)) for q in (50, 20, 80))
        o["pe_min"] = float(peh.min())
        if pe and pe > 0:
            o["pe_pct"] = float((peh < pe).mean() * 100)
        if eps and eps > 0:
            o["fair"] = eps * o["pe_med"] / 1000          # nghìn đồng
            o["fair_lo"], o["fair_hi"] = eps * o["pe_lo"] / 1000, eps * o["pe_hi"] / 1000
    # đánh giá tự động
    flags, good = [], []
    if eps is None or eps <= 0:
        flags.append("Đang lỗ (EPS 4 quý ≤ 0), P/E không dùng được")
    g = o.get("eps_g")
    if g is not None:
        (flags if g < -0.15 else good if g > 0.1 else []).append(f"Lợi nhuận 4 quý {'giảm' if g < 0 else 'tăng'} {abs(g) * 100:.0f}% so với cùng kỳ")
    if roe is not None:
        (good if roe >= 0.15 else flags if roe < 0.08 else []).append(f"ROE {roe * 100:.0f}%" + (" (tốt)" if roe >= 0.15 else " (thấp)" if roe < 0.08 else ""))
    if pe and pe > 0 and o.get("pe_pct") is not None and o["pe_pct"] < 5:
        flags.append("P/E gần thấp nhất 5 năm: hoặc rẻ thật, hoặc thị trường đang nghi lợi nhuận sắp giảm, cần đọc tin")
    if o.get("dy") and o["dy"] >= 0.06:
        good.append(f"Cổ tức ~{o['dy'] * 100:.1f}%/năm".replace('.', ','))
    pct = o.get("pe_pct")
    o["val"] = None if pct is None or not eps or eps <= 0 else ("RẺ" if pct < 30 else "ĐẮT" if pct > 70 else "HỢP LÝ")
    if g is not None and g < -0.3:
        # lợi nhuận rơi mạnh: P/E thấp là ảo, giá tham khảo theo EPS cũ sẽ quá cao
        o["val"] = "BẪY GIÁ RẺ?"
        for k in ("fair", "fair_lo", "fair_hi"):
            o.pop(k, None)
    o["flags"], o["good"] = flags, good
    return o


def main():
    today = dt.date.today()
    watch = json.loads(WATCH.read_text(encoding="utf-8")).get("stocks", []) if WATCH.exists() else []
    buys, allc = [], []
    try:
        S = json.loads((OUT / "signals.json").read_text(encoding="utf-8"))
        buys = [r["symbol"] for r in S["rows"] if str(r.get("action", "")).startswith("MUA")][:15]
        allc = [r["symbol"] for r in S["rows"]]
    except Exception:
        pass
    syms = list(dict.fromkeys(watch + buys + allc))
    res, err = {}, []
    for i in range(0, len(syms), 50):
        part = syms[i:i + 50]
        try:
            res.update(fetch_batch(part, today))
        except Exception as e:
            err.append(f"{part[0]}..: {e}")
        time.sleep(0.3)
    if not res:
        print("Không lấy được số liệu cơ bản:", err)
        sys.exit(0)  # giữ file cũ
    upd = dt.datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC")
    pick = {s: res[s] for s in dict.fromkeys(watch + buys) if s in res}
    (OUT / "fundamentals.json").write_text(json.dumps({"updated": upd, "source": "VNDirect finfo (tự động)", "watch": watch,
                                                       "stocks": pick, "errors": err}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    # bản gọn cho mọi mã (trang phân tích từng mã)
    rnd = lambda x, n=2: round(x, n) if isinstance(x, float) else x
    slim = {s: {k: rnd(v) for k, v in o.items() if k != "eps_hist"} for s, o in res.items()}
    (OUT / "fund_all.json").write_text(json.dumps({"updated": upd, "stocks": slim}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"Cơ bản: {len(res)}/{len(syms)} mã, lỗi {len(err)}: {err[:3]}")
    for s in pick:
        o = res[s]
        print(s, o.get("val"), o.get("pe"), o.get("fair"), o.get("flags"))


if __name__ == "__main__":
    main()
