from playwright.sync_api import sync_playwright
from pathlib import Path
import os,subprocess
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1280,'height':900},reduced_motion='reduce')
 page.add_init_script("Math.random=()=>0.99")
 page.goto(Path('RankProof.html').resolve().as_uri())
 page.screenshot(path='cover.png',clip={'x':40,'y':0,'width':1200,'height':630})
 page.add_style_tag(content='main{margin:0 0 0 390px;width:884px}aside{position:fixed;left:0;top:0;bottom:0;width:390px;background:#143d35;padding:55px 34px;color:#fffae7;font-weight:700}aside h2{font-size:39px;line-height:1.32;margin:38px 0 28px}aside p{font-size:23px;color:#ede8cf}aside b{color:#ffcc65;letter-spacing:2px}aside footer{position:absolute;bottom:30px;color:#ffcc65;font-size:16px}#case{scroll-margin-top:16px}')
 page.evaluate("document.body.insertAdjacentHTML('beforeend','<aside></aside>')")
 cmd='ffmpeg -loglevel error -y -f image2pipe -framerate 6 -i pipe:0 -vf fps=24 -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart demo.mp4'
 proc=subprocess.Popen(cmd.split(),stdin=subprocess.PIPE)
 def shot(i,h,t,dur):
  page.locator('aside').evaluate('(e,s)=>e.innerHTML=s',f'<b>RANKPROOF　 /　 0{i}</b><h2>{h}</h2><p>{t}</p><footer>출처: GenRank.com<br>2026-12-27 주 · 공개 기록 보관판</footer>')
  img=page.screenshot()
  for _ in range(dur):proc.stdin.write(img)
 shot(1,'이 추천, 누가<br>쓴 걸까요?','미디어 수업 시작 전 3분.<br>여섯 AI의 답변에서 이름표를 지웠습니다.',24)
 page.locator('#case').evaluate('e=>e.scrollIntoView()')
 for i in range(3):
  if page.locator('#end').is_visible():break
  if i==0:page.locator('#help').click()
  c=page.locator('.best')
  name=c.inner_text().splitlines()[0]
  c.hover()
  shot(i+2,'“'+name+'”<br>나왔을까요?',('가장 흔한 이름은 5 대 1.<br>이 단서는 후보를 반으로 나눕니다.' if i==0 else '남은 후보에서만 다시 계산합니다. 숫자는 이름이 나온 곳과 나오지 않은 곳의 수입니다.'),21)
  c.click()
  if not page.locator('#end').is_visible():shot(i+2,'남은 후보<br>'+page.locator('#count').inner_text(),'답변과 맞지 않는 후보가 지워졌습니다. 다음 질문을 골라 보세요.',13)
 shot(5,page.locator('#result').inner_text(),'기록을 저장하고 각 질문의 출처에서 직접 대조할 수 있습니다.',27)
 page.locator('#fromgame').click()
 shot(6,'두 질문으로도<br>같은 두 곳','저가 커피와 빵지순례의 브랜드 순서를 지우면 Gemini와 구글 AI 개요의 조합이 같습니다. 세 답변에 모두 이름이 있는 다섯 곳만 비교합니다.',34)
 page.locator('#dessert').click()
 page.locator('#lab').evaluate('e=>e.scrollIntoView()')
 shot(7,'디저트 하나로<br>다섯 조합','두 질문을 빼고 디저트만 남기면 다섯 곳이 모두 구별됩니다. 질문 수보다 어떤 질문을 고르는지가 중요했습니다.',33)
 page.locator('#lab summary').click()
 page.locator('#task').evaluate('e=>e.scrollIntoView({block:"center"})')
 shot(8,'이제 직접<br>출제해 보세요','질문을 바꿔 친구에게 문제를 내 보세요. 같은 기록이라도 선택에 따라 구별할 수 있는 조합 수가 달라집니다.',24)
 proc.stdin.close();assert proc.wait()==0
 b.close()
