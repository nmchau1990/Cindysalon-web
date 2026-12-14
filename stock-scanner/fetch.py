"""Lấy dữ liệu giá ngày và sự kiện cổ tức cho cổ phiếu VN.

Thư viện vnstock đã rút khỏi PyPI (thế hệ 6 cần khoá riêng), nên gọi thẳng các API
công khai, không cần đăng nhập:
  - Giá: Vietcap (VCI) chart API, dự phòng DNSE (entrade). Giá trả về đơn vị NGHÌN đồng.
  - Cổ tức: VNDirect finfo API (effectiveDate = ngày GDKHQ).
Có chế độ demo (dữ liệu giả) để thử giao diện khi không có mạng.
"""
from __future__ import annotations

import datetime as dt
import time

import numpy as np
import pandas as pd
import requests

UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)", "Accept": "application/json"}
VCI_URL = "https://trading.vietcap.com.vn/api/chart/OHLCChart/gap-chart"
DNSE_URL = "https://services.entrade.com.vn/chart-api/v2/ohlcs/stock"
VND_EVENTS = "https://api-finfo.vndirect.com.vn/v4/events"
_S = requests.Session()


def _frame(t, o, h, l, c, v, scale: float) -> pd.DataFrame:
    df = pd.DataFrame({"time": pd.to_datetime(pd.Series(t).astype("int64"), unit="s"),
                       "open": pd.Series(o, dtype=float) / scale, "high": pd.Series(h, dtype=float) / scale,
                       "low": pd.Series(l, dtype=float) / scale, "close": pd.Series(c, dtype=float) / scale,
                       "volume": pd.Series(v, dtype=float)})
    # đổi sang giờ VN rồi lấy ngày
    df["time"] = (df["time"] + pd.Timedelta(hours=7)).dt.normalize()
    return df


def _ohlc_vci(symbol: str, days: int) -> pd.DataFrame:
    to = int(time.time()) + 86400
    body = {"timeFrame": "ONE_DAY", "symbols": [symbol], "to": to, "countBack": int(days * 5 / 7) + 10}
    hd = dict(UA, Referer="https://trading.vietcap.com.vn/", Origin="https://trading.vietcap.com.vn")
    r = _S.post(VCI_URL, json=body, headers=hd, timeout=20)
    r.raise_for_status()
    d = r.json()[0]
    return _frame(d["t"], d["o"], d["h"], d["l"], d["c"], d["v"], 1000.0)


def _ohlc_dnse(symbol: str, days: int) -> pd.DataFrame:
    to = int(time.time()) + 86400
    r = _S.get(DNSE_URL, params={"from": to - days * 86400, "to": to, "symbol": symbol, "resolution": "1D"},
               headers=UA, timeout=20)
    r.raise_for_status()
    d = r.json()
    df = _frame(d["t"], d["o"], d["h"], d["l"], d["c"], d["v"], 1.0)
    if df["close"].median() > 1000:  # phòng khi nguồn trả đồng thay vì nghìn đồng
        df[["open", "high", "low", "close"]] /= 1000.0
    return df


def get_h1(symbol: str, bars: int = 600) -> dict:
    """Nến 1 giờ gần nhất (~120 phiên) từ Vietcap, để vẽ chart H1/H4. Giá nghìn đồng, thời gian = giờ VN (unix giả UTC).
    Lưu ý: nến giờ không điều chỉnh cổ tức như nến ngày, chỉ dùng để xem."""
    to = int(time.time()) + 3600
    body = {"timeFrame": "ONE_HOUR", "symbols": [symbol], "to": to, "countBack": bars}
    hd = dict(UA, Referer="https://trading.vietcap.com.vn/", Origin="https://trading.vietcap.com.vn")
    r = _S.post(VCI_URL, json=body, headers=hd, timeout=20)
    r.raise_for_status()
    d = r.json()[0]
    t = [int(x) + 7 * 3600 for x in d["t"]]
    f = lambda a: [round(float(x) / 1000.0, 3) for x in a]
    return {"t": t, "o": f(d["o"]), "h": f(d["h"]), "l": f(d["l"]), "c": f(d["c"]), "v": [int(float(x)) for x in d["v"]]}


def _clean(df: pd.DataFrame) -> pd.DataFrame:
    """Làm sạch chuỗi giá (giá Vietcap đã được điều chỉnh cổ tức/chia tách, không cần điều chỉnh thêm):
    - bỏ nến giá <= 0 (lỗi dữ liệu, gây lợi nhuận -100%/vô cực);
    - nếu có khoảng trống > 60 ngày thì chỉ giữ phần sau khoảng trống cuối (mã cũ trùng tên, vd. VHM trước 2018);
    - bỏ đoạn đầu không có giao dịch (khối lượng = 0)."""
    df = df[(df[["open", "high", "low", "close"]] > 0).all(axis=1)].reset_index(drop=True)
    gap = df["time"].diff().dt.days
    cut = gap[gap > 60]
    if len(cut):
        df = df.loc[cut.index[-1]:].reset_index(drop=True)
    nz = df.index[df["volume"] > 0]
    if len(nz):
        df = df.loc[nz[0]:].reset_index(drop=True)
    return df


def get_ohlc(symbol: str, days: int = 4200) -> pd.DataFrame:
    last_err = None
    for fn in (_ohlc_vci, _ohlc_dnse):
        try:
            df = fn(symbol, days)
            df = df[["time", "open", "high", "low", "close", "volume"]].dropna()
            df = df.drop_duplicates("time", keep="last").sort_values("time").reset_index(drop=True)
            df = _clean(df)
            if len(df) < 60:
                last_err = f"{fn.__name__}: chỉ {len(df)} phiên"
                continue
            return df
        except Exception as e:  # thử nguồn khác
            last_err = f"{fn.__name__}: {e}"
            time.sleep(0.5)
    raise RuntimeError(f"{symbol}: không lấy được giá ({last_err})")


VND_STOCKS = "https://api-finfo.vndirect.com.vn/v4/stocks"


def get_listing() -> list[tuple[str, str]]:
    """Toàn bộ cổ phiếu đang niêm yết/đăng ký giao dịch: [(mã, sàn)] với sàn HOSE/HNX/UPCOM."""
    r = _S.get(VND_STOCKS, params={"q": "type:STOCK~status:LISTED", "size": 4000,
                                    "fields": "code,floor,type,status"}, headers=UA, timeout=30)
    r.raise_for_status()
    out = []
    for x in r.json().get("data", []):
        code, floor = str(x.get("code", "")).upper(), str(x.get("floor", "")).upper()
        if len(code) == 3 and code.isalnum() and floor in ("HOSE", "HNX", "UPCOM"):
            out.append((code, floor))
    return sorted(set(out))


def raw_events(symbol: str, size: int = 30) -> pd.DataFrame:
    q = f"code:{symbol}~type:DIVIDEND,STOCKDIV~locale:VN"
    r = _S.get(VND_EVENTS, params={"q": q, "sort": "effectiveDate:desc", "size": size}, headers=UA, timeout=20)
    r.raise_for_status()
    return pd.DataFrame(r.json().get("data", []))


def get_dividends(symbol: str) -> list[dict]:
    """Trả về danh sách sự kiện cổ tức: {exdate, kind, value, note}. exdate = ngày GDKHQ."""
    try:
        df = raw_events(symbol)
    except Exception:
        return []
    out = []
    for _, r in df.iterrows():
        ex = r.get("effectiveDate")
        if not ex or pd.isna(ex):
            continue
        typ = str(r.get("type", ""))
        ratio = r.get("ratio")
        ratio = None if ratio is None or pd.isna(ratio) else float(ratio)
        if typ == "DIVIDEND":
            kind = "Tiền mặt"
            dv = r.get("dividend")
            if dv is not None and not pd.isna(dv):
                value = f"{float(dv):,.0f} đ/cp".replace(",", ".")
            else:
                value = f"{ratio:g}%" if ratio is not None else None
        else:
            kind = "Cổ phiếu"
            value = f"tỷ lệ {ratio:g}%" if ratio is not None else None
        out.append({"exdate": pd.Timestamp(ex).date().isoformat(), "kind": kind, "value": value,
                    "note": str(r.get("note", ""))[:120]})
    return out


# ---------------- chế độ demo -----------------
def demo_ohlc(symbol: str, n: int = 600) -> pd.DataFrame:
    rng = np.random.default_rng(abs(hash(symbol)) % 2**32)
    drift = rng.normal(0.0004, 0.0008)
    r = rng.normal(drift, 0.02, n)
    # thêm vài pha xu hướng
    for _ in range(4):
        a = rng.integers(0, n - 60)
        r[a:a + 60] += rng.normal(0, 0.004)
    close = 20 * np.exp(np.cumsum(r))
    open_ = close * np.exp(rng.normal(0, 0.008, n))
    high = np.maximum(open_, close) * np.exp(np.abs(rng.normal(0, 0.008, n)))
    low = np.minimum(open_, close) * np.exp(-np.abs(rng.normal(0, 0.008, n)))
    vol = rng.lognormal(13, 0.5, n) * (1 + 3 * np.abs(r) / 0.02)
    t = pd.bdate_range(end=pd.Timestamp.today().normalize(), periods=n)
    return pd.DataFrame({"time": t, "open": open_.round(2), "high": high.round(2), "low": low.round(2),
                         "close": close.round(2), "volume": vol.round(0)})


def demo_dividends(symbol: str) -> list[dict]:
    rng = np.random.default_rng(abs(hash(symbol + "d")) % 2**32)
    if rng.random() < 0.25:
        d = dt.date.today() + dt.timedelta(days=int(rng.integers(3, 40)))
        return [{"exdate": d.isoformat(), "kind": "Tiền mặt", "value": f"{int(rng.integers(5, 30)) * 100} đ/cp", "note": "DEMO"}]
    return []
