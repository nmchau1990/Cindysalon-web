import asyncio,sys
from playwright.async_api import async_playwright
U='http://localhost:8123/poker/'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=1.5,color_scheme=sys.argv[1]);pg=await c.new_page()
    er=[];pg.on('console',lambda m:er.append(m.text) if m.type=='error' else None);pg.on('pageerror',lambda e:er.append('PE '+str(e)))
    async def go(h):
      await pg.goto(U+'#'+h);await pg.wait_for_timeout(120)
      w=await pg.evaluate('document.documentElement.scrollWidth')
      if w>391:er.append(f'OVERFLOW {h} {w}')
    await go('home');await pg.screenshot(path='/tmp/s_home.png')
    for h in ['mtt','cash','tools','me','spots/mtt','charts/cash','charts/mtt/m-bb-btn','tool/icm','tool/odds','tool/equity','tool/push']:
      await go(h);await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/s_'+h.replace('/','_')+'.png',full_page=h!='x')
    await pg.fill('#b','50 30 20');await pg.click('#go');await pg.wait_for_selector('.grid');await pg.click('[data-h="30"]');await pg.screenshot(path='/tmp/s_push2.png',full_page=True)
    ls=await pg.evaluate('LESSONS.map(l=>l.id)')
    for l in ls:
      await go('lesson/'+l)
      for q in await pg.query_selector_all('[data-q]'):
        x=await q.query_selector('button');await x.click()
      if l in('mt6','ca2'):await pg.screenshot(path=f'/tmp/s_{l}.png',full_page=True)
    for i in range(await pg.evaluate("SPOTS.length")):
      await go(f'spot/{i}');await pg.click('.act')
    ds=await pg.evaluate('Object.keys(D).filter(k=>!D[k].u)')
    for d in ds:
      await go('drill/'+d);t=[]
      for k in range(8):
        await pg.wait_for_selector('.qx',timeout=20000);
        if k==0:await pg.screenshot(path=f'/tmp/d_{d}.png')
        if d=='eq':await pg.click('#go')
        else:
          a=await pg.query_selector_all('.act');await a[k%len(a)].click()
        await pg.wait_for_selector('#nx')
        w=await pg.evaluate('document.documentElement.scrollWidth')
        if w>391:er.append(f'OVERFLOW {d} {w}')
        if k==0:await pg.screenshot(path=f'/tmp/r_{d}.png',full_page=True)
        await pg.click('#nx')
    await go('me');await pg.screenshot(path='/tmp/s_me.png',full_page=True)
    print('rev',await pg.evaluate('DB.rev.length'))
    await go('drill/review')
    for k in range(20):
      await pg.wait_for_selector('.qx',timeout=20000);await pg.click('.act');await pg.wait_for_selector('#nx');await pg.click('#nx')
    await pg.wait_for_selector('.big');await pg.screenshot(path='/tmp/s_end.png')
    await go('drill/mix-cash');await pg.wait_for_selector('.qx',timeout=20000)
    print('errors',er);await b.close()
asyncio.run(main())
