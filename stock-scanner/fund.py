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


def one(sym: str, today: dt.date) -> dict:
    lat = {d["ratioCode"]: (_num(d.get("value")), d.get("reportDate"))
           for d in _get(B + "/latest", {"filter": "ratioCode:" + CODES, "where": f"code:{sym}",
                                         "order": "reportDate", "fields": "ratioCode,value,reportDate"})}
    v = lambda k: lat.get(k, (None, None))[0]
    since = (today - dt.timedelta(days=5 * 365)).isoformat()
    peh = [_num(d["value"]) for d in _get(B, {"q": f"code:{sym}~ratioCode:PRICE_TO_EARNINGS~reportDate:gte:{since}",
                                               "size": 3000, "fields": "reportDate,value"})]
    peh = np.array([x for x in peh if x is not None and 0 < x < 200])
    epsh = _get(B, {"q": f"code:{sym}~ratioCode:EPS_TR~reportDate:gte:{(today - dt.timedelta(days=3 * 365)).isoformat()}",
                    "size": 40, "sort": "reportDate:desc", "fields": "reportDate,value"})
    epsh = [(d["reportDate"], _num(d["value"])) for d in epsh if _num(d.get("value")) is not None]
    # cổ tức tiền mặt 12 tháng qua (đ/cp, theo ngày GDKHQ)
    div12 = 0.0
    try:
        ev = fetch.raw_events(sym, 20)
        for _, r in ev.iterrows():
            if r.get("type") == "DIVIDEND" and r.get("effectiveDate"):
                d = dt.date.fromisoformat(str(r["effectiveDate"])[:10])
                if 0 <= (today - d).days <= 365 and _num(r.get("dividend")):
                    div12 += float(r["dividend"])
    except Exception:
        pass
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
    buys = []
    try:
        S = json.loads((OUT / "signals.json").read_text(encoding="utf-8"))
        buys = [r["symbol"] for r in S["rows"] if str(r.get("action", "")).startswith("MUA")][:15]
    except Exception:
        pass
    syms = list(dict.fromkeys(watch + buys))
    res, err = {}, []
    for s in syms:
        try:
            res[s] = one(s, today)
        except Exception as e:
            err.append(f"{s}: {e}")
        time.sleep(0.3)
    if not res:
        print("Không lấy được số liệu cơ bản:", err)
        sys.exit(0)  # giữ file cũ
    out = {"updated": dt.datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC"), "source": "VNDirect finfo (tự động)",
           "watch": watch, "stocks": res, "errors": err}
    (OUT / "fundamentals.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"Cơ bản: {len(res)} mã, lỗi {len(err)}")
    for s, o in res.items():
        print(s, {k: (round(v, 3) if isinstance(v, float) else v) for k, v in o.items() if k not in ("eps_hist",)})


if __name__ == "__main__":
    main()
