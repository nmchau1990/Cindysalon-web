"""Dò danh mục chỉ tiêu BCTC VNDirect (mã itemCode -> tên) cho mô hình doanh nghiệp thường."""
import json, requests, collections
import fetch
B = "https://api-finfo.vndirect.com.vn/v4/"
r = requests.get(B + "financial_models", params={"q": "modelType:1,2,3", "size": 5000}, headers=fetch.UA, timeout=60).json()
d = r.get("data", [])
print("N", len(d), "keys", list(d[0].keys()) if d else None)
forms = collections.Counter((x.get("modelType"), x.get("companyForm")) for x in d); print("FORMS", forms)
for x in d:
    if x.get("companyForm") in ("NORMAL", "GENERAL", None) or True:
        print("M", x.get("modelType"), x.get("companyForm"), x.get("itemCode"), x.get("itemVnName") or x.get("itemName"), x.get("itemEnName"), str(x.get("codeList"))[:40])
r = requests.get(B + "financial_statements", params={"q": "code:VNM~reportType:QUARTER~modelType:1,2,3~fiscalDate:2026-09-30", "size": 600}, headers=fetch.UA, timeout=60).json()
for x in r.get("data", []):
    print("V", x["modelType"], x["itemCode"], x["numericValue"])
r = requests.get(B + "financial_statements", params={"q": "code:VNM~reportType:QUARTER~modelType:2~itemCode:21001", "size": 100, "sort": "fiscalDate:asc"}, headers=fetch.UA, timeout=60).json()
print("OLDEST", [x["fiscalDate"] for x in r.get("data", [])][:3], r.get("totalElements"))
