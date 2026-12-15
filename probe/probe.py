import requests, pandas as pd
UA={"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}
for sym in ["XAUUSD=X","GC=F"]:
    try:
        r=requests.get(f"https://query1.finance.yahoo.com/v8/finance/chart/{sym}",params={"interval":"60m","range":"730d"},headers=UA,timeout=30)
        print("==",sym,r.status_code,len(r.text))
        j=r.json()["chart"]["result"][0]; t=pd.to_datetime(j["timestamp"],unit="s"); q=j["indicators"]["quote"][0]
        df=pd.DataFrame(q,index=t); print(len(df), df.index[0], df.index[-1]); print(df.tail(3)); print(j["meta"].get("exchangeTimezoneName"), j["meta"].get("gmtoffset"))
    except Exception as e: print("ERR",sym,e)
r=requests.get("https://data-api.binance.vision/api/v3/klines",params={"symbol":"PAXGUSDT","interval":"1h","limit":3},timeout=30); print("== paxg",r.status_code,r.text[:300])
