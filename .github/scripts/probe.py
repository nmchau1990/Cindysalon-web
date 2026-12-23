import re,time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_context(locale='cs-CZ',timezone_id='Europe/Prague').new_page()
    for u in ('https://m.livesport.cz/','https://m.livesport.cz/basketbal/','https://m.livesport.cz/sipky/','https://m.livesport.cz/basketbal/?d=1','https://www.livesport.cz/basketbal/','https://www.livesport.cz/'):
        try:
            r=g.goto(u,timeout=60000); time.sleep(6)
            h=g.content(); L=re.findall(r'href="([^"]*/zapas/[^"]*)"',h)
            print('##',u,r.status,g.url,g.title(),len(h),'links',len(L),L[:6])
            i=h.find('/zapas/'); print(h[max(0,i-900):i+500].replace('\n',' ') if i>0 else h[:600])
            t=g.inner_text('body'); print('TXT',t[:700].replace('\n',' | '))
            print('SPORTS',sorted(set(re.findall(r'href="(/[a-z-]+/)"',h)))[:50])
            print('ROWS',g.locator('.event__match').count(),'COLLAPSED',re.findall(r'zobrazit zápasy[^<]*',h)[:3])
        except Exception as e: print('ERR',u,str(e)[:300])
    b.close()
