import json,urllib.request,urllib.parse,time,collections,datetime as dt
def J(u):
    try:
        with urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0','Accept':'application/json'}),timeout=40) as r: return json.load(r)
    except Exception as e: print('ERR',u[:120],str(e)[:120]); return None
now=dt.datetime.now(dt.timezone.utc);Z=lambda t:t.strftime('%Y-%m-%dT%H:%M:%SZ')
print('=== POLYMARKET'); G='https://gamma-api.polymarket.com'
ev=[]
for off in range(0,3000,100):
    x=J(G+'/events?'+urllib.parse.urlencode(dict(closed='false',limit=100,offset=off,tag_id=100639,end_date_min=Z(now),end_date_max=Z(now+dt.timedelta(days=9)))))
    if not x: break
    ev+=x; time.sleep(.3)
    if len(x)<100: break
print('events',len(ev)); c=collections.Counter()
for e in ev:
    s=(e.get('slug') or '').split('-')[0]; c[s]+=1
print(c.most_common(60))
for e in ev[:400]:
    if (e.get('slug') or '').split('-')[0] in('nba','epl','nfl','nhl','bra','elc') and c.pop((e['slug']).split('-')[0],None):
        print('##',e['slug'],e.get('startTime'),e.get('endDate'),'vol',e.get('volume'))
        for m in e.get('markets',[])[:25]: print('  ',m.get('sportsMarketType'),m.get('line'),'|',(m.get('question') or '')[:80],'|',m.get('outcomes'),m.get('outcomePrices'),m.get('bestBid'),m.get('bestAsk'),'liq',str(m.get('liquidity'))[:8])
print('=== KALSHI'); K='https://api.elections.kalshi.com/trade-api/v2'
s=J(K+'/series?category=Sports'); L=(s or {}).get('series') or []
gm=[x['ticker'] for x in L if any(k in x['ticker'] for k in('GAME','SPREAD','TOTAL','MATCH'))]; print('series',len(L),len(gm),gm[:150])
for t in ('KXNBAGAME','KXNBASPREAD','KXNBATOTAL','KXNFLGAME','KXNHLGAME','KXEPLGAME','KXEPLSPREAD','KXEPLTOTAL','KXEFLCHAMPIONSHIPGAME','KXEUROLEAGUEGAME','KXATPMATCH','KXDARTSMATCH'):
    r=J(f'{K}/markets?series_ticker={t}&status=open&limit=200'); time.sleep(.4)
    if r: M=r['markets']; print(t,len(M),[(m['ticker'],m.get('yes_bid_dollars'),m.get('yes_ask_dollars'),m.get('volume_fp') or m.get('volume')) for m in M[:3]])
print('=== ESPN odds')
for p in('basketball/nba','hockey/nhl','football/nfl','soccer/eng.1','soccer/eng.2','soccer/all'):
    d=(now+dt.timedelta(days=1)).strftime('%Y%m%d')+'-'+(now+dt.timedelta(days=4)).strftime('%Y%m%d')
    j=J(f'https://site.api.espn.com/apis/site/v2/sports/{p}/scoreboard?dates={d}&limit=300'); time.sleep(1)
    if j:
        E=j['events']; w=[e for e in E if e['competitions'][0].get('odds')]; print(p,len(E),'co odds',len(w))
        if w: print('  ',w[0]['name'],json.dumps(w[0]['competitions'][0]['odds'])[:700])
