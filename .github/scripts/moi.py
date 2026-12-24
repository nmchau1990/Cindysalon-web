"""Tab "Kieu moi" cua cindysalon.at/bongda: chon keo theo GIA. So ty le Fortuna (odds.json cung ngay) voi gia Pinnacle lay tu The Odds API (co ma ODDS_API_KEY).
xac suat that = gia Pinnacle bo phan loi nha cai (cach luy thua); gia tri = ty le Fortuna x xac suat that - 1. Ghi bongda/moi.json. Khong dang nhap, khong dat cuoc.
Khong bao gio in URL co ma ra log."""
import json, os, re, sys, time, math, difflib, unicodedata, calendar, statistics, urllib.request, urllib.parse, datetime as dt, zoneinfo
Z = zoneinfo.ZoneInfo('Europe/Prague'); U = dt.timezone.utc; F = 'bongda/moi.json'
MIN_ODD, MIN_P, GOOD, FLOOR, CEIL, NMAX, NMIN = 1.49, .5, -.01, -.06, .12, 10, 5
SP = {'Fotbal': ('Soccer', 'Bóng đá'), 'Basketbal': ('Basketball', 'Bóng rổ'), 'Hokej': ('Ice Hockey', 'Khúc côn cầu'), 'Americký fotbal': ('American Football', 'Bóng bầu dục Mỹ'), 'Tenis': ('Tennis', 'Quần vợt'), 'Házená': ('Handball', 'Bóng ném')}
MK = {'Fotbal': 'h2h,spreads,totals', 'Basketbal': 'h2h,spreads,totals', 'Americký fotbal': 'h2h,spreads,totals', 'Hokej': 'h2h', 'Tenis': 'h2h', 'Házená': 'h2h'}
ALIAS = {'mnichov': 'munchen', 'munich': 'munchen', 'norimberk': 'nurnberg', 'nuremberg': 'nurnberg', 'milano': 'milan', 'lisabon': 'lisbon', 'warszawa': 'warsaw', 'praha': 'prague', 'wien': 'vienna', 'beograd': 'belgrade', 'zvezda': 'zvezda', 'utd': 'united', 'athl': 'athletic', 'la': 'los', 'ny': 'york', 'st': 'saint', 'koln': 'cologne', 'sevilla': 'sevilla'}
GEN = {'fc', 'bc', 'fk', 'sk', 'hc', 'cf', 'sc', 'ac', 'bk', 'kk', 'ec', 'ehc', 'ev', 'club', 'cd', 'as', 'afc', 'bbc', 'de', 'the', 'sv', 'ssc', 'us', 'if', 'ff', 'tsg', 'vfl', 'vfb', '1'}
def norm(s):
    s = unicodedata.normalize('NFKD', re.sub(r'\([^)]*\)', ' ', s).replace('ø', 'o').replace('ł', 'l')).encode('ascii', 'ignore').decode().lower()
    t = [ALIAS.get(x, x) for x in re.findall(r'[a-z0-9]+', s)]; return [x for x in t if x not in GEN] or t
def tok(a, b):
    if a == b: return 1
    k = min(len(a), len(b))
    if a.startswith(b) or b.startswith(a): return .9 if k >= 3 else .5
    r = difflib.SequenceMatcher(None, a, b).ratio(); return r if r >= .7 else 0
def sim(a, b):
    a, b = norm(a), norm(b); s, l = sorted((a, b), key=len)
    return sum(len(x) * max(tok(x, y) for y in l) for x in s) / sum(map(len, s)) * (1 if len(s) == len(l) else .95)
def T(s): return dt.datetime.fromisoformat(s.replace('Z', '+00:00'))
def power(o):
    q = [1 / x for x in o]; lo, hi = .3, 4
    for _ in range(60):
        k = (lo + hi) / 2
        if sum(x ** k for x in q) > 1: lo = k
        else: hi = k
    return [x ** k for x in q]
def line(n):
    m = re.search(r'([+-]?\d+(?:\.\d+)?)\)?$', n); return float(m[1]) if m else None
# cac cua Fortuna cung luat voi nguon gia: (loai, ben, muc, ty le, ten muc, ten cua, tinh hiep phu)
def fcands(m):
    s = m['sport']; ot = s in ('Basketbal', 'Americký fotbal')
    for name, gs in m['markets'].items():
        inc = 'prodloužen' in name or 'rozhodnutí' in name
        for g in gs:
            od = [x[1] for x in g]; k = None
            if len(g) == 3 and name == 'Výsledek zápasu' and not ot and s != 'Tenis': k = [('h3', 'home', None), ('h3', 'draw', None), ('h3', 'away', None)]
            elif len(g) == 2 and name.startswith('Vítěz zápasu') and (inc or s == 'Tenis'): k = [('h2', 'home', None), ('h2', 'away', None)]
            elif len(g) == 2 and s in ('Fotbal', 'Basketbal', 'Americký fotbal') and inc == ot:
                a, b = line(g[0][0]), line(g[1][0])
                if a is None or b is None: continue
                if name in ('Handicap v zápasu', 'Handicap v zápasu (včetně prodloužení)', 'Handicap včetně prodloužení') and a == -b: k = [('hc', 'home', a), ('hc', 'away', b)]
                elif name.startswith(('Počet gólů v zápasu', 'Počet bodů')) and a == b and g[0][0].startswith('Méně'): k = [('to', 'under', a), ('to', 'over', b)]
            if k and all(x[2] is None or x[2] * 2 == int(x[2] * 2) for x in k):
                for (kind, side, ln), (cn, o) in zip(k, g):
                    if side != 'draw': yield dict(kind=kind, side=side, line=ln, o=o, all=[o] + [z for z in od if z is not o], mk=name, cn=cn, ot=inc or None)
# xac suat that cua moi cua tu cac nha cai trong mot tran cua The Odds API
def fair(ev, now):
    got = {}
    for b in ev.get('bookmakers', []):
        for m in b.get('markets', []):
            up = m.get('last_update') or b.get('last_update')
            if up and (now - T(up)).total_seconds() > 6 * 3600: continue
            O = m['outcomes']; side = lambda n: 'home' if n == ev['home_team'] else 'away' if n == ev['away_team'] else 'draw' if n == 'Draw' else n.lower()
            if any(x['price'] <= 1 for x in O) or sum(1 / x['price'] for x in O) <= 1: continue
            if m['key'] == 'h2h' and len(O) in (2, 3): kind, ks = f'h{len(O)}', [(side(x['name']), None) for x in O]
            elif m['key'] in ('spreads', 'totals') and len(O) == 2: kind, ks = {'spreads': 'hc', 'totals': 'to'}[m['key']], [(side(x['name']), x.get('point')) for x in O]
            else: continue
            for (sd, pt), p, x in zip(ks, power([x['price'] for x in O]), O): got.setdefault((kind, sd, pt), {})[b['key']] = (p, x['price'])
    out = {}
    for k, d in got.items():
        if 'pinnacle' in d: out[k] = (*d['pinnacle'], 'Pinnacle')
        elif len(d) >= 5: p = statistics.median(v[0] for v in d.values()); out[k] = (p, statistics.median(v[1] for v in d.values()), f'trung vị {len(d)} nhà cái')
    return out
def pair(m, evs):
    h, a = m['match'].split(' - ', 1); t = T(m['utc']); c = []
    for e in evs:
        gap = abs((T(e['commence_time']) - t).total_seconds()) / 60
        if gap > 40: continue
        u, v = sim(h, e['home_team']), sim(a, e['away_team'])
        if (min(u, v) >= .45 and (u + v) / 2 >= .68) or (gap <= 10 and max(u, v) >= .9 and min(u, v) >= .3): c.append((u + v, e['id'], e))
    c.sort(key=lambda x: x[:2], reverse=True)
    return c[0][2] if c and (len(c) == 1 or c[0][0] - c[1][0] >= .15) else None
def text(m, c):
    h, a = m['match'].split(' - ', 1); t = h if c['side'] == 'home' else a; ln = c['line']; f = lambda x: f'{x:+g}'
    un = {'Fotbal': 'bàn', 'Basketbal': 'điểm', 'Americký fotbal': 'điểm'}.get(m['sport'], '')
    s = f'{t} thắng' if c['kind'] in ('h2', 'h3') else f'{t} chấp {f(ln)}' if c['kind'] == 'hc' else f"{'Tài' if c['side'] == 'over' else 'Xỉu'} {ln:g} {un}"
    if c['kind'] in ('hc', 'to') and ln == int(ln): s += ' (đúng mức: hoàn tiền)'
    return s + (' (gồm hiệp phụ)' if c['ot'] and m['sport'] != 'Tenis' else ' (60 phút, hòa là trượt)' if m['sport'] in ('Hokej', 'Házená') else '')
def rule(c):
    r = {'t': c['side'], 'line': c['line']} if c['kind'] == 'to' else {'t': 'hcap', 'side': c['side'], 'line': c['line']} if c['kind'] == 'hc' else {'t': 'win', 'side': c['side']}
    return {**r, 'ot': True} if c['ot'] else r
def feed(o, ev):
    for path, L in o.get('espn', {}).items():
        for i, t, h, a, *_ in L:
            if abs((T(t) - T(ev['commence_time'])).total_seconds()) <= 1200 and sim(h, ev['home_team']) >= .7 and sim(a, ev['away_team']) >= .7: return dict(src='espn', path=path, id=i)
    for c, t, h, a in o.get('euroleague', {}).get('games', []):
        if abs((T(t) - T(ev['commence_time'])).total_seconds()) <= 1200 and sim(h, ev['home_team']) >= .7 and sim(a, ev['away_team']) >= .7: return dict(src='el', season=o['euroleague']['season'], id=c)
def judge(r, h, a):
    d = a - h if r.get('side') == 'away' else h - a; t = h + a
    x = t - r['line'] if r['t'] == 'over' else r['line'] - t if r['t'] == 'under' else d + r['line'] if r['t'] == 'hcap' else (d or -1)
    return 'win' if x > 0 else 'loss' if x < 0 else 'void'
def grade(p, day, get, cache):
    f, r = p.get('feed'), p.get('rule')
    if not f or not r: return
    if f['src'] == 'espn':
        k = f"https://site.api.espn.com/apis/site/v2/sports/{f['path']}/scoreboard?dates={day.replace('-', '')}&limit=400"
        if k not in cache: cache[k] = get(k)
        e = next((x for x in (cache[k] or {}).get('events', []) if str(x['id']) == str(f['id'])), None)
        if not e: return
        c = e['competitions'][0]; s = c.get('status') or e['status']
        if s['type'].get('name') in ('STATUS_POSTPONED', 'STATUS_CANCELED'): return 'void', 'hoãn'
        if not s['type'].get('completed'): return
        g = {x['homeAway']: int(float(x['score'])) for x in c['competitors']}; h, a = g['home'], g['away']
        reg = {'soccer': 2, 'hockey': 3}.get(f['path'].split('/')[0], 4)
        if s.get('period', reg) > reg and not r.get('ot'):
            if reg == 3 and r['t'] in ('win', 'hcap'): return judge(r, 0, 0), f'{h}-{a} (hiệp phụ)'
            return
        return judge(r, h, a), f'{h}-{a}'
    j = get(f"https://live.euroleague.net/api/Header?gamecode={f['id']}&seasoncode={f['season']}")
    if not j or j.get('Live') or not j.get('ScoreA'): return
    h, a = int(j['ScoreA']), int(j['ScoreB'])
    if h == a or int((j.get('GameTime') or '0').split(':')[0] or 0) < 40: return
    return judge(r, h, a), f'{h}-{a}'
def run(o, old, api, get, reread, now):
    D = o['date']; hist = old.get('history', []); cache = {}
    if old.get('picks') and old.get('date') and old['date'] < D and not any(h['date'] == old['date'] for h in hist):
        hist.append(dict(date=old['date'], picks=[{**{k: v for k, v in p.items() if k != 'live'}, 'odds': p['market'][0], 'result': 'pending', 'score': ''} for p in old['picks']]))
    for h in hist:
        if (dt.date.fromisoformat(D) - dt.date.fromisoformat(h['date'])).days > 6: continue
        for p in h['picks']:
            if p['result'] == 'pending':
                try: g = grade(p, h['date'], get, cache)
                except Exception as e: print('cham loi', p['id'], str(e)[:80]); g = None
                if g: p['result'], p['score'] = g
    sports, hd = api('sports', {}); rem = int(float(hd.get('x-requests-remaining', 0)))
    day = dt.date.fromisoformat(D); left = calendar.monthrange(day.year, day.month)[1] - day.day + 1; budget = min(rem // left, 45); print('con', rem, 'luot, hom nay dung toi da', budget)
    # tran khong co tren ESPN: hoi ty so The Odds API (2 luot moi giai), chi keo hom qua va hom kia, toi da 4 giai
    wait = [p for h in hist if 0 < (day - dt.date.fromisoformat(h['date'])).days <= 2 for p in h['picks'] if p['result'] == 'pending' and p.get('ev')]; used = 0
    for k in sorted({p['ev'][0] for p in wait})[:4]:
        if used + 2 > budget: break
        try: sc, _ = api(f'sports/{k}/scores', dict(daysFrom=3)); used += 2
        except Exception as e: print('ty so', k, str(e)[:60]); continue
        for p in wait:
            e = next((e for e in sc if p['ev'] == [k, e['id']] and e.get('completed') and e.get('scores')), None)
            if not e: continue
            try: g = {x['name']: int(x['score']) for x in e['scores']}; h, a = g[e['home_team']], g[e['away_team']]
            except Exception: continue
            if p['sport'] == 'Khúc côn cầu' and abs(h - a) < 2 and not p['rule0'].get('ot'): continue # co the da co hiep phu
            p['result'], p['score'] = judge(p['rule0'], h, a), f'{h}-{a}'
    ms = [m for m in o['matches'] if m['sport'] in SP and ' - ' in m['match'] and T(m['utc']) > now + dt.timedelta(minutes=30)]; todo = []
    grp = {v[0]: k for k, v in SP.items()}; hi = max((m['utc'] for m in ms), default=None)
    for s in sports:
        if not s.get('active') or s.get('has_outrights') or s['group'] not in grp: continue
        fs = grp[s['group']]; mine = [m for m in ms if m['sport'] == fs]
        if not mine: continue
        try: evs, _ = api(f"sports/{s['key']}/events", dict(commenceTimeFrom=now.strftime('%Y-%m-%dT%H:%M:%SZ'), commenceTimeTo=(T(hi) + dt.timedelta(hours=1)).strftime('%Y-%m-%dT%H:%M:%SZ')))
        except Exception as e: print('events', s['key'], str(e)[:80]); continue
        pr = {e['id']: m for m in mine if (e := pair(m, evs))}
        if pr: todo.append((len(pr), s['key'], s['title'], fs, pr, MK[fs]))
    todo.sort(key=lambda x: (-x[0] / (x[5].count(',') + 1) ** .5, x[1])); C = []; log = []
    for n, key, title, fs, pr, mk in todo:
        cost = mk.count(',') + 1
        if used + cost > budget: continue
        try: evs, _ = api(f'sports/{key}/odds', dict(regions='eu', markets=mk, oddsFormat='decimal', dateFormat='iso', eventIds=','.join(pr)))
        except Exception as e: print('odds', key, str(e)[:80]); continue
        used += cost; k = 0
        for e in evs:
            if e['id'] not in pr: continue
            m = pr[e['id']]; f = fair(e, now); cs = [(c, *f[c['kind'], c['side'], c['line']]) for c in fcands(m) if (c['kind'], c['side'], c['line']) in f]
            w = [(c, p) for c, p, *_ in cs if c['kind'] in ('h2', 'h3')]
            if any(abs((1 / c['o']) / sum(1 / x for x in c['all']) - p) > .1 for c, p in w): print('lech, bo', m['match'], '|', e['home_team'], e['away_team']); continue
            for c, p, ref, src in cs:
                k += 1; v = c['o'] * p - 1
                if c['o'] >= MIN_ODD and p >= MIN_P and FLOOR <= v <= CEIL: C.append(dict(c=c, p=p, ref=ref, src=src, v=v, m=m, e=e, title=title, key=key))
        log.append(f'{title} {n} trận')
        print(key, 'tran', n, 'cua so duoc', k)
    C.sort(key=lambda x: -x['v']); top = {}
    for x in C: top.setdefault(x['m']['u'], []).append(x)
    if reread: # doc lai ty le Fortuna cua cac tran dung dau, vi ty le dem qua co the da doi
        for u in list(top)[:14]:
            mk = reread(top[u][0]['m'])
            if mk is None: continue
            new = {(c['kind'], c['side'], c['line']): c for c in fcands({**top[u][0]['m'], 'markets': mk})}; keep = []
            for x in top[u]:
                c = new.get((x['c']['kind'], x['c']['side'], x['c']['line']))
                if c: x['c'] = c; x['v'] = c['o'] * x['p'] - 1
                if c and c['o'] >= MIN_ODD and FLOOR <= x['v'] <= CEIL: keep.append(x)
            top[u] = keep
    best = sorted((max(v, key=lambda x: x['v']) for v in list(top.values())[:14 if reread else None] if v), key=lambda x: -x['v'])
    good = [x for x in best if x['v'] >= GOOD][:NMAX]; sel = good + [x for x in best if x['v'] < GOOD][:max(0, NMIN - len(good))]; P = []
    for x in sel:
        m, c, t = x['m'], x['c'], T(x['m']['utc']).astimezone(Z); h, a = m['match'].split(' - ', 1)
        cz = re.sub(r'^1(?=$| )', h, re.sub(r'^2(?=$| )', a, c['cn'])) if c['kind'] in ('h2', 'h3', 'hc') else c['cn']
        p = dict(id='n-' + re.sub(r'[^a-z0-9]+', '-', ' '.join(norm(m['match']))) + f"-{c['kind']}", time=t.strftime('%H:%M') + ('' if t.date() == day else ' (mai)'), sport=SP[m['sport']][1], league=x['title'], match=f'{h} – {a}', selection=text(m, c), market=c['all'],
                 fair=round(x['p'], 4), value=round(x['v'], 4), min=math.ceil(100 / x['p'] - 1e-9) / 100, ref=round(x['ref'], 2), src=x['src'], grade='T' if x['v'] >= 0 else 'S' if x['v'] >= GOOD else 'K', bet=dict(u=m['u'], cz=f"{c['mk']} → {cz}"))
        fd = feed(o, x['e'])
        if fd: p['feed'], p['rule'] = fd, rule(c)
        else: p['rule0'], p['ev'] = rule(c), [x['key'], x['e']['id']]
        P.append(p)
    msg = '' if P else ('Hôm nay không có trận nào so được giá.' if not C else 'Hôm nay không có kèo nào giá đủ tốt.')
    return dict(date=D, updated=now.astimezone(Z).strftime('%H:%M %d.%m.%Y'), status='ok', message=msg, compared=log, used=used, left=rem - used, picks=P, history=hist)
def main():
    now = dt.datetime.now(U); key = os.environ.get('ODDS_API_KEY', '').strip(); old = json.load(open(F)) if os.path.exists(F) else {'picks': [], 'history': []}
    save = lambda d: json.dump(d, open(F, 'w'), ensure_ascii=False, indent=1)
    if not key:
        print('chua co ODDS_API_KEY')
        if old.get('status') != 'nokey' and not old.get('picks'): save({**old, 'status': 'nokey', 'message': 'Đang chờ mã The Odds API để có giá so sánh.'})
        return
    o = json.load(open('odds.json')); D = now.astimezone(Z).strftime('%F')
    if o['date'] != D: sys.exit('odds.json khong phai hom nay')
    if old.get('date') == D and old.get('status') == 'ok' and old.get('picks') and not os.environ.get('LAI'): print('hom nay da co'); return
    def api(path, q):
        time.sleep(1.1)
        try:
            with urllib.request.urlopen('https://api.the-odds-api.com/v4/' + path + '?' + urllib.parse.urlencode({**q, 'apiKey': key}), timeout=40) as r: return json.load(r), {k.lower(): v for k, v in r.headers.items()}
        except urllib.error.HTTPError as e: raise RuntimeError(f'HTTP {e.code}') from None
        except Exception as e: raise RuntimeError(type(e).__name__) from None
    def get(u):
        with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=40) as r: return json.load(r)
    def go(reread):
        try: save(run(o, old, api, get, reread, now))
        except RuntimeError as e:
            m = 'Mã The Odds API không đúng.' if '401' in str(e) else 'Chưa lấy được giá so sánh.'; save({**old, 'status': 'error', 'message': m}); print(m, e)
    if not any(m.get('id') for m in o['matches']): return go(None)
    from playwright.sync_api import sync_playwright
    sys.path.insert(0, os.path.dirname(__file__)); from chung import keep, outs
    with sync_playwright() as p:
        b = p.chromium.launch(); g = b.new_context(locale='cs-CZ', timezone_id='Europe/Prague').new_page(); ok = g.goto('https://www.ifortuna.cz/sazeni', timeout=60000).status == 200
        def reread(m):
            time.sleep(20)  # dung Crawl-delay cua Fortuna
            try: s, t = g.evaluate("async u=>{const r=await fetch(u);return [r.status,await r.text()]}", f"https://api.ifortuna.cz/offer/markets/api/v1_0/fixture/{m['id']}/markets")
            except Exception: return None
            return outs(json.loads(t)) if s == 200 else None
        go(reread if ok else None); b.close()
if __name__ == '__main__': main()
