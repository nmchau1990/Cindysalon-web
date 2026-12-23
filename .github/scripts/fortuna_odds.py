"""Lay ty le cong khai tren ifortuna.cz cho cindysalon.at/bongda. Chi doc, khong dang nhap, khong dat cuoc.
Nghi 20 giay giua moi lan doc (dung Crawl-delay trong robots.txt cua Fortuna), doc du moi tran (tru bong ban), giai lon truoc phong khi het gio.
Ghi odds.json o thu muc goc (workflow day vao nhanh tam), KHONG dua len web. Bi chan hoac thieu du lieu thi thoat loi."""
import json, os, re, sys, time, datetime as dt, zoneinfo, collections, urllib.request
from playwright.sync_api import sync_playwright
Z = zoneinfo.ZoneInfo('Europe/Prague'); now = dt.datetime.now(Z)
end = (now + dt.timedelta(days=1)).replace(hour=6, minute=0, second=0, microsecond=0)
DELAY = 20
stop = now + dt.timedelta(minutes=float(os.environ['MINUTES'])) if os.environ.get('MINUTES') else now.replace(hour=8, minute=15, second=0)
if (stop - now).total_seconds() < 180: sys.exit('Qua gio, khong chay')
SPORTS = ('Fotbal', 'Basketbal', 'Hokej', 'Házená', 'Tenis', 'Šipky', 'Volejbal', 'Americký fotbal', 'Baseball')
NIGHT = ('USA', 'Kanada', 'Mexiko', 'Brazílie', 'Argentina', 'Kolumbie', 'Chile', 'Ekvádor', 'Peru', 'Uruguay', 'Mezinárodní', 'Svět', 'ATP', 'WTA')
TOP = re.compile(r'NBA$|NHL$|NFL$|MLB$|Euroliga|Eurocup|Liga Mistrů|Evropská liga|Konferenční|PDC|^(ATP|WTA)|Mistrovství|^(Anglie|Španělsko|Itálie|Německo|Francie|Česko) – 1\.', re.I)
LOW = re.compile(r'MHL|ITF|UTR|RHL|Liga Pro|– [3-9]\.', re.I)
def so(n): return SPORTS.index(n) if n in SPORTS else len(SPORTS)
def rank(c): return 9 if LOW.search(c) else 0 if TOP.search(c) else 2 if 'ženy' in c.lower() or re.search(r'– 2\.', c) else 1
W, A = 'https://www.ifortuna.cz/', 'https://api.ifortuna.cz/offer/'
SKIP_SPORT = ('esport', 'duel', 'specialni', 'politika', 'spolec')
SKIP_COMP = ('efotbal', 'esport', 'e-sport', 'virtu', 'cyber', 'simul', 'u19', 'u20', 'u21', 'u23', 'přátel', 'rezerv', 'junior')
KEEP = ('Výsledek zápasu', 'Vítěz zápasu', 'Handicap', 'Počet gólů v zápasu', 'Počet bodů', 'Počet gemů', 'Počet gamů', 'Počet setů',
        'Počet legů', 'Každý z týmů dá gól')
DROP = ('poločas', 'čtvrtin', 'třetin', 'hráč', ' setu', 'dvojtip', ' a počet', 'nebo ', 'minut', 'rohů', 'karet', 'střel', 'náskok', 'inning')
def keep(n): return n.startswith(KEEP) and not any(d in n for d in DROP)
matches = {}; errs = []
def get(u):
    with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=40) as r: return json.load(r)
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_context(locale='cs-CZ', timezone_id='Europe/Prague').new_page()
    r = g.goto(W + 'sazeni', timeout=60000)
    if r.status != 200: sys.exit(f'Fortuna tra ve {r.status}')
    time.sleep(DELAY)
    def f(u):
        for lan in (1, 2):
            try: s, t = g.evaluate("async u=>{const r=await fetch(u);return [r.status,await r.text()]}", A + u); break
            except Exception as e:
                if lan == 2: raise RuntimeError(f'{str(e)[:80]} {u}')
                time.sleep(DELAY); g.goto(W + 'sazeni', timeout=60000)
            finally: time.sleep(DELAY)
        if s in (403, 429): sys.exit(f'Fortuna tu choi ({s}), dung lai')
        if s != 200: raise RuntimeError(f'{s} {u}')
        return json.loads(t)
    sports = [s for s in f('structure/api/v1_0/sports?timeFilter=all') if 'MATCHES' in s['features'] and not s['seoName'].startswith(SKIP_SPORT)]
    sports = sorted((s for s in sports if s['name'] != 'Stolní tenis'), key=lambda s: so(s['name']))
    left = lambda: (stop - dt.datetime.now(Z)).total_seconds()
    tours, total = {}, left()
    for s in sports:
        for tf in ('today', 'tomorrow'):
            if tf not in s['filters'] or left() < total * .75: continue
            try: d = f(f"structure/api/v1_0/sport/{s['id']}/tournaments?categories=true&timeFilter={tf}")
            except RuntimeError as e: errs.append(str(e)); continue
            cats = {c['id']: c['name'] for c in d.get('categories', [])}
            for t in d.get('tournaments', []):
                cat = cats.get(t.get('categoryId'), ''); comp = f"{cat} – {t['name']}"
                if any(x in comp.lower() for x in SKIP_COMP) or tf not in t.get('filters', []): continue
                tours[t['id'], tf] = (rank(comp) + 10 * (tf == 'tomorrow' and not cat.startswith(NIGHT)), so(s['name']), s['name'], comp)
    todo = sorted(tours.items(), key=lambda x: x[1][:2])
    print('giai', len(todo))
    for (tid, tf), (rk, _, sp, comp) in todo:
        if left() < total * .5: break
        try: d = f(f'structure/api/v1_0/tournament/{tid}/matches?timeFilter={tf}')
        except RuntimeError as e: errs.append(str(e)); continue
        for m in d.get('fixtures', []):
            ko = dt.datetime.fromtimestamp(m['startDatetime'] / 1000, Z)
            if m['kind'] != 'PREMATCH' or not now < ko < end or not m.get('hasMarkets'): continue
            matches[m['id']] = dict(sport=sp, comp=comp, match=m['name'], ko=ko.strftime('%d.%m. %H:%M'), utc=ko.astimezone(dt.timezone.utc).strftime('%Y-%m-%dT%H:%MZ'),
                u=f"{W}sazeni/{m['sportSeoName']}/{m['categorySeoName']}/{m['tournamentSeoName']}/{m['seoName']}?tab=offer", markets={})
    print('tran tim thay', len(matches), 'con', round(left() / 60), 'phut')
    for mid, m in matches.items():
        if left() < 60: print('het gio, dung som'); break
        try: ms = f(f'markets/api/v1_0/fixture/{mid}/markets')
        except RuntimeError as e: errs.append(str(e)); continue
        for k in ms:
            n = (k.get('marketTypeName') or k['name']).replace('\xa0', ' ').strip()
            if not keep(n): continue
            o = [[x['name'].replace('\xa0', ' ').strip(), x['odds']] for x in sorted(k['outcomes'], key=lambda x: (x['order'].get('rowOrder') or 0, x['order'].get('columnOrder') or 0)) if x.get('displayType') == 'OPEN' and x.get('odds')]
            if len(o) == len(k['outcomes']) and len(o) > 1 and (len(o) == 3 or any(1.4 <= q <= 2.3 for _, q in o)): m['markets'].setdefault(n, []).append(o)
    b.close()
ms = sorted((m for m in matches.values() if m['markets']), key=lambda m: (m['sport'], m['utc']))
espn = {}
D = now.strftime('%Y%m%d')
for path in ('soccer/all', 'basketball/nba', 'hockey/nhl'):
    try:
        ev = get(f'https://site.api.espn.com/apis/site/v2/sports/{path}/scoreboard?dates={D}&limit=400')['events']; espn[path] = []
        for e in ev:
            c = {x['homeAway']: x['team']['displayName'] for x in e['competitions'][0]['competitors']}
            espn[path].append([e['id'], e['date'], c.get('home'), c.get('away'), e.get('season', {}).get('slug')])
    except Exception as e: errs.append(f'espn {path}: {e}'[:200])
el = []
season = now.year if now.month > 7 else now.year - 1
try:
    for x in get(f'https://feeds.incrowdsports.com/provider/euroleague-feeds/v2/competitions/E/seasons/E{season}/games?limit=400')['data']:
        if now.astimezone(dt.timezone.utc).strftime('%Y-%m-%d') <= x['date'][:10] <= end.strftime('%Y-%m-%d'): el.append([x['code'], x['date'], x['home']['name'], x['away']['name']])
except Exception as e: errs.append(f'euroleague: {e}'[:200])
print('tran', len(ms), collections.Counter(m['sport'] for m in ms)); print('espn', {k: len(v) for k, v in espn.items()}, 'el', el); print('loi', len(errs), errs[:8])
if len(ms) < (10 if not os.environ.get('MINUTES') else 3): sys.exit('Qua it tran')
head = dict(date=now.strftime('%F'), generated=now.strftime('%H:%M %d.%m.%Y'), espn=espn, euroleague=dict(season=f'E{season}', games=el), errors=len(errs))
with open('odds.json', 'w') as h:
    h.write(json.dumps(head, ensure_ascii=False)[:-1] + ',\n"matches":[\n' + ',\n'.join(json.dumps(m, ensure_ascii=False) for m in ms) + '\n]}\n')
