"""Tim link tran tren livesport.cz cho cac tran trong bongda/odds.json. Chi doc trang cong khai, khong dang nhap.
Ghi bongda/livesport.json: {date, links: {duong dan tran tren Fortuna: ma tran Livesport}}. Khong chac dung tran thi bo qua."""
import json, re, sys, time, html, unicodedata, difflib, datetime as dt, zoneinfo
from playwright.sync_api import sync_playwright
Z = zoneinfo.ZoneInfo('Europe/Prague')
SP = {'Fotbal': 'fotbal', 'Basketbal': 'basketbal', 'Hokej': 'hokej', 'Lední hokej': 'hokej', 'Tenis': 'tenis', 'Házená': 'hazena', 'Volejbal': 'volejbal', 'Šipky': 'sipky',
      'Baseball': 'baseball', 'Americký fotbal': 'americky-fotbal', 'Ragby': 'ragby', 'Rugby': 'ragby', 'Snooker': 'snooker', 'Stolní tenis': 'stolni-tenis', 'Florbal': 'florbal',
      'Futsal': 'futsal', 'Badminton': 'badminton', 'Kriket': 'kriket', 'Vodní pólo': 'vodni-polo', 'Bandy': 'bandy', 'MMA': 'mma', 'Box': 'box'}
ALIAS = {'munchen': 'mnichov', 'nurnberg': 'norimberk', 'basel': 'basilej', 'leipzig': 'lipsko', 'london': 'londyn', 'wien': 'viden', 'vienna': 'viden', 'milano': 'milan', 'warszawa': 'varsava', 'beograd': 'belehrad', 'napoli': 'neapol', 'bucuresti': 'bukurest', 'strasbourg': 'strasburk', 'roma': 'rim', 'venezia': 'benatky'}
GEN = {'fc', 'bc', 'fk', 'sk', 'hc', 'cf', 'sc', 'ac', 'bk', 'kk', 'ec', 'ehc', 'ev', 'club', 'cd', 'as', 'afc', 'bbc', 'de', 'the'}
def norm(s):
    s = unicodedata.normalize('NFKD', re.sub(r'\([^)]*\)', ' ', s)).encode('ascii', 'ignore').decode().lower()
    t = [ALIAS.get(x, x) for x in re.findall(r'[a-z0-9]+', s)]; return [x for x in t if x not in GEN] or t
def tok(a, b):
    if a == b: return 1
    k = min(len(a), len(b))
    if a.startswith(b) or b.startswith(a): return .9 if k >= 3 else .5
    r = difflib.SequenceMatcher(None, a, b).ratio(); return r if r >= .7 else 0
def sim(a, b):
    a, b = norm(a), norm(b); s, l = sorted((a, b), key=len)
    w = lambda x: max(len(x), 1)
    return sum(w(x) * max(tok(x, y) for y in l) for x in s) / sum(map(w, s)) * (1 if len(s) == len(l) else .95)
o = json.load(open('bongda/odds.json')); D = dt.date.fromisoformat(o['date'])
off = (D - dt.datetime.now(Z).date()).days
if off: sys.exit('odds.json khong phai hom nay')
rows, bad = {}, []
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_context(locale='cs-CZ', timezone_id='Europe/Prague').new_page()
    for s in sorted({m['sport'] for m in o['matches']}):
        if s not in SP: bad.append(s); continue
        rows[s] = []
        for d in (0, 1):
            r = g.goto(f"https://m.livesport.cz/{'' if SP[s] == 'fotbal' else SP[s] + '/'}" + ('?d=1' if d else ''), wait_until='domcontentloaded', timeout=60000)
            if r.status in (403, 429): sys.exit(f'Livesport tu choi ({r.status}), dung lai')
            if r.status != 200: bad.append(f'{s} {r.status}'); continue
            h = r.text().split('id="score-data"', 1)[-1]
            for t, n, i in re.findall(r'<span[^>]*>(.*?)</span>(.*?)<a href="/zapas/(\w{8})/', h, re.S):
                n = html.unescape(re.sub(r'<[^>]+>', '', n)).strip(); t = re.match(r'\d\d:\d\d', t)
                if n.count(' - ') >= 1: rows[s].append((t and f"{D + dt.timedelta(days=d)} {t[0]}", *n.split(' - ', 1), i))
            time.sleep(5)  # dung nhip robots.txt cua Livesport
    links, miss = {}, []
    for m in o['matches']:
        if ' - ' not in m['match'] or m['sport'] not in rows: continue
        h, a = m['match'].split(' - ', 1); c, one = [], []
        T = dt.datetime.strptime(m['utc'], '%Y-%m-%dT%H:%MZ').replace(tzinfo=dt.timezone.utc).astimezone(Z).replace(tzinfo=None)
        for t, x, y, i in rows[m['sport']]:
            gap = abs((dt.datetime.fromisoformat(t) - T).total_seconds()) / 60 if t else None
            if gap is not None and gap > 45: continue
            u, v = sim(h, x), sim(a, y); q = (u + v) / 2
            if (min(u, v) >= .45 and q >= .68) if gap is not None and gap <= 15 else (min(u, v) >= .7): c.append((q, i, f'{x} - {y}'))
            elif gap == 0 and max(u, v) >= .9 and not (x + y).count('Ž'): one.append((q, i, f'{x} - {y}'))  # dung gio, mot doi khop chac
        if not c and len(one) == 1: c = one
        c.sort(reverse=True)
        if c and (len(c) == 1 or c[0][1] == c[1][1] or c[0][0] - c[1][0] >= .1): links[m['u'].split('?')[0].replace('https://www.ifortuna.cz', '')] = c[0][1]; m['_'] = c[0]
        else: miss.append(f"{m['sport'][:5]} {m['match']} {len(c)}")
    if '--test' in sys.argv:
        for m in o['matches']:
            if '_' in m and m['_'][0] < .97: print(round(m['_'][0], 2), m['match'], '=>', m['_'][2])
    b.close()
print('so tran Livesport', {k: len(v) for k, v in rows.items()}, '| ghep', len(links), '/', len(o['matches']), '| bo mon', bad); print('chua ghep', miss[:80])
if not links: sys.exit('Khong ghep duoc tran nao')
json.dump(dict(date=o['date'], generated=dt.datetime.now(Z).strftime('%H:%M %d.%m.%Y'), links=links), open('bongda/livesport.json', 'w'), ensure_ascii=False, indent=0)
