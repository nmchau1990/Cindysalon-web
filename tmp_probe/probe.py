import sys, time, json
sys.path.insert(0, "stock-scanner")
import fetch as F
import pandas as pd
to = int(time.time())
for sym in ("AAN", "FPT", "MSB"):
    for res in ("60", "1H", "15"):
        try:
            r = F._S.get(F.DNSE_URL, params={"from": to - 120 * 86400, "to": to, "symbol": sym, "resolution": res}, headers=F.UA, timeout=20)
            d = r.json(); n = len(d.get("t", []))
            print("DNSE", sym, res, r.status_code, n, [pd.to_datetime(x, unit="s") + pd.Timedelta(hours=7) for x in d.get("t", [])[-6:]], d.get("c", [])[-3:])
        except Exception as e:
            print("DNSE", sym, res, "lỗi", e)
    for tf in ("ONE_HOUR", "ONE_MINUTE"):
        try:
            body = {"timeFrame": tf, "symbols": [sym], "to": to, "countBack": 600}
            hd = dict(F.UA, Referer="https://trading.vietcap.com.vn/", Origin="https://trading.vietcap.com.vn")
            r = F._S.post(F.VCI_URL, json=body, headers=hd, timeout=20)
            d = r.json()[0]; t = d["t"]
            print("VCI", sym, tf, r.status_code, len(t), [pd.to_datetime(int(x), unit="s") + pd.Timedelta(hours=7) for x in t[-6:]], d["c"][-3:])
        except Exception as e:
            print("VCI", sym, tf, "lỗi", e)
