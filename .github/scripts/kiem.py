import json,os,time,urllib.request,urllib.parse,urllib.error,datetime as dt
K=os.environ['ODDS_API_KEY'].strip()
def api(p,q):
    time.sleep(1.1)
    try:
        with urllib.request.urlopen('https://api.the-odds-api.com/v4/'+p+'?'+urllib.parse.urlencode({**q,'apiKey':K}),timeout=40) as r: return json.load(r),r.headers.get('x-requests-remaining')
    except urllib.error.HTTPError as e: return [],f'HTTP {e.code}'
n=dt.datetime.now(dt.timezone.utc);f='%Y-%m-%dT%H:%M:%SZ'
S,h=api('sports',{});print('KQ con',h,'giai',len(S));L=[]
for s in S:
    if s.get('has_outrights') or not s.get('active') or s['group'] not in('Soccer','Basketball','Ice Hockey','American Football','Tennis','Handball'): continue
    e,h=api(f"sports/{s['key']}/events",dict(commenceTimeFrom=n.strftime(f),commenceTimeTo=(n+dt.timedelta(hours=60)).strftime(f)))
    a=sum(x['commence_time']<(n+dt.timedelta(hours=15)).strftime(f) for x in e);L.append((len(e),s['key']))
    print('KQ',s['key'],'toi mai 6h:',a,'60 gio:',len(e),[x['home_team']+' - '+x['away_team']+' '+x['commence_time'][5:16] for x in e[:3]])
L.sort(reverse=True)
for g in('basketball_','soccer_'):
    k=next((k for c,k in L if c and k.startswith(g)),None)
    if not k: continue
    e,h=api(f'sports/{k}/odds',dict(regions='eu',markets='h2h,spreads,totals',oddsFormat='decimal',commenceTimeTo=(n+dt.timedelta(hours=60)).strftime(f)))
    print('KQ GIA',k,'con',h)
    for x in e[:12]: print('KQ  ',x['home_team'],'-',x['away_team'],[b['key'] for b in x['bookmakers']],'| Pinnacle:',next(([m['key'] for m in b['markets']]+[b['last_update']] for b in x['bookmakers'] if b['key']=='pinnacle'),None))
