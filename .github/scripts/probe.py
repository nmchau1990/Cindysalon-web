import json,urllib.request,urllib.parse,time,collections,datetime as dt
def J(u):
    try:
        with urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0','Accept':'application/json'}),timeout=40) as r: return json.load(r)
    except Exception as e: print('ERR',u[:120],str(e)[:120]); return None
now=dt.datetime.now(dt.timezone.utc);Z=lambda t:t.strftime('%Y-%m-%dT%H:%M:%SZ')
print('=== POLYMARKET')
for u in('https://gamma-api.polymarket.com/sports','https://gamma-api.polymarket.com/events?limit=2&closed=false'):
    x=J(u);print(u,type(x).__name__,len(x) if x else None);time.sleep(1)
print('=== KALSHI'); K='https://api.elections.kalshi.com/trade-api/v2'
s=J(K+'/series?category=Sports'); L=(s or {}).get('series') or []
gm=[x['ticker'] for x in L if any(k in x['ticker'] for k in('GAME','SPREAD','TOTAL','MATCH'))]; print('series',len(L),len(gm),gm[:150])
for t in ('KXNBAGAME','KXNBASPREAD','KXNBATOTAL','KXNFLGAME','KXNHLGAME','KXEPLGAME','KXEPLSPREAD','KXEPLTOTAL','KXEFLCHAMPIONSHIPGAME','KXEUROLEAGUEGAME','KXATPMATCH','KXDARTSMATCH'):
    r=J(f'{K}/markets?series_ticker={t}&status=open&limit=200'); time.sleep(.4)
    if r: M=r['markets']; print(t,len(M),[(m['ticker'],m.get('yes_bid_dollars'),m.get('yes_ask_dollars'),m.get('volume_fp') or m.get('volume')) for m in M[:3]])
print('=== DO CHINH XAC KALSHI')
import math
def hist(series,n=700):
    out=[];cur=''
    while len(out)<n:
        r=J(f'{K}/markets?series_ticker={series}&status=settled&limit=1000'+(f'&cursor={cur}' if cur else ''));time.sleep(.3)
        if not r: break
        out+=r['markets'];cur=r.get('cursor')
        if not cur: break
    return out
for ser in('KXNBAGAME','KXNBASPREAD','KXNHLGAME','KXEPLGAME','KXLALIGAGAME','KXSERIEAGAME','KXBUNDESLIGAGAME','KXEPLTOTAL'):
    M=hist(ser);print(ser,len(M),json.dumps({k:v for k,v in M[0].items() if k in('ticker','open_time','close_time','occurrence_datetime','expected_expiration_time','result','previous_price_dollars','last_price_dollars','floor_strike','yes_sub_title','event_ticker')}) if M else '')
print('=== ESPN odds')
for p in('basketball/nba','hockey/nhl','football/nfl','soccer/eng.1','soccer/eng.2','soccer/all'):
    n=w=0;ex=None
    for k in(2,3):
        j=J(f"https://site.api.espn.com/apis/site/v2/sports/{p}/scoreboard?dates={(now+dt.timedelta(days=k)).strftime('%Y%m%d')}&limit=300");time.sleep(1)
        if j:
            for e in j['events']:
                n+=1;o=e['competitions'][0].get('odds')
                if o and o[0]: w+=1;ex=ex or (e['name'],json.dumps(o)[:500])
    print(p,n,'co odds',w,ex)
