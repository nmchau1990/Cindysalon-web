"""Doc bang keo cua Fortuna: dung chung cho fortuna_odds.py va moi.py"""
KEEP = ('Výsledek zápasu', 'Vítěz zápasu', 'Handicap', 'Počet gólů v zápasu', 'Počet bodů', 'Počet gemů', 'Počet gamů', 'Počet setů',
        'Počet legů', 'Každý z týmů dá gól')
DROP = ('poločas', 'čtvrtin', 'třetin', 'hráč', ' setu', 'dvojtip', ' a počet', 'nebo ', 'minut', 'rohů', 'karet', 'střel', 'náskok', 'inning')
def keep(n): return n.startswith(KEEP) and not any(d in n for d in DROP)
def outs(ms):
    r = {}
    for k in ms:
        n = (k.get('marketTypeName') or k['name']).replace('\xa0', ' ').strip()
        if not keep(n): continue
        o = [[x['name'].replace('\xa0', ' ').strip(), x['odds']] for x in sorted(k['outcomes'], key=lambda x: (x['order'].get('rowOrder') or 0, x['order'].get('columnOrder') or 0)) if x.get('displayType') == 'OPEN' and x.get('odds')]
        if len(o) == len(k['outcomes']) and len(o) > 1 and (len(o) == 3 or any(1.4 <= q <= 2.3 for _, q in o)): r.setdefault(n, []).append(o)
    return r
