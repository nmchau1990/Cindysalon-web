"""Quét coin trên Binance (cặp USDT, nến ngày), ghi vào <STOCK_OUT>/coin/.

Dữ liệu: data-api.binance.vision (dữ liệu thị trường công khai của Binance, không cần khoá).
Thống kê kiểm định tính riêng trên rổ coin lõi (top thanh khoản, lịch sử từ 2017),
không dùng lại tham số của cổ phiếu.
"""
from __future__ import annotations

import datetime as dt
import json
import os
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

import pandas as pd
import requests

import signals as S
from run import evaluate_history

API = "https://data-api.binance.vision/api/v3"
_S = requests.Session()
ROOT = Path(__file__).resolve().parent.parent
OUT = Path(os.environ.get("STOCK_OUT", ROOT / "stock" / "data")) / "coin"
N_ALL, N_CORE = 150, 40
STABLE = {"USDC", "FDUSD", "TUSD", "DAI", "USDP", "BUSD", "EUR", "USDE", "PYUSD", "AEUR", "EURI", "XUSD", "USD1",
          "BFUSD", "RLUSD", "USDS", "GBP", "TRY", "BRL", "PAXG", "WBTC", "WBETH", "BNSOL"}


def get(path, **params):
    for i in range(4):
        r = _S.get(f"{API}/{path}", params=params, timeout=30)
        if r.status_code in (418, 429):
            time.sleep(30 * (i + 1))
            continue
        r.raise_for_status()
        return r.json()
    r.raise_for_status()


def universe() -> list[str]:
    info = get("exchangeInfo", permissions="SPOT")
    ok = {s["symbol"] for s in info["symbols"] if s["quoteAsset"] == "USDT" and s["status"] == "TRADING"
          and s["baseAsset"] not in STABLE and not any(s["baseAsset"].endswith(x) for x in ("UP", "DOWN", "BULL", "BEAR"))}
    tick = [t for t in get("ticker/24hr") if t["symbol"] in ok]
    tick.sort(key=lambda t: float(t["quoteVolume"]), reverse=True)
    return [t["symbol"] for t in tick[:N_ALL]]


def klines(sym: str, days: int) -> pd.DataFrame:
    start = int((time.time() - days * 86400) * 1000)
    rows = []
    while True:
        k = get("klines", symbol=sym, interval="1d", startTime=start, limit=1000)
        if not k:
            break
        rows += k
        if len(k) < 1000:
            break
        start = k[-1][0] + 1
    df = pd.DataFrame(rows, columns=list("tohlcvTqnVQi")[:12])
    df = pd.DataFrame({"time": pd.to_datetime(df["t"], unit="ms"), "open": df["o"].astype(float), "high": df["h"].astype(float),
                       "low": df["l"].astype(float), "close": df["c"].astype(float), "volume": df["v"].astype(float)})
    # bỏ nến ngày đang chạy (chưa đóng)
    today = pd.Timestamp.utcnow().tz_localize(None).normalize()
    df = df[df.time < today].reset_index(drop=True)
    if len(df) < 80:
        raise RuntimeError(f"chỉ {len(df)} nến")
    return df


def main():
    (OUT / "ohlc").mkdir(parents=True, exist_ok=True)
    syms = universe()
    core = syms[:N_CORE]
    errors, frames = [], {}

    def load(s, days):
        df = klines(s, days)
        time.sleep(0.2)
        return S.enrich(df)

    with ThreadPoolExecutor(max_workers=4) as ex:
        futs = {ex.submit(load, s, 3650 if s in core else 560): s for s in syms}
        for f in as_completed(futs):
            s = futs[f]
            try:
                frames[s] = f.result()
            except Exception as e:
                errors.append(f"{s}: {e}")
    stats = S.pattern_stats([frames[s] for s in core if s in frames], market="crypto")
    cf = [frames[s] for s in core if s in frames]
    today = dt.date.today()
    rows = []
    PERF = S.PerfTracker()
    for s in syms:
        if s not in frames:
            continue
        df = frames[s]
        d = S.decide(s.replace("USDT", ""), df, stats, [], today, market="crypto")
        d.update(symbol=s.replace("USDT", ""), pair=s, exchange="BINANCE", tv=f"BINANCE:{s}", watch=s in ("BTCUSDT", "ETHUSDT"), core=s in core)
        cp = S.chart_payload(df)
        cp["info"] = {k: d[k] for k in ("reasons", "levels", "dividends", "trades", "phist", "years", "plain")}
        PERF.add(df, d["trades"])
        for k_ in ("trades", "phist", "forming", "plain"):
            d.pop(k_, None)
        (OUT / "ohlc" / f"{d['symbol']}.json").write_text(S.jdumps(cp, separators=(",", ":")), encoding="utf-8")
        d["reasons"] = []
        rows.append(d)
    rows.sort(key=lambda r: r["score"], reverse=True)
    keep = {r["symbol"] for r in rows}
    for p in (OUT / "ohlc").glob("*.json"):
        if p.stem not in keep:
            p.unlink()

    hp = OUT / "history.json"
    hist = json.loads(hp.read_text(encoding="utf-8")) if hp.exists() else []
    cutoff = (today - dt.timedelta(days=S.FWD)).isoformat()
    recent = {}
    for h in hist:
        recent[(h["symbol"], h["action"])] = max(recent.get((h["symbol"], h["action"]), ""), h["date"])
    byday = {(r["symbol"], r["date"]): r for r in rows}
    for h in hist:  # bổ sung cắt lỗ/mục tiêu cho khuyến nghị ghi cùng phiên bởi bản cũ (cùng dữ liệu, không phải tính lại)
        r = byday.get((h["symbol"], h["date"]))
        if r and not h.get("stop") and r.get("levels"):
            h["stop"], h["target"] = r["levels"].get("stop"), r["levels"].get("target")
    n_before = len(hist)
    for r in rows:
        if r["action"] in ("MUA", "MUA THĂM DÒ", "MUA KHI ĐIỀU CHỈNH", "THEO DÕI MUA", "BÁN KHỐNG", "THEO DÕI BÁN", "CHỐT LỜI MỘT PHẦN", "KHUYẾN NGHỊ MUA", "KHUYẾN NGHỊ BÁN") \
                and recent.get((r["symbol"], r["action"]), "") < cutoff:
            hist.append({"symbol": r["symbol"], "date": r["date"], "price": r["price"], "action": r["action"],
                         "patterns": [p["k"] for p in r["patterns"]],
                         "stop": (r.get("levels") or {}).get("stop"), "target": (r.get("levels") or {}).get("target"),
                         "logged": dt.datetime.now().strftime("%Y-%m-%d %H:%M")})
    new_recs = [h for h in hist[n_before:] if h["action"] in ("MUA", "MUA THĂM DÒ", "BÁN KHỐNG")]   # chỉ báo tín hiệu đã kiểm định
    if new_recs:
        import notify
        lines = [f"{h['symbol']}: {h['action']} giá {h['price']:g}" + (f" | cắt lỗ {h['stop']:g} | mục tiêu {h['target']:g}" if h.get("stop") and h.get("target") else "")
                 for h in new_recs[:15]]
        lines.append("Chỉ tham khảo. Bán khống: đòn bẩy thấp, luôn đặt cắt lỗ.")
        notify.send(f"Coin Binance: {len(new_recs)} khuyến nghị mới", "\n".join(lines), 4, "https://cindysalon.at/stock/?m=coin", ["bell"])
    closes = {s.replace("USDT", ""): frames[s].set_index("time")[["open", "high", "low", "close"]].tail(80) for s in frames}
    live = evaluate_history(hist, closes, crypto=True)
    hp.write_text(S.jdumps(hist, indent=0), encoding="utf-8")

    meta = {"generated": dt.datetime.now().strftime("%Y-%m-%d %H:%M"), "demo": False, "fwd": S.FWD, "market": "crypto",
            "universe": len(syms), "ok": len(rows), "core": len(cf), "n_errors": len(errors), "errors": errors[:30],
            "from": min(f.time.iloc[0] for f in cf).strftime("%Y-%m-%d") if cf else None,
            "years_median": round(float(pd.Series([(f.time.iloc[-1] - f.time.iloc[0]).days / 365.25 for f in cf]).median()), 1) if cf else 0,
            "stats": stats, "live": live, "journal": len(hist), "perf": PERF.summary()}
    (OUT / "signals.json").write_text(S.jdumps({"meta": meta, "rows": rows}, separators=(",", ":")), encoding="utf-8")
    print(f"Xong coin: {len(rows)} cặp, {len(errors)} lỗi")


if __name__ == "__main__":
    main()
