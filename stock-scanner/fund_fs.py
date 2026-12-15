"""Báo cáo tài chính (VNDirect finfo, tự động) -> điểm cho các bộ lọc cơ bản kinh điển trên trang Bộ lọc.

Chỉ có cho doanh nghiệp thường (ngân hàng, bảo hiểm, chứng khoán dùng mẫu báo cáo khác nên bỏ qua,
giống cách Greenblatt và Piotroski loại nhóm tài chính).

Ghi thêm khối "fs" vào stock/data/fund_all.json (chạy sau fund.py):
  pf, pfl   Piotroski F-Score (0-9) và 9 điều kiện, so năm tài chính gần nhất với năm trước
  gr        Graham "nhà đầu tư phòng thủ": cr (hệ số thanh toán hiện hành), ltd_nca (nợ dài hạn / tài sản ngắn hạn ròng),
            pos (số năm có lãi trong 10 năm), div (số năm có trả cổ tức tiền trong 10 năm), g10 (tăng trưởng LN
            bình quân 3 năm đầu -> 3 năm cuối của 10 năm), pe3 (vốn hoá / LN bình quân 3 năm), ny (số năm có số liệu)
  ey, roc   Greenblatt: EBIT 4 quý / EV và EBIT / (vốn lưu động ròng + TSCĐ)
  c5        tăng trưởng kép LN sau thuế cổ đông mẹ 5 năm (Lynch PEG)
  qg        LN quý gần nhất so với cùng quý năm trước (CAN SLIM chữ C); a3 = 3 năm liền tăng LN, c3 = tăng trưởng kép 3 năm
  roe5      ROE thấp nhất trong 5 năm gần nhất (LN cổ đông mẹ / vốn chủ cuối năm); dni = tổng vay / LN năm gần nhất
LN dùng tổng lợi nhuận (không chia số cổ phiếu) nên tăng trưởng có thể cao hơn tăng trưởng trên mỗi cổ phiếu
khi công ty phát hành thêm: các bộ lọc ghi rõ điều này.
"""
from __future__ import annotations

import datetime as dt
import json
import os
import sys
import time
from pathlib import Path

import requests

import fetch

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(os.environ.get("STOCK_OUT", ROOT / "stock" / "data"))
B = "https://api-finfo.vndirect.com.vn/v4/financial_statements"
# mã chỉ tiêu (mẫu doanh nghiệp thường, xem financial_models)
NI, NIP, REV, GP, PBT, INT = 23003, 23000, 21001, 23100, 23800, 22510           # KQKD
TA, CA, CASH, CL, STD, LTD, EQ, FA = 12700, 11000, 11100, 13100, 13110, 13340, 14000, 12200   # CĐKT
CFO, ISSUE, DIVP = 32000, 33100, 33600                                       # LCTT
ANN = [NI, NIP, REV, GP, PBT, INT, TA, CA, CASH, CL, STD, LTD, EQ, FA, CFO, ISSUE, DIVP]
QTR = [NIP, PBT, INT, TA, CA, CASH, CL, STD, LTD, FA]


def _get(params):
    for k in range(3):
        try:
            r = requests.get(B, params=params, headers=fetch.UA, timeout=60)
            r.raise_for_status()
            return r.json().get("data", [])
        except Exception:
            if k == 2:
                raise
            time.sleep(2 + k)


def fetch_fs(codes: list[str], today: dt.date):
    cl = ",".join(codes)
    ann, qtr = {}, {}
    for d in _get({"q": f"code:{cl}~reportType:ANNUAL~modelType:1,2,3~itemCode:{','.join(map(str, ANN))}"
                        f"~fiscalDate:gte:{today.year - 13}-01-01", "size": 60000,
                   "fields": "code,itemCode,numericValue,fiscalDate"}):
        if d.get("numericValue") is not None:
            ann.setdefault(d["code"], {}).setdefault(int(d["fiscalDate"][:4]), {})[int(d["itemCode"])] = float(d["numericValue"])
    for d in _get({"q": f"code:{cl}~reportType:QUARTER~modelType:1,2~itemCode:{','.join(map(str, QTR))}"
                        f"~fiscalDate:gte:{today.year - 3}-01-01", "size": 60000,
                   "fields": "code,itemCode,numericValue,fiscalDate"}):
        if d.get("numericValue") is not None:
            qtr.setdefault(d["code"], {}).setdefault(d["fiscalDate"], {})[int(d["itemCode"])] = float(d["numericValue"])
    return ann, qtr


def _div(a, b):
    return a / b if a is not None and b not in (None, 0) else None


def score(A: dict, Q: dict, mcap: float | None) -> dict | None:
    """A: {năm: {mã: giá trị}}, Q: {ngày quý: {mã: giá trị}}."""
    ys = sorted(y for y, x in A.items() if NIP in x and TA in x and EQ in x)
    if len(ys) < 2:
        return None
    o = {"fy": ys[-1], "ny": len(ys)}
    g = lambda y, k: A.get(y, {}).get(k)
    # --- Piotroski (cần 3 năm liền để có tài sản đầu kỳ của năm trước)
    y0, y1, y2 = ys[-1], ys[-1] - 1, ys[-1] - 2
    if all(y in A for y in (y0, y1, y2)) and g(y2, TA):
        roa0, roa1 = _div(g(y0, NI), g(y1, TA)), _div(g(y1, NI), g(y2, TA))
        cfo0 = g(y0, CFO)
        lev = lambda y, yp: _div(g(y, LTD) or 0.0, ((g(y, TA) or 0) + (g(yp, TA) or 0)) / 2)
        cr = lambda y: _div(g(y, CA), g(y, CL))
        gm = lambda y: _div(g(y, GP), g(y, REV))
        at = lambda y, yp: _div(g(y, REV), g(yp, TA))
        t = [roa0 is not None and roa0 > 0,
             cfo0 is not None and cfo0 > 0,
             roa0 is not None and roa1 is not None and roa0 > roa1,
             cfo0 is not None and g(y0, NI) is not None and cfo0 > g(y0, NI),
             (lev(y0, y1) or 0) <= (lev(y1, y2) or 0),
             cr(y0) is not None and cr(y1) is not None and cr(y0) > cr(y1),
             (g(y0, ISSUE) or 0) <= 0,
             gm(y0) is not None and gm(y1) is not None and gm(y0) > gm(y1),
             at(y0, y1) is not None and at(y1, y2) is not None and at(y0, y1) > at(y1, y2)]
        o["pf"], o["pfl"] = sum(t), [int(x) for x in t]
    # --- Graham phòng thủ
    last10 = [y for y in ys if y > y0 - 10]
    nip = [g(y, NIP) for y in last10]
    o["gr"] = {"cr": _div(g(y0, CA), g(y0, CL)),
               "ltd_nca": _div(g(y0, LTD) or 0.0, (g(y0, CA) or 0) - (g(y0, CL) or 0)) if (g(y0, CA) or 0) > (g(y0, CL) or 0) else None,
               "pos": sum(1 for x in nip if x is not None and x > 0), "div": sum(1 for y in last10 if (g(y, DIVP) or 0) < 0),
               "n": len(last10)}
    if len(last10) >= 10 and all(x is not None for x in nip):
        a, b = sum(nip[:3]) / 3, sum(nip[-3:]) / 3
        o["gr"]["g10"] = b / a - 1 if a > 0 else None
    n3 = [g(y, NIP) for y in ys[-3:]]
    if mcap and len(n3) == 3 and all(x is not None for x in n3) and sum(n3) > 0:
        o["gr"]["pe3"] = mcap / (sum(n3) / 3)
    # --- tăng trưởng (Lynch, CAN SLIM, Buffett)
    ni = lambda y: g(y, NIP)
    if y0 - 5 in A and ni(y0) and ni(y0 - 5) and ni(y0) > 0 and ni(y0 - 5) > 0:
        o["c5"] = (ni(y0) / ni(y0 - 5)) ** 0.2 - 1
    if y0 - 3 in A and ni(y0) and ni(y0 - 3) and ni(y0) > 0 and ni(y0 - 3) > 0:
        o["c3"] = (ni(y0) / ni(y0 - 3)) ** (1 / 3) - 1
        o["a3"] = all(ni(y) is not None and ni(y - 1) is not None and ni(y) > ni(y - 1) for y in (y0, y0 - 1, y0 - 2))
    r5 = [_div(ni(y), g(y, EQ)) for y in range(y0 - 4, y0 + 1)]
    if all(x is not None for x in r5) and all(g(y, EQ) and g(y, EQ) > 0 for y in range(y0 - 4, y0 + 1)):
        o["roe5"] = min(r5)
    if ni(y0) and ni(y0) > 0:
        o["dni"] = ((g(y0, STD) or 0) + (g(y0, LTD) or 0)) / ni(y0)
    # --- quý: CAN SLIM chữ C + Greenblatt (EBIT 4 quý, bảng cân đối quý gần nhất)
    qd = sorted(d for d, x in Q.items() if NIP in x)
    if qd:
        d0 = qd[-1]
        prev = str(int(d0[:4]) - 1) + d0[4:]
        if prev in Q and Q[prev].get(NIP):
            a, b = Q[d0][NIP], Q[prev][NIP]
            o["qg"] = a / b - 1 if b > 0 else (None if a <= 0 else 9.99)
        last4 = qd[-4:]
        if len(last4) == 4 and (dt.date.fromisoformat(last4[-1]) - dt.date.fromisoformat(last4[0])).days < 300:
            ebit = sum((Q[d].get(PBT) or 0) + abs(Q[d].get(INT) or 0) for d in last4)
            bd = sorted(d for d, x in Q.items() if TA in x)
            if bd:
                q = Q[bd[-1]]
                if mcap:
                    ev = mcap + (q.get(STD) or 0) + (q.get(LTD) or 0) - (q.get(CASH) or 0)
                    o["ey"] = ebit / ev if ev > 0 else None
                nwc = ((q.get(CA) or 0) - (q.get(CASH) or 0)) - ((q.get(CL) or 0) - (q.get(STD) or 0))
                cap = max(nwc, 0) + (q.get(FA) or 0)
                o["roc"] = ebit / cap if cap > 0 else None
            o["q"] = last4[-1]
    rnd = lambda x: round(x, 4) if isinstance(x, float) else x
    o = {k: ({kk: rnd(vv) for kk, vv in v.items()} if isinstance(v, dict) else rnd(v)) for k, v in o.items()}
    return o


def main():
    today = dt.date.today()
    p = OUT / "fund_all.json"
    FA_ = json.loads(p.read_text(encoding="utf-8"))
    st = FA_["stocks"]
    codes = sorted(st)
    n, err = 0, []
    for i in range(0, len(codes), 40):
        part = codes[i:i + 40]
        try:
            ann, qtr = fetch_fs(part, today)
        except Exception as e:
            err.append(f"{part[0]}..: {e}")
            continue
        for c in part:
            if c in ann:
                s = score(ann[c], qtr.get(c, {}), st[c].get("mcap"))
                if s:
                    st[c]["fs"] = s
                    n += 1
        time.sleep(0.3)
    if not n:
        print("Không lấy được BCTC:", err)
        sys.exit(0)
    FA_["fs_updated"] = dt.datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC")
    p.write_text(json.dumps(FA_, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"BCTC: {n}/{len(codes)} mã, lỗi {len(err)}: {err[:3]}")
    for c in ("VNM", "FPT", "QNS", "HPG", "PNJ"):
        print(c, json.dumps(st.get(c, {}).get("fs"), ensure_ascii=False))


if __name__ == "__main__":
    main()
