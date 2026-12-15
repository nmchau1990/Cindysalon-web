"""Dò xem VNDirect finfo có những chỉ số/báo cáo tài chính nào (để làm Piotroski, Graham, Greenblatt, CAN SLIM)."""
import json, requests
import fetch
UA = fetch.UA
B = "https://api-finfo.vndirect.com.vn/v4/"
def get(path, params):
    try:
        r = requests.get(B + path, params=params, headers=UA, timeout=40)
        print("##", path, params, r.status_code)
        return r.json()
    except Exception as e:
        print("##", path, "ERR", e); return {}
d = get("ratios/latest", {"where": "code:VNM", "size": 2000, "fields": "ratioCode,value,reportDate"})
for x in sorted(d.get("data", []), key=lambda x: x["ratioCode"]):
    print("R", x["ratioCode"], x.get("value"), x.get("reportDate"))
for p, q in [("financial_models", {"q": "modelType:1,2,3,89,90,91", "size": 3000}),
             ("financial_statements", {"q": "code:VNM~reportType:QUARTER~modelType:1,2,3", "sort": "fiscalDate:desc", "size": 400}),
             ("financial_statements", {"q": "code:VNM~reportType:ANNUAL~modelType:1,2,3", "sort": "fiscalDate:desc", "size": 300}),
             ("ratios", {"q": "code:VNM~ratioCode:ROAA_TR_AVG5Q", "sort": "reportDate:desc", "size": 5}),
             ("ratios", {"q": "code:VNM~ratioCode:PRICE_TO_EARNINGS", "sort": "reportDate:asc", "size": 3})]:
    d = get(p, q); dd = d.get("data", [])
    print("N", len(dd), "total", d.get("totalElements"))
    for x in dd[:400]:
        print("D", json.dumps(x, ensure_ascii=False)[:300])
