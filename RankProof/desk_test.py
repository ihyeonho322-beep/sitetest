from playwright.sync_api import sync_playwright
import os
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox'])
 for w in (320,390,1280):
  t=b.new_page(viewport={'width':w,'height':870})
  errors=[]
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.set_default_timeout(2500)
  t.goto(Path('RankProof.html').resolve().as_uri())
  def click(s):t.locator(s).click()
  def switch(i):click(f'#role [data-id="{i}"]')
  def check():
   assert not errors,errors
   assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
  check()
  t.screenshot(path='/tmp/desk%d.png'%w)
  assert '성심당' in t.inner_text('#body')
  click('.item button >> nth=0')
  assert '성심당' in t.inner_text('#tray')
  for j in range(3):
   click(f'#topics [data-do=topic][data-id="{j}"]')
   for i in range(5):
    switch(i);check()
    if i in [1,2]:t.select_option('#rival','2')
    if i==3:t.select_option('#filter','0')
    if i==0:click('#body [data-do="ai"][data-id="1"]')
    check()
  click('#game')
  assert t.frame_locator('#frame').locator('#lab').count()==1
  click('#exit')
  click('[data-do=open]')
  t.fill('#input','A: 가, 나, 가\nB: 나, 다\nC: =1+1, <img>, 나')
  click('#apply')
  switch(0);check()
  assert '후보 1개' in t.inner_text('h2 >> nth=0')
  assert '<img>' in t.inner_text('#body')
  assert not t.locator('#body img').count()
  switch(1)
  assert '1곳' in t.inner_text('#body h2') or '0곳' in t.inner_text('#body h2')
  switch(4)
  assert '25.0%' in t.inner_text('#body') and '33.3%' in t.inner_text('#body')
  with t.expect_download() as download:click('#save')
  assert "'=1+1" in download.value.path().read_text()
  assert not errors,errors
  print(w,'PASS')
  t.close()
 b.close()
