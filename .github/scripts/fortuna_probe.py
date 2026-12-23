import os,json,time
from playwright.sync_api import sync_playwright
os.makedirs('probe',exist_ok=True); out={}
A='https://api.ifortuna.cz/offer/'
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(locale='cs-CZ',timezone_id='Europe/Prague'); g=c.new_page()
    g.goto('https://www.ifortuna.cz/sazeni/basketbal/usa-1/nba',timeout=45000); time.sleep(5)
    def f(u):
        r=g.evaluate("async u=>{const r=await fetch(u);return [r.status,await r.text()]}",A+u); time.sleep(.3); return r
    for k,u in dict(sports='structure/api/v1_0/sports?timeFilter=today',filters='structure/api/v1_0/codebook/timeFilters',tours='structure/api/v1_0/sport/ufo:sprt:0i/tournaments?categories=true&timeFilter=all',matches='structure/api/v1_0/tournament/ufo:tour:0i-00b/matches?timeFilter=all',markets='markets/api/v1_0/fixture/ufo:mtch:1yt-00r/markets',egypt='structure/api/v1_0/sport/ufo:sprt:00/tournaments?categories=true&timeFilter=today').items():
        try: out[k]=f(u)
        except Exception as e: out[k]=[0,str(e)]
    json.dump(out,open('probe/api.json','w'),ensure_ascii=False)
