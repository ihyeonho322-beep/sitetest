from playwright.sync_api import sync_playwright
import os,subprocess,time,urllib.request
server=subprocess.Popen(['node','serve.mjs'],env={**os.environ,'GENRANK_API_KEY':''})
url='http://127.0.0.1:8787'
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox'])
  for width in (320,390,1280):
   t=b.new_page(viewport={'width':width,'height':850})
   t.set_default_timeout(3000)
   errors=[]
   t.on('pageerror',lambda e:errors.append(str(e)))
   t.goto(url+'/game')
   t.locator('.jump').click()
   assert t.locator('#types').inner_text()=='4 / 5'
   assert 'Gemini' in t.locator('.tied').inner_text() and '구글 AI 개요' in t.locator('.tied').inner_text()
   t.locator('#dessert').click()
   assert t.locator('#types').inner_text()=='5 / 5'
   assert '네이버 AI탭' in t.locator('#cohort').inner_text()
   assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
   for mask in range(1,8):
    r=t.goto(url+'/lab/2026-12-27/'+str(mask))
    assert r.status==200 and t.locator('#switches [aria-pressed=true]').count()==mask.bit_count()
    assert t.url in t.locator('#task').input_value()
    assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
   t.locator('#pair').click()
   assert t.url.endswith('/5')
   t.screenshot(path='/tmp/lab'+str(width)+'.png')
   assert t.goto(url+'/lab/2027-01-03/5').status==404
   assert not errors,errors
   print(width,'Lab OK')
   t.close()
  b.close()
finally:server.terminate();server.wait()
