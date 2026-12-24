# python3 -m http.server 8123 ở gốc repo rồi chạy file này: đánh giải + báo cáo flop trên 6 cỡ màn
import asyncio
from playwright.async_api import async_playwright
V={'ip16':(402,700),'ipse':(375,553),'f8cov':(416,560),'f8in':(816,520),'f8doc':(616,720),'ultra':(411,790)}
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for n,(w,h) in V.items():
      c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.5,color_scheme='dark' if n=='ultra' else 'light');g=await c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));hid=set();U='http://localhost:8123/poker/#'
      async def ov(t):
        o=await g.evaluate('document.documentElement.scrollWidth-innerWidth')
        if o>0:er.append(f'{t} tràn {o}')
      for r in ['flops/mtt','flops/cash','sng']:
        await g.goto(U+r);await g.wait_for_timeout(500);await ov(r);await g.screenshot(path=f'/tmp/g_{n}_{r.replace("/","_")}.png',full_page=True)
      await g.click('a.btn');k=0;sh=0;bub=0
      while k<260:
        k+=1;await g.wait_for_selector('.act:not([disabled]),#nx:not([disabled]),.big',timeout=20000);await ov('ván')
        if await g.query_selector('.big'):break
        if await g.query_selector('#nx'):
          if sh<2:sh+=1;await g.screenshot(path=f'/tmp/g_{n}_next{sh}.png',full_page=True)
          await g.click('#nx');await g.wait_for_timeout(50);continue
        z=await g.evaluate("[...document.querySelectorAll('.act')].pop().getBoundingClientRect().bottom-(document.querySelector('nav').getBoundingClientRect().height&&innerWidth<700?document.querySelector('nav').getBoundingClientRect().top:innerHeight)")
        if z>0:hid.add(round(z))
        if k in(2,5):await g.screenshot(path=f'/tmp/g_{n}_q{k}.png')
        if await g.query_selector('.mid .card') and not bub:bub=1;await g.screenshot(path=f'/tmp/g_{n}_post.png')
        a=await g.query_selector_all('.act');i=0 if k%3 else len(a)-1;await a[i].click();await g.wait_for_timeout(60)
      await g.screenshot(path=f'/tmp/g_{n}_end.png',full_page=True);print(n,'lỗi',er,'nút khuất',hid,'bước',k,await g.evaluate('DB.sng'));await c.close()
    await b.close()
asyncio.run(main())
