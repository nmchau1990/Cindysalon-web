import os,json,time
from playwright.sync_api import sync_playwright
os.makedirs('probe',exist_ok=True); out=[]
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport=dict(width=600,height=992),locale='cs-CZ',timezone_id='Europe/Prague'); g=c.new_page()
    def f(r):
        if 'api.ifortuna.cz/offer' in r.url and '/seo/' not in r.url:
            try: out.append([r.request.method,r.url,r.request.post_data,r.text()[:6000]])
            except Exception as e: out.append([r.url,str(e)[:100]])
    g.on('response',f)
    for u in ['https://www.ifortuna.cz/sazeni/basketbal/usa-1/nba','https://www.ifortuna.cz/sazeni/fotbal/egypt-3/1-egypt-1/smouha-pyramids?tab=offer','https://www.ifortuna.cz/sazeni/fotbal?filter=today&tab=matches']:
        g.goto(u,timeout=45000); time.sleep(8); out.append(['PAGE',u])
    json.dump(out,open('probe/api.json','w'),indent=1,ensure_ascii=False)
