from playwright.sync_api import sync_playwright
from pathlib import Path
import subprocess,os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox'])
 for w,h in [(320,740),(390,844),(1280,840)]:
  page=b.new_page(viewport={'width':w,'height':h})
  err=[]
  page.on('pageerror',lambda e:err.append(str(e)))
  page.goto(Path('RankProof.html').resolve().as_uri())
  assert not err,err
  def check():
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  check()
  page.screenshot(path='/tmp/rp%d.png'%w)
  if w==1280:
   page.pdf(path='/tmp/check.pdf',format='A4',margin={k:'14mm' for k in ['top','bottom','left','right']})
  for j in range(6):
   page.locator('#help').click()
   for k in range(3):
    page.locator('.best').click(timeout=2000)
    check()
    if page.locator('#end').is_visible():break
   assert '찾았다' in page.locator('#result').inner_text()
   if not j:
    with page.expect_download() as dl:page.locator('#save').click()
    assert '정답' in dl.value.path().read_text()
   if j<5:page.locator('#again').click()
  assert '6 / 6' in page.locator('#progress').inner_text()
  assert not err,err
  print(w,'OK')
  b.close() if w==1280 else page.close()
