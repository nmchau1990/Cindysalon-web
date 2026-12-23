import os,json,time
from playwright.sync_api import sync_playwright
os.makedirs('probe',exist_ok=True); log=[]
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport=dict(width=600,height=992),locale='cs-CZ',timezone_id='Europe/Prague'); g=c.new_page()
    net=[]
    g.on('response',lambda r:net.append([r.status,r.request.resource_type,r.url[:220]]) if r.request.resource_type in('xhr','fetch','document','websocket') else None)
    for i,u in enumerate(['https://www.ifortuna.cz/sazeni/basketbal/usa-1/nba','https://www.ifortuna.cz/sazeni/fotbal?filter=today&tab=matches','https://www.ifortuna.cz/sazeni/basketbal/usa-1/nba/miami-heat-chicago-bulls?tab=offer']):
        try:
            r=g.goto(u,timeout=45000); time.sleep(8)
            log.append([u,r.status,g.title(),len(g.content())])
            open(f'probe/{i}.html','w').write(g.content()); open(f'probe/{i}.txt','w').write(g.inner_text('body'))
        except Exception as e: log.append([u,'ERR',str(e)[:300]])
    json.dump(dict(log=log,net=net),open('probe/log.json','w'),indent=0,ensure_ascii=False)
print(log)
