"""Quét rổ cổ phiếu, ghi dữ liệu JSON cho web.

Chạy:  python run.py            (dữ liệu thật qua vnstock)
       python run.py --demo     (dữ liệu giả để thử giao diện)
Kết quả ghi vào ../web/data/
"""
from __future__ import annotations

import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
import datetime as dt
import json
import os
import time
from pathlib import Path

import pandas as pd

import fetch
import signals as S

# Rổ thanh khoản cao (VN30 + phần lớn VN100) và mã sếp đang theo dõi. Sàn dùng cho link TradingView.
UNIVERSE = {
    "HOSE": """ACB BCM BID BVH CTG FPT GAS GVR HDB HPG LPB MBB MSN MWG PLX POW SAB SHB SSB SSI STB TCB TPB VCB VHM VIB VIC
VJC VNM VPB VRE EIB MSB OCB VND VCI HCM VIX DXG DIG KDH NLG PDR NVL KBC SZC GMD HAH VSC PVD PVT BSR DGW FRT PNJ REE
GEX VHC ANV DBC HSG NKG DCM DPM CTD HHV VCG CII PC1 NT2 SCS VTP DGC BMP DHG IMP KDC SBT TLG VPI HDG""".split(),
    "HNX": "PVS SHS CEO MBS IDC TNG".split(),
    "UPCOM": "QNS VEA ACV CTR".split(),
}
WATCH = ["QNS", "SCS", "VEA"]

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(os.environ.get("STOCK_OUT", ROOT / "web" / "data"))


def evaluate_history(hist: list[dict], bars: dict[str, pd.DataFrame], crypto: bool = False) -> dict:
    """Chấm các khuyến nghị ĐÃ GHI (giá, cắt lỗ, mục tiêu cố định lúc ra khuyến nghị, không tính lại).
    Lệnh mua: theo dõi từ phiên T+2 (coin: phiên kế tiếp), chạm cắt lỗ / mục tiêu / hết FWD phiên.
    Ngoài ra giữ thước đo cũ: giá sau FWD phiên so với giá khuyến nghị."""
    done = []
    first = 1 if crypto else 2
    cost = S.COST_CRYPTO if crypto else S.COST_VN
    for h in hist:
        b = bars.get(h["symbol"])
        if b is None or h.get("closed"):
            if "ok" in h:
                done.append(h)
            continue
        after = b[b.index > pd.Timestamp(h["date"])]
        bullish = "MUA" in h["action"] and "TRÁNH" not in h["action"]
        if bullish and h.get("stop") and h.get("target"):
            res = None
            for k in range(first - 1, min(len(after), S.FWD)):
                lo, hi, op = float(after.low.iloc[k]), float(after.high.iloc[k]), float(after.open.iloc[k])
                if lo <= h["stop"]:
                    res = (min(op, h["stop"]), "cắt lỗ", after.index[k]); break
                if hi >= h["target"]:
                    res = (max(op, h["target"]), "chốt lời", after.index[k]); break
            if res is None and len(after) >= S.FWD:
                res = (float(after.close.iloc[S.FWD - 1]), f"hết {S.FWD} phiên", after.index[S.FWD - 1])
            if res:
                h["exit"], h["why"], h["exit_date"] = round(res[0], 6), res[1], res[2].strftime("%Y-%m-%d")
                h["result"] = round((res[0] / h["price"] - 1 - cost) * 100, 2)
                h["ok"] = h["result"] > 0
                h["closed"] = True
            else:
                h["now"] = round((float(after.close.iloc[-1]) / h["price"] - 1) * 100, 2) if len(after) else 0.0
        elif len(after) >= S.FWD:
            px = float(after.close.iloc[S.FWD - 1])
            ret = px / h["price"] - 1
            h["result"] = round(ret * 100, 2)
            h["ok"] = bool(ret > 0) if bullish else bool(ret < 0)
            h["closed"] = True
        if "ok" in h:
            done.append(h)
    by = {}
    for h in done:
        a = h["action"] if h["action"] == "THEO DÕI MUA" else ("MUA" if h["action"].startswith("MUA") else "BÁN/CHỐT")
        b = by.setdefault(a, {"n": 0, "ok": 0, "sum": 0.0})
        b["n"] += 1
        b["ok"] += h["ok"]
        b["sum"] += h["result"]
    return {k: {"n": v["n"], "win": round(v["ok"] / v["n"] * 100, 1), "avg": round(v["sum"] / v["n"], 2)} for k, v in by.items()}


def track_long(rows, closes, new_keys, demo):
    """Theo dõi lệnh SÓNG DÀI: mở khi có khuyến nghị mua mới gắn sóng dài; thoát khi giá đóng dưới MA50,
    chạm cắt lỗ 8% hoặc giữ quá 6 tháng. Có thoát thì báo điện thoại."""
    tp = OUT / "song_dai.json"
    T = json.loads(tp.read_text(encoding="utf-8")) if tp.exists() else {"open": {}, "closed": []}
    exits = []
    for sym, o in list(T["open"].items()):
        cdf = closes.get(sym)
        if cdf is None or len(cdf) < 50 or str(cdf.index[-1].date()) <= o["date"]:
            continue
        c_, lo_ = float(cdf.close.iloc[-1]), float(cdf.low.iloc[-1])
        ma50 = float(cdf.close.tail(50).mean())
        why = ("chạm cắt lỗ 8%" if lo_ <= o["stop"] else "đóng cửa dưới MA50" if c_ < ma50
               else "giữ quá 6 tháng" if (dt.date.today() - dt.date.fromisoformat(o["date"])).days > 183 else None)
        if why:
            px = o["stop"] if why == "chạm cắt lỗ 8%" else c_
            ret = round((px / o["entry"] - 1) * 100 - 0.4, 1)
            T["closed"].append({**o, "symbol": sym, "exit_date": str(cdf.index[-1].date()), "exit": px, "why": why, "ret": ret})
            del T["open"][sym]
            exits.append(f"{sym}: BÁN (sóng dài) giá {px:g}, {why} (MA50 {ma50:.2f}). Mua {o['date']} giá {o['entry']:g}, kết quả {ret:+.1f}% sau phí.")
    for r in rows:
        if r.get("wave") == "dai" and (r["symbol"], r["date"]) in new_keys and r["symbol"] not in T["open"]:
            T["open"][r["symbol"]] = {"date": r["date"], "entry": r["price"], "stop": r["levels"]["long"]["stop"]}
    T["closed"] = T["closed"][-200:]
    tp.write_text(S.jdumps(T, indent=0), encoding="utf-8")
    if exits and not demo:
        import notify
        notify.send(f"Cổ phiếu VN: thoát {len(exits)} lệnh sóng dài", "\n".join(exits[:15]) + "\nChỉ tham khảo.", 4, "https://cindysalon.at/stock/", ["chart_with_downwards_trend"])
    print(f"Sóng dài: đang theo dõi {len(T['open'])}, thoát hôm nay {len(exits)}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--demo", action="store_true")
    ap.add_argument("--limit", type=int, default=0)
    a = ap.parse_args()
    (OUT / "ohlc").mkdir(parents=True, exist_ok=True)

    core = [(s, ex) for ex, lst in UNIVERSE.items() for s in lst]
    if a.limit:
        core = core[: a.limit]
    core_set = {s for s, _ in core}
    errors = []

    def load(s, days):
        df = fetch.demo_ohlc(s) if a.demo else fetch.get_ohlc(s, days=days)
        dv = fetch.demo_dividends(s) if a.demo else fetch.get_dividends(s)
        if not a.demo:
            time.sleep(0.3)
        return S.enrich(df), dv

    # 1) rổ lõi thanh khoản cao, ~12 năm: dùng để kiểm định thống kê
    frames, divs = {}, {}
    with ThreadPoolExecutor(max_workers=1 if a.demo else 4) as ex_:
        futs = {ex_.submit(load, s, 4200): (s, ex) for s, ex in core}
        for f in as_completed(futs):
            s, ex = futs[f]
            try:
                frames[s], divs[s] = f.result()[0], f.result()[1]
            except Exception as e:
                errors.append(f"{s}: {e}")
    frames = {s: (frames[s], ex) for s, ex in core if s in frames}
    print(f"Rổ lõi: {len(frames)}/{len(core)} mã")
    stats = S.pattern_stats([f for f, _ in frames.values()])
    try:
        idx = None if a.demo else fetch.get_ohlc("VNINDEX", 800)
    except Exception as e:
        idx = None
        print("VNINDEX lỗi:", e)
    MK = S.market_ctx([f for f, _ in frames.values()], idx)
    print("Thời tiết thị trường:", MK["text"])
    today = dt.date.today()
    rows = []
    PERF = S.PerfTracker()
    closes = {}

    def finish(s, ex, df, dv):
        d = S.decide(s, df, stats, dv, today, ctx={"A1": MK["A1"], "A3": MK["A3"], "rs120": S.rs_of(df, MK),
                                                 "br50": MK["br50"], "low20": MK["low20"], "idx200": MK["dma200"] > 0})
        d.update(exchange=ex, tv=f"{ex}:{s}", watch=s in WATCH, core=s in core_set)
        cp = S.chart_payload(df)
        cp["info"] = {k: d[k] for k in ("reasons", "levels", "dividends", "trades", "phist", "years", "plain")}
        PERF.add(df, d["trades"])
        for k_ in ("trades", "phist", "forming", "plain"):
            d.pop(k_, None)
        (OUT / "ohlc" / f"{s}.json").write_text(S.jdumps(cp, separators=(",", ":")), encoding="utf-8")
        if not a.demo:
            try:
                (OUT / "h1").mkdir(exist_ok=True)
                (OUT / "h1" / f"{s}.json").write_text(json.dumps(fetch.get_h1(s), separators=(",", ":")), encoding="utf-8")
            except Exception as e:
                print(f"{s} H1 lỗi: {e}")
        closes[s] = df.set_index("time")[["open", "high", "low", "close"]].tail(80)
        d["reasons"] = []  # bài phân tích đầy đủ nằm trong ohlc/{mã}.json cho file danh sách nhẹ
        d["dividends"] = d["dividends"][:1]
        rows.append(d)

    core_from = min(df.time.iloc[0] for df, _ in frames.values()).strftime("%Y-%m-%d") if frames else None
    core_years = round(float(pd.Series([(df.time.iloc[-1] - df.time.iloc[0]).days / 365.25 for df, _ in frames.values()]).median()), 1) if frames else 0
    core_ok = len(frames)
    for s, (df, ex) in frames.items():
        finish(s, ex, df, divs.get(s, []))
    frames.clear()

    # 2) toàn bộ thị trường, ~18 tháng: chỉ để ra phân tích hôm nay
    if not a.demo and not a.limit:
        try:
            listing = fetch.get_listing()
        except Exception as e:
            listing = []
            errors.append(f"listing: {e}")
        rest = [(s, ex) for s, ex in listing if s not in core_set]
        print(f"Toàn thị trường: thêm {len(rest)} mã")
        with ThreadPoolExecutor(max_workers=4) as ex_:
            futs = {ex_.submit(load, s, 560): (s, ex) for s, ex in rest}
            for i, f in enumerate(as_completed(futs)):
                s, ex = futs[f]
                try:
                    df, dv = f.result()
                    finish(s, ex, df, dv)
                except Exception as e:
                    errors.append(f"{s}: {e}")
                if i % 100 == 0:
                    print(f"  {i}/{len(rest)}")
    syms = core + ([] if a.demo or a.limit else rest)
    rows.sort(key=lambda r: r["score"], reverse=True)
    keep = {r["symbol"] for r in rows}
    for p in (OUT / "ohlc").glob("*.json"):
        if p.stem not in keep and not a.limit:
            p.unlink()

    # nhật ký tín hiệu để đo tỷ lệ đúng thực tế theo thời gian
    hp = OUT / "history.json"
    hist = json.loads(hp.read_text(encoding="utf-8")) if hp.exists() else []
    seen = {(h["symbol"], h["date"]) for h in hist}
    recent = {}  # không ghi lại cùng một khuyến nghị cho cùng mã trong vòng FWD ngày
    for h in hist:
        recent[(h["symbol"], h["action"])] = max(recent.get((h["symbol"], h["action"]), ""), h["date"])
    cutoff = (dt.date.today() - dt.timedelta(days=S.FWD * 7 // 5)).isoformat()
    byday = {(r["symbol"], r["date"]): r for r in rows}
    for h in hist:  # bổ sung cắt lỗ/mục tiêu cho khuyến nghị ghi cùng phiên bởi bản cũ (cùng dữ liệu, không phải tính lại)
        r = byday.get((h["symbol"], h["date"]))
        if r and not h.get("stop") and r.get("levels"):
            h["stop"], h["target"] = r["levels"].get("stop"), r["levels"].get("target")
    n_before = len(hist)
    for r in rows:
        if r["action"] in ("MUA", "MUA THĂM DÒ", "MUA KHI ĐIỀU CHỈNH", "THEO DÕI MUA", "BÁN / TRÁNH MUA", "CHỐT LỜI MỘT PHẦN", "THEO DÕI BÁN", "KHUYẾN NGHỊ MUA", "KHUYẾN NGHỊ BÁN") and (r["symbol"], r["date"]) not in seen \
                and recent.get((r["symbol"], r["action"]), "") < cutoff:
            L = r.get("levels") or {}
            hist.append({"symbol": r["symbol"], "date": r["date"], "price": r["price"], "action": r["action"],
                         "patterns": [p["k"] for p in r["patterns"]],
                         "stop": L.get("stop"), "target": L.get("target"), "logged": dt.datetime.now().strftime("%Y-%m-%d %H:%M")})
    new_recs = [h for h in hist[n_before:] if h["action"] in ("MUA", "MUA THĂM DÒ", "MUA KHI ĐIỀU CHỈNH", "BÁN / TRÁNH MUA", "CHỐT LỜI MỘT PHẦN")]  # khuyến nghị có lãi sau phí (sao = thắng >= 70%)
    if new_recs and not a.demo:
        import notify
        lines = []
        for h in new_recs[:15]:
            st_, tg_ = h.get("stop"), h.get("target")
            buy_ = "MUA" in h["action"] and "TRÁNH" not in h["action"]
            extra = (f" | cắt lỗ {st_:g} | mục tiêu {tg_:g}" if buy_ else f" | thoát hàng nếu đang giữ, sai nếu vượt {st_:g} | có thể về {tg_:g}") if st_ and tg_ else ""
            rr_ = byday.get((h['symbol'], h['date']), {})
            if buy_ and rr_.get("wave") == "dai" and (rr_.get("levels") or {}).get("long"):
                extra += f" | SÓNG DÀI: cắt lỗ 8% {rr_['levels']['long']['stop']:g}, bán khi đóng dưới MA50"
            elif buy_ and rr_.get("wave") == "ngan":
                extra += " | sóng ngắn 2-3 tuần"
            lines.append(f"{'★ ' if rr_.get('star') else ''}{h['symbol']}: {h['action']} giá {h['price']:g}{extra}")
        if len(new_recs) > 15:
            lines.append(f"... và {len(new_recs) - 15} mã khác")
        lines.append("Chỉ tham khảo. Xem hiệu suất thực tế ở tab Thống kê trước khi vào lệnh.")
        lines.insert(0, MK["text"][:160])
        notify.send(f"Cổ phiếu VN: {len(new_recs)} khuyến nghị mới", "\n".join(lines), 4, "https://cindysalon.at/stock/", ["bell"])
    track_long(rows, closes, {(h["symbol"], h["date"]) for h in new_recs}, a.demo)
    live = evaluate_history(hist, closes)
    hp.write_text(S.jdumps(hist, indent=0), encoding="utf-8")

    meta = {"generated": dt.datetime.now().strftime("%Y-%m-%d %H:%M"), "demo": a.demo, "fwd": S.FWD,
            "universe": len(syms), "ok": len(rows), "core": core_ok, "n_errors": len(errors), "errors": errors[:30],
            "from": core_from, "years_median": core_years,
            "stats": stats, "live": live, "journal": len(hist), "perf": PERF.summary(),
            "market": {k: v for k, v in MK.items() if not k.startswith("_")}}
    (OUT / "signals.json").write_text(S.jdumps({"meta": meta, "rows": rows}, separators=(",", ":")), encoding="utf-8")
    print(f"Xong: {len(rows)} mã, {len(errors)} lỗi → {OUT / 'signals.json'}")


if __name__ == "__main__":
    main()
