"""Chạy thử fund_fs.py trên runner + kiểm tra quý là số quý hay luỹ kế."""
import os, json, time, shutil, collections, datetime as dt
os.makedirs("/tmp/o", exist_ok=True); shutil.copy("../stock/data/fund_all.json", "/tmp/o/fund_all.json")
os.environ["STOCK_OUT"] = "/tmp/o"
import fund_fs
fund_fs.OUT = __import__("pathlib").Path("/tmp/o")
ann, qtr = fund_fs.fetch_fs(["VNM", "HPG"], dt.date.today())
for c in ("VNM", "HPG"):
    y = 2025
    qs = [d for d in qtr[c] if d.startswith(str(y))]
    print("CHK", c, "annual NIP", ann[c].get(y, {}).get(23000), "sum q", sum(qtr[c][d].get(23000, 0) for d in qs), sorted(qs))
t = time.time(); fund_fs.main(); print("SEC", time.time() - t)
st = json.load(open("/tmp/o/fund_all.json"))["stocks"]
fs = [v["fs"] for v in st.values() if "fs" in v]
print("PF", sorted(collections.Counter(x.get("pf") for x in fs).items(), key=str))
for k in ("ey", "roc", "c5", "qg", "roe5", "dni"):
    xs = sorted(x[k] for x in fs if x.get(k) is not None); print("Q", k, len(xs), [round(xs[int(len(xs) * q)], 3) for q in (0.1, 0.5, 0.9)] if xs else None)
gr = [x["gr"] for x in fs]
print("GR", sum(1 for g in gr if g["n"] >= 10), sum(1 for g in gr if (g.get("cr") or 0) >= 2), sum(1 for g in gr if g.get("pos") == 10), sum(1 for g in gr if g.get("div") == 10), sum(1 for g in gr if (g.get("g10") or 0) >= 0.33))
import gzip, base64
b = base64.b64encode(gzip.compress(json.dumps({k: v["fs"] for k, v in st.items() if "fs" in v}, separators=(",", ":")).encode())).decode()
for i in range(0, len(b), 2000):
    print("B64", b[i:i + 2000])
