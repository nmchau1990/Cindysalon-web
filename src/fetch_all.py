"""Tải dữ liệu nghiên cứu định lượng VN: giá ngày cổ phiếu HOSE/HNX, chỉ số, HĐTL VN30F1M (ngày + trong ngày), chỉ số tài chính quý."""
import json, os, sys, time, traceback
import pandas as pd, requests

ONLY = sys.argv[1] if len(sys.argv) > 1 else os.environ.get("ONLY", "all")
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)", "Accept": "application/json"}
VCI_HD = dict(UA, Referer="https://trading.vietcap.com.vn/", Origin="https://trading.vietcap.com.vn")
S = requests.Session()
os.makedirs("data", exist_ok=True)
log = {}

def vci(sym, tf="ONE_DAY", count=4000):
    body = {"timeFrame": tf, "symbols": [sym], "to": int(time.time()) + 86400, "countBack": count}
    r = S.post("https://trading.vietcap.com.vn/api/chart/OHLCChart/gap-chart", json=body, headers=VCI_HD, timeout=30)
    r.raise_for_status(); d = r.json()[0]
    return pd.DataFrame({"t": d["t"], "o": d["o"], "h": d["h"], "l": d["l"], "c": d["c"], "v": d["v"]})

def dnse(kind, sym, res, frm, to):
    r = S.get(f"https://services.entrade.com.vn/chart-api/v2/ohlcs/{kind}",
              params={"from": frm, "to": to, "symbol": sym, "resolution": res}, headers=UA, timeout=30)
    r.raise_for_status(); d = r.json()
    return pd.DataFrame({"t": d.get("t", []), "o": d.get("o", []), "h": d.get("h", []), "l": d.get("l", []), "c": d.get("c", []), "v": d.get("v", [])})

def listing(status):
    r = S.get("https://api-finfo.vndirect.com.vn/v4/stocks", params={"q": f"type:STOCK~status:{status}", "size": 5000,
              "fields": "code,floor,type,status,listedDate,delistedDate,companyName"}, headers=UA, timeout=60)
    r.raise_for_status(); return pd.DataFrame(r.json().get("data", []))

def safe(name, fn):
    t0 = time.time()
    try:
        out = fn(); log[name] = {"ok": True, "info": out, "sec": round(time.time() - t0)}
    except Exception as e:
        log[name] = {"ok": False, "err": repr(e)[:300], "tb": traceback.format_exc()[-600:]}
    print(name, log[name], flush=True)
    json.dump(log, open("data/log.json", "w"), ensure_ascii=False, indent=1, default=str)

# ---- danh sách
def do_listing():
    a = listing("LISTED"); a["status"] = "LISTED"
    try:
        b = listing("DELISTED"); b["status"] = "DELISTED"; a = pd.concat([a, b])
    except Exception as e:
        log["delisted_err"] = repr(e)
    a.to_csv("data/listing.csv", index=False)
    return {f"{k[0]}_{k[1]}": int(v) for k, v in a.groupby(["status", "floor"]).size().items()}
safe("listing", do_listing)

# ---- phái sinh (làm trước, nhỏ)
def do_fut():
    res = {}
    now = int(time.time()) + 86400
    d = dnse("derivative", "VN30F1M", "1D", 1483228800, now); d.to_csv("data/vn30f1m_1d_dnse.csv.gz", index=False)
    res["dnse_1D"] = len(d)
    for reso, step in (("1", 20), ("5", 60), ("15", 120)):
        parts, to, empty = [], now, 0
        while to > 1483228800 and empty < 3:
            frm = to - step * 86400
            try:
                x = dnse("derivative", "VN30F1M", reso, frm, to)
            except Exception as e:
                res[f"err_{reso}"] = repr(e)[:200]; break
            if len(x): parts.append(x); empty = 0
            else: empty += 1
            to = frm; time.sleep(0.25)
        if parts:
            x = pd.concat(parts).drop_duplicates("t").sort_values("t")
            x.to_csv(f"data/vn30f1m_{reso}m_dnse.csv.gz", index=False); res[f"dnse_{reso}"] = [len(x), int(x.t.min())]
    for tf, n in (("ONE_DAY", 3000), ("ONE_HOUR", 40000), ("ONE_MINUTE", 300000)):
        try:
            x = vci("VN30F1M", tf, n); x.to_csv(f"data/vn30f1m_{tf}_vci.csv.gz", index=False); res[f"vci_{tf}"] = [len(x), int(x.t.min())]
        except Exception as e:
            res[f"vci_{tf}"] = repr(e)[:200]
    for idx in ("VNINDEX", "VN30", "HNXINDEX", "HNX30", "VN100", "VNMIDCAP", "VNSML"):
        try:
            x = vci(idx); x.to_csv(f"data/idx_{idx}.csv.gz", index=False); res[idx] = [len(x), int(x.t.min())]
        except Exception as e:
            res[idx] = repr(e)[:200]
    try:
        x = vci("VN30", "ONE_MINUTE", 300000); x.to_csv("data/idx_VN30_1m.csv.gz", index=False); res["VN30_1m"] = [len(x), int(x.t.min())]
    except Exception as e:
        res["VN30_1m"] = repr(e)[:200]
    return res
if ONLY in ("all", "fut"): safe("futures", do_fut)

# ---- giá cổ phiếu
def do_px():
    L = pd.read_csv("data/listing.csv")
    L = L[L.code.str.len().eq(3) & L.floor.isin(["HOSE", "HNX"])]
    rows, miss = [], []
    for _, r in L.iterrows():
        x = None
        try:
            x = vci(r.code)
        except Exception:
            x = None
        if (x is None or len(x) == 0) and r.status == "DELISTED":
            try:
                x = dnse("stock", r.code, "1D", 1262304000, int(time.time())); x["src"] = "dnse"
            except Exception:
                x = None
        if x is None or len(x) == 0:
            miss.append(r.code); continue
        x["sym"] = r.code; rows.append(x); time.sleep(0.15)
    df = pd.concat(rows); df.to_csv("data/prices.csv.gz", index=False)
    return {"syms": df.sym.nunique(), "rows": len(df), "miss": len(miss), "miss_sample": miss[:50]}
if ONLY in ("all", "px"): safe("prices", do_px)

# ---- chỉ số tài chính quý (Vietcap GraphQL)
Q = """fragment Ratios on CompanyFinancialRatio { ticker yearReport lengthReport updateDate revenue revenueGrowth netProfit netProfitGrowth roe roa pe pb eps bvps issueShare ps marketCap dividend de grossMargin netProfitMargin epsTTM __typename }
query Query($ticker: String!, $period: String!) { CompanyFinancialRatio(ticker: $ticker, period: $period) { ratio { ...Ratios __typename } period __typename } }"""
def do_fund():
    L = pd.read_csv("data/listing.csv"); L = L[L.code.str.len().eq(3) & L.floor.isin(["HOSE", "HNX"]) & L.status.eq("LISTED")]
    rows, err = [], []
    for c in L.code:
        try:
            r = S.post("https://trading.vietcap.com.vn/data-mt/graphql", headers=VCI_HD, timeout=30,
                       json={"query": Q, "variables": {"ticker": c, "period": "Q"}})
            j = r.json()
            if "errors" in j and not err: log["fund_first_err"] = str(j["errors"])[:500]
            rat = (((j.get("data") or {}).get("CompanyFinancialRatio") or {}).get("ratio")) or []
            rows += rat
            if not rat: err.append(c)
        except Exception as e:
            err.append(c); log.setdefault("fund_exc", repr(e)[:200])
        time.sleep(0.2)
    pd.DataFrame(rows).to_csv("data/ratios_q.csv.gz", index=False)
    return {"rows": len(rows), "err": len(err), "err_sample": err[:30]}
if ONLY in ("all", "fund"): safe("fund", do_fund)
