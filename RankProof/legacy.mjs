const movie=/*MOVIE*/""
const headers={'content-type':'text/html; charset=utf-8','cache-control':'private, no-store','referrer-policy':'same-origin','x-content-type-options':'nosniff','content-security-policy':"default-src 'none'; media-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'self'"}
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pics=/*PICS*/{}
const page=(body,c=snapshots[0])=>new Response(`<!doctype html><html lang=ko><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><meta name=description content="${c.brand} AI 추천 순위의 질문 범위와 3주간의 광고 문구를 확인하고 출처를 붙여 보세요."><title>${c.brand} AI 추천 순위 검증 | RankProof</title><meta property="og:title" content="${c.brand} 순위에서 빠진 한 줄 · RankProof"><meta property="og:description" content="개별 질문과 전체 분류의 차이를 확인하고 광고 문구를 바로잡으세요."><meta property="og:image" content="${base}/preview/${c.id}.png">
<style>
*{box-sizing:border-box}body{margin:0;background:#f4f4ec;color:#123e36;font:16px/1.5 system-ui,"Noto Sans CJK KR",sans-serif;word-break:keep-all;overflow-wrap:anywhere}main{max-width:900px;margin:auto;padding:18px 5% 40px}header,footer,.line{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}header{padding-bottom:14px;border-bottom:2px solid;font-size:14px}header b{font-size:20px;letter-spacing:-1px}header b:before{content:'✓';display:inline-block;background:#d2ff86;padding:0 6px;border-radius:6px;transform:rotate(-8deg);margin-right:8px}a{color:inherit;text-underline-offset:4px}h1{font-size:clamp(26px,5vw,46px);letter-spacing:-.055em;line-height:1.2;margin:24px 0 8px}p{margin:8px 0 16px}article,details{background:white;border:1px solid #cdd8d1;padding:clamp(14px,3vw,28px);border-radius:20px;margin:16px 0}select,input,button{font:inherit;border-radius:10px;padding:10px;width:100%;background:white;border:1px solid #9aafa6;color:inherit;min-width:0}select,input{margin-top:5px}button,summary,select{cursor:pointer}button,summary,label{font-weight:bold}button{background:#103f36;color:#d5ff93;border:0}button:hover{background:#235d50}button:disabled{opacity:.5}label{display:block;min-width:0;font-size:14px;margin:10px 0}small,footer,.sub{color:#48645e;font-size:13px}footer{margin-top:24px}output{display:block;white-space:pre-line;padding:14px 0;font-weight:600}aside{background:#fff0db;padding:14px;border-radius:12px}.pair{display:grid;grid-template-columns:1fr 1fr;gap:12px}.pair>*{min-width:0}.tabs{display:flex;gap:8px;margin:18px 0 0}.tabs button{border:1px solid #a7bbb0;width:auto;border-radius:30px;padding:8px 16px;font-size:14px}.tabs [aria-pressed=false],#save{background:transparent;color:#16473d;border:1px solid #92a99e}.proof{padding:18px;border-radius:13px;background:#ebf7d9;margin:14px 0}.proof.bad{background:#fff0df;color:#80350f}strong{display:block;font-size:clamp(21px,4vw,32px);letter-spacing:-.045em}#trend{display:flex;gap:8px;margin:10px 0}#trend div{flex:1;text-align:center;background:#f3f6f4;border-radius:9px;padding:7px 1px}#trend b{display:block;font-size:19px}#trend div:last-child{background:#d6f2e7}#source{font-size:13px}#claim{font-size:15px}hr{border:0;border-top:1px dashed #a4ada8;margin:14px 0}.proof p{margin:4px 0}video{width:100%;max-height:75vh;background:#143e35;border-radius:16px}button:focus-visible,a:focus-visible{outline:3px solid #d88a17} @media(max-width:480px){main{padding-top:12px}.pair{gap:8px}.pair button{font-size:14px}.proof{padding:12px}header b{font-size:17px}header{font-size:12px}article{margin-top:12px}label{margin:6px 0}h1{margin-top:18px}}
main{max-width:810px;padding-inline:20px}body{background:#f7f4ea}header{padding-bottom:11px}h1{font-family:Georgia,"Noto Serif CJK KR",serif;font-size:clamp(27px,5vw,45px);margin:10px 0 12px;line-height:1.23}h2{font-size:23px;letter-spacing:-.05em;margin:30px 0 8px}.eyebrow{font-size:13px;color:#805034;margin-top:20px;font-weight:bold}nav{display:flex;gap:6px}nav a{padding:7px 13px;text-decoration:none;border:1px solid #9ea9a1;border-radius:24px;font-size:14px}nav a[aria-current]{background:#143e35;color:white}article.sheet{border-radius:4px;background:#fffefa;box-shadow:0 4px 0 #e5dfcf;padding:20px 24px;margin-top:12px;border-color:#d7d1bf}.compare,.weeks,.choice{display:grid;grid-template-columns:1fr 1fr}.compare{margin-top:12px;padding:14px 0;border-block:1px dashed #b7b09b}.compare div{padding-right:10px}.compare div+div{border-left:1px solid #d8d2c1;padding:0 0 0 18px}.compare a,.sheet .line{font-size:14px}.compare b{display:block;font-size:38px;line-height:1.35;letter-spacing:-.05em}.compare div:first-child b{color:#b4441a}.compare span{font-size:14px;display:block}.finding{font-size:16px;margin:12px 0 18px}.finding b{background:#ffe3b7;color:#923919}.finding small{display:inline-block;margin-left:6px}.choice{padding:4px;background:#ebece5;border-radius:10px}.choice button{padding:8px;font-size:15px;border-radius:7px;background:transparent;color:#46645d}.choice button[aria-pressed=true]{color:#153f33;background:white;box-shadow:0 1px 4px #0002}#phrase{font-family:"Noto Serif CJK KR",serif;font-weight:700;font-size:21px;letter-spacing:-.04em;line-height:1.55}.sheet .pair{margin-top:14px}.outline{background:transparent;color:#174438;border:1px solid #93a89f}.outline:hover,.choice button:hover{background:#edf3dc}.caution,#msg:not(:empty),#feedback{display:block;margin-top:10px;font-size:13px}.weeks{grid-template-columns:repeat(3,1fr);gap:6px}.weeks div{background:#d9ebdb;text-align:center;border-radius:9px;padding:12px}.weeks b{display:block;font-size:24px}.weeks .miss{background:#ffe2cf;color:#873519}#follow{padding:15px;background:#e4eddb}#follow h2{margin:0}#saved p{display:flex;align-items:center;justify-content:space-between;gap:12px}#saved button{width:auto;flex:none;padding:6px 12px}#follow a,.sub a{text-decoration:underline}#live{scroll-margin-top:12px}#follow,#feedback{overflow-wrap:anywhere}.desk>p{font-size:15px}@media(max-width:500px){main{padding-inline:14px}.sheet .pair{grid-template-columns:1fr 1.2fr}article.sheet{padding:14px}.sheet button{padding:9px 3px;font-size:14px}.compare b{font-size:32px}.compare span,.compare a,.sheet .line,.sheet .line small{font-size:13px}.compare{padding-block:10px}.finding{font-size:15px;margin:10px 0}.finding small{margin:0;font-size:12px}#phrase{font-size:18px}nav a{font-size:13px;padding:6px 9px}.eyebrow{margin-top:14px}.desk>p{font-size:14px;margin-bottom:12px}}@media(max-width:365px){nav{gap:4px}nav a{font-size:12px;padding:6px}.sheet button{font-size:12px}}
header{flex-wrap:wrap}header a{white-space:nowrap}select,input,video{max-width:100%}#board button{flex-wrap:wrap}#board span{margin-left:auto}#refs a{overflow-wrap:anywhere}#target input{flex-shrink:0}#live,#query{scroll-margin-top:15px}button,summary{cursor:pointer}
@media(max-width:480px){header{gap:8px;font-size:12px}header b{font-size:16px}input,select{font-size:16px}button{min-height:44px}#paper .row{gap:4px}.legend{gap:3px}.inputs label{font-size:13px}.actions button{font-size:13px}#paper .row b{flex-shrink:0}}
</style><main><header><b><a style="text-decoration:none" href="/">RankProof</a></b><a href="/">조합 분석</a><a href="/demo#live" onclick="const live=document.getElementById('live');if(live){event.preventDefault();live.open=true;live.scrollIntoView()}">API 조회</a><a href="/watch">시연 ↗</a></header>${body}<footer><a href="https://www.genrank.com/ko-kr" rel=noreferrer>출처: GenRank.com</a><a href="https://www.genrank.com/data/api">공식 API 문서 ↗</a></footer></main></html>`,{headers})
const base='https://rankproof-bamsil-2027.ihyeonho322.chatgpt.site'
const index='https://www.genrank.com/ko-kr/'
const cafe=index+'c/places-cafes'
const cases=[
 ['bread','성심당','빵지순례 하면 꼭 가봐야 하는 빵집 어디야?','best-general-6',1,[5,5,5]],
 ['cake','투썸','디저트 맛있는 카페 브랜드 추천해 줘','best-general-3',1,[2,2,2]],
 ['chain','뚜레쥬르','빵 맛있는 베이커리 프랜차이즈 추천해 줘','best-general-5',1,[10,9,8]],
 ['coffee','메가커피','저가 커피 브랜드 중에 맛있는 곳 어디야?','transactional-general',2,[4,3,3]]
]
const snapshots=cases.map(([id,brand,question,path,rank,ranks])=>({id,brand,question,rank,ranks,url:index+'q/cafes-'+path}))
const week='2026-12-27'
function lead(c){
 const {brand:b,rank:r,ranks:a,question:q,url:u}=c,n=a[2]
 return `<section class=desk>
 <div class=eyebrow>광고 문구 교정실　/　한국판 · ${week} 주</div>
 <h1>‘${b} ${r}위’에서<br>빠진 말은 무엇일까요?</h1>
 <p>게시 전, 질문 하나의 순위가 전체 순위처럼 읽히는지 확인하세요.</p>
 <nav>${snapshots.map(s=>`<a href="/check/${s.id}" ${s===c?'aria-current="page"':''}>${s.brand}</a>`).join('')}</nav>
 <article class=sheet>
 <div class=line><a href="${index}e/${encodeURIComponent(b)}">${b} ↗</a><small>저장된 실제 기록 · 12.27 기준</small></div>
 <div class=compare><div><a href="${u}">개별 질문 ↗</a><b>${r}위</b><span>“${q}”</span></div><div><a href="${cafe}">전체 분류 ↗</a><b>${n}위</b><span>카페 및 베이커리</span></div></div>
 <p class=finding>질문을 빼면 <b>${n-r}계단</b> 높게 읽혀요. <small>전체 ${n}위 − 질문 ${r}위</small></p>
 <div class=choice><button id=detail aria-pressed=true>질문을 살리기</button><button id=wide aria-pressed=false>전체 순위 쓰기</button></div>
 <output id=phrase aria-live=polite>“${q}” 질문에서 ${b} AI 추천 ${r}위.</output>
 <div class=line><small>한국판 · ${week} 주</small><a id=proof href="${u}">출처: GenRank.com ↗</a></div>
 <div class=pair><button id=take>출처와 함께 복사</button><button class=outline id=pin>다음 주에 다시 확인</button></div>
 <small id=msg role=status></small>
 <small class=caution>질문별 결과는 최대 24개 답변에서 본 경향입니다. 전체 판단에는 분류 순위를 사용하세요.</small>
 </article>
 <section id=follow hidden><h2>다시 볼 광고</h2><div id=saved></div><a id=calendar download="RankProof.ics">다음 월요일 일정 저장 (.ics)</a><p class=sub>이 브라우저에만 저장합니다. 일정 파일을 캘린더에 추가하면 확인 날짜를 챙길 수 있어요.</p></section>
 <h2>같은 광고를 3주 내내 썼다면?</h2>
 <p class=sub><a href="${cafe}">카페 및 베이커리 전체 순위 ↗</a> · 2026년 12월</p>
 <div class=pair><label>광고에 적힌 순위<input type=number min=1 max=999 id=ad value="${n}"></label><label>문구 종류<select id=kind><option>정확히 이 순위</option><option>이 순위 이내</option></select></label></div>
 <div class=weeks>${a.map((x,i)=>`<div><small>12.${13+7*i}</small><b>${x}위</b><span>${x===n?'일치':'수정'}</span></div>`).join('')}</div>
 <p id=replay aria-live=polite>${a.filter(x=>x===n).length}주 일치 · 3주 모두 성립하는 가장 좁은 범위는 상위 ${Math.max(...a)}위 이내입니다.</p>
 <button class=outline id=range>세 주 모두 맞는 문구 복사</button><small id=feedback role=status></small>
 <p class=sub>각 주 순위 중 가장 큰 숫자를 기준으로 범위를 정합니다. 개별 질문 순위는 이 계산에 쓰지 않습니다.</p></section>
 <script>
 const c=${JSON.stringify(c)},$=id=>document.getElementById(id),cat='${cafe}',brand=c.brand;
 let broad=false;
 function mode(wide){
 broad=wide;$('wide').setAttribute('aria-pressed',wide);$('detail').setAttribute('aria-pressed',!wide);
 $('phrase').textContent=wide?'카페 및 베이커리 부문 '+brand+' AI 추천 '+c.ranks[2]+'위.':'“'+c.question+'” 질문에서 '+brand+' AI 추천 '+c.rank+'위.';
 $('proof').href=wide?cat:c.url;$('msg').textContent=''
 }
 $('wide').onclick=()=>mode(true);$('detail').onclick=()=>mode(false);
 async function copyText(s,target){
 try{await navigator.clipboard.writeText(s);$(target).textContent='출처 링크까지 복사했어요.'}
 catch{$(target).textContent=s;const range=document.createRange();range.selectNodeContents($(target));getSelection().removeAllRanges();getSelection().addRange(range)}
 }
 $('take').onclick=()=>copyText($('phrase').textContent+' 한국판 · ${week} 주. 출처: GenRank.com '+$('proof').href,'msg');
 function replay(){
 let k=$('ad').valueAsNumber,inside=$('kind').selectedIndex,valid=Number.isInteger(k)&&k>=1&&k<=999,count=0;
 document.querySelectorAll('.weeks div').forEach((d,i)=>{let x=c.ranks[i],ok=inside?x<=k:x===k;count+=+ok;d.classList.toggle('miss',valid&&!ok);d.querySelector('span').textContent=!valid?'—':ok?'일치':'수정'});
 $('replay').textContent=valid?count+'주 일치 · '+(3-count)+'주 수정. 세 주 모두 맞는 가장 좁은 범위는 '+Math.max(...c.ranks)+'위 이내입니다.':'1~999 사이의 정수를 입력하세요.';
 $('feedback').textContent=''
 }
 $('ad').oninput=$('kind').onchange=replay;replay();
 $('range').onclick=()=>copyText('한국판 카페 및 베이커리 부문 '+brand+' AI 추천 3주 연속 '+Math.max(...c.ranks)+'위 이내 (2026.12.13·20·27 기준). 출처: GenRank.com '+cat,'feedback');
 const key='rankproof.watch.2';let list=[];
 try{list=JSON.parse(localStorage.getItem(key)||'[]').filter(x=>x&&typeof x.text==='string'&&/^(bread|cake|chain|coffee)$/.test(x.id))}catch{}
 function render(){
 $('saved').replaceChildren();$('follow').hidden=!list.length;
 list.forEach(item=>{const row=document.createElement('p'),a=document.createElement('a'),del=document.createElement('button');a.textContent=item.text;a.href='/check/'+item.id+(item.wide?'?scope=all':'');del.textContent='삭제';del.onclick=()=>{list=list.filter(x=>x!==item);persist();render()};row.append(a,del);$('saved').append(row)});
 let now=new Date(),date=new Date(+now+32400000);date.setUTCDate(date.getUTCDate()+7-(date.getUTCDay()+6)%7);
 let day=date.toISOString().slice(0,10).replaceAll('-',''),stamp=now.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
 $('calendar').href='data:text/calendar;charset=utf-8,'+encodeURIComponent(['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//RankProof//KO','BEGIN:VEVENT','UID:'+day+'@rankproof','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+day,'SUMMARY:광고 순위 다시 확인하기','URL:${base}/check/${c.id}','DESCRIPTION:GenRank 최신 기록과 저장한 문구 대조','END:VEVENT','END:VCALENDAR',''].join('\\r\\n'))
 }
 function persist(){try{localStorage.setItem(key,JSON.stringify(list));return true}catch{return false}}
 if(new URLSearchParams(location.search).get('scope')==='all')mode(true);
 $('pin').onclick=()=>{list=list.filter(x=>x.id!==c.id||x.wide!==broad);list.unshift({id:c.id,wide:broad,text:$('phrase').textContent+' (12.27)'});$('msg').textContent=persist()?'저장했어요. 아래에서 일정을 추가하세요.':'이 탭에서만 유지됩니다.';render();$('follow').scrollIntoView({block:'nearest'})};render()
 </script>`
}
function home(hasKey,error='',item=snapshots[0]){
 return page(`${lead(item)}
 <details><summary>치과 3주 기록 · PNG 카드 만들기</summary>
 ${panel([{name:'치과',cat:'services-health-dental',dates:['2026-12-13','2026-12-20','2026-12-27'],type:'API 조회 기록',rows:[{name:'서울대학교치과병원',ranks:[1,1,1]}]}])}</details>
 <details id=live ${error?'open':''}><summary>최신 순위 직접 조회 · GenRank API</summary>
 ${error?'<aside role=alert>'+esc(error)+'</aside>':''}
 <form method=post onsubmit="this.querySelector('button').textContent='GenRank에서 순위를 읽고 있어요…'" action="/lookup" autocomplete=off>
 <label>찾을 분류<input name=q required minlength=2 maxlength=100 placeholder="예: 치과, 일정 관리 앱"></label>
 ${hasKey?'':`<label>GenRank API 키<input name=key type=password autocomplete=off required maxlength=256 placeholder="grk_로 시작하는 키"></label><small>이번 조회에만 사용합니다. 서버가 GenRank에 인증하며 키는 저장하지 않습니다. 채팅에 보내지 마세요.</small>`}
 <button style="margin-top:22px">실제 순위 조회하기 →</button></form>
 <p><small>가장 먼저 일치하는 분류의 상위 50개 브랜드를 조회합니다. 결과에서 분류명을 확인하세요. 조회 한 번에 API를 최대 2회 호출합니다. 24초 이상 지연되면 다시 시도해 주세요.</small></p></details><script>if(location.hash==='#live'){document.getElementById('live').open=true;document.getElementById('live').scrollIntoView()}</script>${error?'<script>document.getElementById("live").scrollIntoView()</script>':""}`,item)
}
class Notice extends Error{}
function check(ok){if(!ok)throw new Notice('순위 자료가 누락되었거나 형식이 다릅니다. 잠시 후 다시 조회하세요.')}
async function read(path,key){
 const r=await fetch('https://www.genrank.com/api/v2/'+path,{redirect:'error',headers:{Authorization:'Bearer '+key,Accept:'application/json'},signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw new Notice(( {401:'키를 확인해 주세요. 공백이나 폐기된 키인지 확인하세요.',403:'이 키의 조회 권한을 확인하세요.',429:'호출 한도에 도달했습니다. 한도가 회복된 후 다시 시도하세요.',404:'분류의 기록이 없습니다.',503:'GenRank에서 자료를 갱신 중입니다.'}[r.status]||'공식 API 조회에 실패했습니다.')+' ('+r.status+')')
 const data=await r.json()
 check(!data.meta?.language||data.meta.language==='ko')
 return data
}
function result(d,cat){
 check(d.category?.key===cat&&d.category.name_ko&&d.weeks?.length>0&&d.weeks.length<=3&&Array.isArray(d.entities)&&Array.isArray(d.points))
 const dates=d.weeks.map(w=>w.week_start)
 dates.forEach((t,i)=>check(/^\d{4}-\d\d-\d\d$/.test(t)&&new Date(t).getUTCDay()===0&&(!i||t>dates[i-1])&&/^\d+/.test(d.weeks[i].methodology_version)))
 const last=dates.at(-1),major=i=>String(d.weeks.at(i).methodology_version).split('.')[0]
 const rows=d.entities.map(e=>{
 check(typeof e.name==='string'&&e.name&&e.id)
 const ranks=dates.map((t,i)=>{
 const pts=d.points.filter(p=>p.entity_id===e.id&&p.week_start===t)
 check(pts.length<=1)
 if(!pts.length||major(i)!==major(-1))return null
 check(Number.isInteger(pts[0].rank)&&pts[0].rank>0)
 return pts[0].rank})
 return {name:e.name,ranks}
 }).filter(e=>e.ranks.at(-1)!=null&&e.ranks.at(-1)<=50).sort((a,b)=>a.ranks.at(-1)-b.ranks.at(-1))
 check(rows.length)
 const name=d.category.name_ko
 const series=rows.filter(e=>dates.length===3&&dates.every((t,i)=>!i||Date.parse(t)-Date.parse(dates[i-1])===604800000)&&e.ranks.every(Boolean))
 const stale=series.filter(e=>e.ranks[1]!==e.ranks[2])
 const changed=stale.map(e=>`<li><button class=outline onclick="el('brand').selectedIndex=${rows.indexOf(e)};el('rank').value=${e.ranks[1]};show();el('claim').scrollIntoView({block:'center'})">${esc(e.name)} · ${e.ranks[1]}위 → ${e.ranks[2]}위</button></li>`).join('')
 return page(`<h1>${esc(name)}</h1><p>한국판 · ${last} 주 기준 · 공식 API 조회 성공</p>
 <section><h2>지난주 광고를 그대로 쓴다면?</h2>
 ${series.length?`<p>세 주를 비교할 수 있는 ${series.length}개 중 <b>${stale.length}개</b>는 지난주 순위 문구를 바꿔야 합니다.</p><p class=sub>${dates[1]} → ${last} · <a href="${index}c/${esc(cat)}">출처: GenRank.com ↗</a></p>${changed?'<details open><summary>브랜드를 누르면 지난주 문구를 교정합니다</summary><ul>'+changed+'</ul></details>':''}`:'<p>연속 3주 자료가 부족해 지난주와의 일괄 비교는 보류합니다. 아래에서 기준 주 순위를 확인하세요.</p>'}</section>
 ${panel([{name,cat,rows,dates,type:'공식 API 조회'}])}<a href="/demo#live">다시 조회하기</a>`,{brand:esc(name),id:"bread"})
}
function panel(data){
 return `<article>
 <div class=line><b id=cat></b><a href="${index}c/${esc(data[0].cat)}" id=source target=_blank rel=noreferrer>GenRank.com 원문 ↗</a></div>
 <small id=period></small>
 <label>브랜드<select id=brand></select></label>
 <div class=pair><label>광고에 적힌 순위<input type=number min=1 step=1 id=rank value=1></label><label>주장한 기간<select id=span><option value=1>기준 주</option><option value=3>3주 연속</option></select></label></div>
 <div id=trend></div>
 <div class=proof aria-live=polite><div id=claim></div><strong id=verdict></strong><p id=why></p></div>
 <hr><b>기록으로 확인한 문구</b><output id=out></output>
 <div class=pair><button id=copy>문구 복사</button><button id=save>검증 카드 저장</button></div><p class=sub id=note role=status></p>
 <p id=insight></p><button class=outline id=remember>이 순위 저장하고 다음 조회와 비교</button><p role=status id=compare></p>
 <small>순위는 AI 답변에 등장한 브랜드 기준입니다. 상품이나 진료의 품질을 평가하지 않습니다. 원문은 갱신되므로 게시 전 측정 주와 정정 여부를 확인하세요.</small></article>
 <script>
 const sets=${JSON.stringify(data).replaceAll('<','\\u003c')},el=id=>document.getElementById(id);
 let current;
 function selectSet(i){
 current=sets[i];document.querySelectorAll('.tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 el('cat').textContent=current.name;el('source').href='https://www.genrank.com/ko-kr/c/'+current.cat;
 el('period').textContent='한국판 · '+current.dates.at(-1)+' 주 기준 · '+current.type;
 el('brand').replaceChildren(...current.rows.map((e,j)=>new Option(e.name,j)));el('rank').value=1;el('span').value=current.type==='API 조회 기록'?3:1;show()
 }
 function show(){
 const {dates,rows,name}=current,e=rows[el('brand').selectedIndex],n=el('rank').valueAsNumber,r=e.ranks.at(-1),three=el('span').value==='3',valid=Number.isSafeInteger(n)&&n>0;
 const full=dates.length===3&&dates.every((d,i)=>!i||Date.parse(d)-Date.parse(dates[i-1])===604800000)&&e.ranks.every(Boolean);
 const same=full&&e.ranks.every(v=>v===r),unknown=three&&!full&&n===r,ok=n===r&&(!three||same);
 el('trend').innerHTML=dates.map((d,i)=>'<div><small>'+d.slice(5).replace('-','.')+'</small><b>'+(e.ranks[i]?e.ranks[i]+'위':'미확인')+'</b></div>').join('');
 el('claim').textContent=valid?'검토 문구  “'+e.name+' '+(three?'3주 연속 ':'')+n+'위”':'';
 el('verdict').textContent=!valid?'양의 정수를 입력하세요':unknown?'3주 연속 확인 보류':ok?'기록 일치 · '+(three?'3주 연속 ':'')+r+'위':n!==r?n+'위 → '+r+'위로 수정':'연속 표현 삭제';
 document.querySelector('.proof').classList.toggle('bad',!ok);
 el('why').textContent=!valid?'':unknown?'비교할 수 있는 기록이 부족해 기준 주만 표시합니다.':three&&!same?'세 주 모두 같은 순위일 때만 연속 표현을 쓸 수 있습니다.':ok?'선택한 기간의 기록과 일치합니다.':'기준 주의 실제 순위로 바꿨습니다.';
 el('out').textContent=valid?'한국판 '+name+' · '+dates.at(-1)+' 주 기준\\n'+e.name+' AI 추천 '+(three&&same?'3주 연속 ':'')+r+'위.\\n출처: GenRank.com':'';
 const comparable=full&&e.ranks.every(Boolean);
 el('insight').textContent=comparable?'3주 모두 성립하는 범위는 '+Math.max(...e.ranks)+'위 이내입니다. '+(valid?'입력한 순위와 일치한 주는 '+e.ranks.filter(x=>x===n).length+'주입니다.':''):'세 주의 비교 가능한 기록이 부족해 범위 계산을 보류합니다.';
 const storeKey='rp.history.'+current.cat+'.'+e.name;
 el('compare').textContent='';
 try{const old=JSON.parse(localStorage.getItem(storeKey));if(old){const gap=old.rank-r;el('compare').textContent=old.day>dates.at(-1)?'더 최근에 저장한 기록이 있습니다.':old.day+' 저장 당시 '+old.rank+'위 → '+dates.at(-1)+' 기준 '+r+'위 · '+(gap===0?'변동 없음':Math.abs(gap)+'계단 '+(gap>0?'상승':'하락'))}}catch{}
 el('remember').onclick=()=>{try{const old=JSON.parse(localStorage.getItem(storeKey));if(old&&old.day>dates.at(-1))return;localStorage.setItem(storeKey,JSON.stringify({day:dates.at(-1),rank:r}));el('compare').textContent='이 기기에 기준 순위를 저장했어요. 다음 주 같은 분류와 브랜드를 조회하면 변화를 표시합니다.'}catch{el('compare').textContent='이 브라우저에서 저장할 수 없습니다.'}};
 el('save').disabled=el('copy').disabled=!valid;el('note').textContent=''
 }
 document.querySelectorAll('.tabs button').forEach((b,i)=>b.onclick=()=>selectSet(i));
 el('rank').oninput=el('brand').onchange=el('span').onchange=show;selectSet(0);
 el('copy').onclick=async()=>{try{await navigator.clipboard.writeText(el('out').textContent+'\\n'+el('source').href);el('note').textContent='출처 링크와 함께 복사했습니다.'}catch{const range=document.createRange();range.selectNodeContents(el('out'));getSelection().removeAllRanges();getSelection().addRange(range);el('note').textContent='선택된 문구를 직접 복사하세요.'}}
 el('save').onclick=()=>{
 const c=document.createElement('canvas');c.width=1200;c.height=750;const g=c.getContext('2d');g.fillStyle='#103f36';g.fillRect(0,0,1200,750);
 function line(t,y,size,color='#fff'){g.fillStyle=color;g.font='bold '+size+'px sans-serif';g.fillText(t,65,y,1070)}
 line('✓ RankProof     /     '+current.type,95,37,'#d5ff93');el('out').textContent.split('\\n').forEach((s,i)=>line(s,215+i*110,i===1?65:40));
 line(current.dates.map((d,i)=>d.slice(5)+'  '+(current.rows[el('brand').selectedIndex].ranks[i]||'–')+'위').join('     /     '),545,38,'#d5ff93');
 line(el('source').href,640,29);line('AI 답변 내 추천 순위입니다. 게시 전 원문에서 측정 주를 확인하세요.',699,25);
 const a=document.createElement('a');a.download='RankProof-'+current.dates.at(-1)+'.png';a.href=c.toDataURL();a.click();el('note').textContent='PNG 카드 저장을 요청했습니다.'
 }
 </script>`
}
// Each edge is an observed co-mention, never an inferred zero.
const named=['컴포즈커피','더벤티','스타벅스','빽다방','투썸','메가커피','이디야','성심당','이성당','삼송빵집','뚜레쥬르','파리바게뜨','블루보틀','폴바셋','테라로사']
const counts=[57,30,29,49,54,45,30,28,29,24,22,20,18,19,17]
const serviceCounts=[[8,13,10,11,10,5],[8,5,6,5,6,0],[0,6,9,3,7,4],[6,13,10,8,9,3],[7,11,12,8,10,6],[6,8,9,9,7,6],[4,5,8,4,5,4],[5,4,6,7,6,0],[4,5,5,8,5,2],[6,2,4,8,4,0],[4,4,6,4,4,0],[3,3,6,4,4,0],[3,5,0,4,4,2],[4,6,1,3,3,2],null]
const pairData={serviceCounts,label:'카페 및 베이커리',key:'places-cafes',period:'2026.12.27 주 기준 · 최근 4주',names:named,counts,edges:[[0,1,30],[0,2,19],[0,3,47],[0,4,35],[0,5,41],[0,6,28],[3,1,28],[3,5,35],[3,4,29],[3,2,18],[3,6,25],[4,2,27],[4,6,27],[4,13,13],[4,12,10],[4,14,8],[1,5,25],[7,8,24],[7,9,18],[8,9,20],[8,10,9],[8,11,9],[9,10,12],[9,11,11],[10,11,20],[12,13,13],[12,14,13],[13,14,10]]}
function choices(d,a){
 return d.edges.filter(([i,j])=>i===a||j===a).map(([i,j,both])=>{
 const id=i===a?j:i,plus=d.counts[id]-both
 return {id,both,plus,total:d.counts[a]+plus,ratio:both/d.counts[id]}
 })
}
async function answerPairs(cat,label,key){
 const q=await read('categories/'+cat+'/questions?language=ko&limit=50',key)
 const slugs=[...new Set((q.questions||[]).filter(x=>x.status==='active'&&!x.region_id&&/^[a-zA-Z0-9_-]+$/.test(x.slug)).map(x=>x.slug))].slice(0,12)
 if(!slugs.length)throw new Notice('비교 가능한 전국 질문이 없습니다.')
 const bulk=await read('questions/results?language=ko&slugs='+slugs.join(','),key)
 const rows=(bulk.results||[]).filter(x=>slugs.includes(x.question?.slug)&&/^\d{4}-\d\d-\d\d$/.test(x.week_start))
 const latest=rows.map(x=>x.week_start).sort().pop(),seen=new Set(),answers=[],freq=new Map(),refs=[]
 for(const r of rows){
 if(r.week_start!==latest||r.methodology_version!==rows.find(rr=>rr.week_start===latest).methodology_version||seen.has(r.question.slug))continue
 seen.add(r.question.slug)
 let ok=0
 for(const ans of r.responses||[]){
 if(ans.status!=='ok'||ans.week_start!==latest||!Array.isArray(ans.entities))continue
 const ids=new Set()
 for(const e of ans.entities){
 if(!e.id||!e.name||typeof e.name!=='string'||ids.has(e.id))continue
 ids.add(e.id)
 const f=freq.get(e.id)||{name:e.name,n:0,id:e.id}
 f.n++;freq.set(e.id,f)
 }
 answers.push({ids,slug:r.question.slug});ok++
 }
 if(ok)refs.push([r.question.slug,r.question.text,ok])
 }
 const top=[...freq.values()].sort((a,b)=>b.n-a.n).slice(0,20)
 if(top.length<2)throw new Notice('같은 주의 성공 응답에서 브랜드 두 곳을 찾지 못했습니다. 다른 분류를 선택하세요.')
 const edges=[]
 top.forEach((a,i)=>top.forEach((b,j)=>{if(i<j)edges.push([i,j,answers.filter(x=>x.ids.has(a.id)&&x.ids.has(b.id)).length])}))
 return {key:cat,label,period:latest+' 주 · '+refs.length+'개 질문 · 성공 답변 '+answers.length+'개',names:top.map(x=>x.name),counts:top.map(x=>x.n),edges,refs,sets:answers.map(x=>[x.slug,top.flatMap((e,i)=>x.ids.has(e.id)?[i]:[])])}
}
function receipt(d,a=0,b=1){
 const link=index+'c/'+d.key,initial=choices(d,a).find(p=>p.id===b),field=i=>esc(d.names[i])
 const challenge=!d.refs&&a===0&&b===1
 const alt=choices(d,a).filter(x=>x.id!==b).sort((x,y)=>y.plus-x.plus)[0]
 return new Response(`<!doctype html><html lang=ko><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1"><title>${field(a)}와 ${field(b)}의 겹침 영수증 | RankProof</title>
 <meta name=description content="두 브랜드가 함께 등장한 AI 답변을 한 번만 세어, 두 번째 브랜드가 더하는 답변 수를 확인하세요."><meta property="og:image" content="${base}/preview/pair.png"><meta property="og:title" content="${field(a)}와 ${field(b)}를 함께 고르면?"><meta property="og:description" content="두 브랜드의 겹치는 AI 답변을 빼고 비교해 보세요.">
 <style>*{box-sizing:border-box}body{background:#efede4;color:#162e29;font:16px/1.55 system-ui,"Noto Sans CJK KR",sans-serif;word-break:keep-all;overflow-wrap:anywhere;margin:0}main{max-width:630px;margin:auto;padding:14px 16px 60px}header,footer,.top,.row,.legend,.actions,.inputs{display:flex;justify-content:space-between;align-items:center;gap:8px}header,footer{font-size:14px;padding-bottom:11px;border-bottom:2px solid}footer{margin-top:28px}header b{font-size:19px;letter-spacing:-1px}header a:first-child{text-decoration:none;margin-right:auto}a{color:inherit;text-underline-offset:3px}.kicker{margin-top:20px;color:#92501f;font-size:13px;font-weight:bold}h1{font-family:"Noto Serif CJK KR",serif;font-size:clamp(29px,6vw,43px);line-height:1.26;letter-spacing:-.055em;margin:7px 0}em{color:#ab391b;font-style:normal}p{margin:10px 0;font-size:15px}.meta,small,.legend,#notice{font-size:12px;color:#495f57}.meta{margin:9px 0}section{background:#fffef9;padding:16px 21px;margin:14px 0;box-shadow:0 4px 12px #37250810;border-block:4px dotted #ddd9c9}.top{font-size:13px;border-bottom:1px dashed #8d9384;padding-bottom:9px}.top strong{letter-spacing:.16em}.inputs{margin:12px 0}.inputs label,.actions button{flex:1;min-width:0}label{font-size:13px;font-weight:600;display:block}button,select,input{color:inherit;font:inherit;font-weight:bold;border-radius:8px;padding:11px 6px;width:100%;border:1px solid #a6b0a3;background:white}select,input{margin-top:4px;font-size:16px}button,summary,select{cursor:pointer}button{background:#133c30;color:#f5ffd8;border:1px solid #133c30}button:hover{filter:brightness(1.15)}.row{font-size:15px;margin:4px 0}.row b{font:700 19px monospace;white-space:nowrap}.minus{color:#a73514}.total{border-top:1px dashed #8d9384;padding-top:10px;margin-top:12px;font-weight:bold}.total b{font:700 25px system-ui}#added{color:#126040}#bar{display:flex;height:20px;border-radius:3px;overflow:hidden;margin:14px 0 4px}#bar i{background:#195543}#bar i+i{background:repeating-linear-gradient(125deg,#a5ac9e 0 3px,#e8eae3 3px 6px)}#bar i:last-child{background:#eb862b}#swap{margin-top:12px}.actions button,#clear{background:transparent;color:#174538;border-color:#a9b5ac;font-size:14px;padding:9px 1px}.actions button[aria-pressed=true]{background:#133c30;color:white}#delta:not(:empty){padding:9px;background:#eaf1cb;font-weight:bold;font-size:14px}#delta:empty{display:none}h2{letter-spacing:-.04em;margin:26px 0 12px;font-size:22px}#board button{background:transparent;border:0;border-bottom:1px solid #c6cbbe;border-radius:0;display:flex;justify-content:space-between;gap:8px;color:inherit;font-size:15px;text-align:left}#board button[aria-current=true]{background:#dae8c2}#board span{font-weight:400;white-space:nowrap}details{margin:16px 0;padding:16px 0;border-top:1px solid #b3b4a6}summary{font-weight:bold}#refs a{display:block;margin:12px 0}#query input{margin-bottom:10px}:focus-visible{outline:3px solid #dc7a13}@media(max-width:370px){main{padding-inline:10px}section{padding:12px}header{font-size:12px}select{font-size:14px}.legend{font-size:11px}}
#stress:not(:empty){font-size:14px;padding:10px 0;border-block:1px dashed #bfc3b7}#target{margin-block:12px}#target label{display:flex;align-items:center;justify-content:space-between;gap:10px}#target input{width:94px}#possible{font-weight:bold;color:#723619}
header{flex-wrap:wrap}header a{white-space:nowrap}select,input,video{max-width:100%}#board button{flex-wrap:wrap}#board span{margin-left:auto}#refs a{overflow-wrap:anywhere}#target input{flex-shrink:0}#live,#query{scroll-margin-top:15px}button,summary{cursor:pointer}
@media(max-width:480px){header{gap:8px;font-size:12px}header b{font-size:16px}input,select{font-size:16px}button{min-height:44px}#paper .row{gap:4px}.legend{gap:3px}.inputs label{font-size:13px}.actions button{font-size:13px}#paper .row b{flex-shrink:0}}
</style>
 <main><header><a href="/"><b>RankProof</b></a><a href="/check/bread">문구 교정</a><a href="#query" onclick="document.getElementById('query').open=true">API 조회</a><a href="/watch">시연 ↗</a></header>
 <div class=kicker>제휴 기획자를 위한 겹침 영수증</div>
 <h1>${challenge?'30번 나온 더벤티가<br>더한 답변은 <em>0개.</em>':'두 번째 브랜드가<br>더한 답변은 <em>'+initial.plus+'개.</em>'}</h1>
 <p>${challenge?'컴포즈커피가 나온 답변에 더벤티가 나온 30개가 모두 들어 있어요. 29번 나온 스타벅스로 바꾸면 어떨까요?':'행사에 두 브랜드를 초대하기 전, 두 곳이 서로 다른 AI 답변에 얼마나 등장했는지 비교해 보세요.'}</p>
 <div class=meta><a href="${link}">${esc(d.label)} ↗</a> · ${esc(d.period)}</div>
 <section>
 <div class=top><strong>겹침 영수증</strong><span>${d.refs?'API 직접 조회':'공개 기록 표본'}</span></div>
 <div class=inputs><label>먼저 고른 곳<select id=first>${d.names.map((n,i)=>`<option value="${i}" ${i===a?'selected':''}>${esc(n)}</option>`).join('')}</select></label>
 <label>두 번째 후보<select id=second>${choices(d,a).map(x=>`<option value="${x.id}" ${x.id===b?'selected':''}>${field(x.id)}</option>`).join('')}</select></label></div>
 <div id=paper aria-live=polite>
 <div class=row><span id=one>${field(a)}</span><b id=na>${d.counts[a]}</b></div>
 <div class=row><span id=two>${field(b)}</span><b id=nb>+ ${d.counts[b]}</b></div>
 <div class="row minus"><span>같은 답변에서 함께 언급</span><b id=both>− ${initial.both}</b></div>
 <div id=bar aria-hidden=true></div>
 <div class=legend><span id=left></span><span id=middle></span><span id=right></span></div>
 <div class="row total"><span>중복을 뺀 답변</span><b id=sum>${initial.total}개</b></div>
 <div class=row><span>두 번째만 나온 답변</span><b id=added>+${initial.plus}개</b></div></div>
 <button id=swap>${challenge?'스타벅스로 바꿔 보기':alt?field(alt.id)+' 비교하기':'선택한 조합 확인'}</button>
 <p id=delta role=status></p>
 <div id=stress></div>
 <div class=meta><a href="${link}">출처: GenRank.com ↗</a> · ${esc(d.period)}</div>
 <div class=actions><button id=copy>근거 복사</button><button id=pin>기록 보관</button><button id=csv>CSV 저장</button></div>
 <div id=notice role=status></div></section>
 <small>같은 AI 답변에 두 곳이 등장하면 한 번만 셉니다. 사람 수나 매출, 제휴 효과를 뜻하지 않습니다.</small>
 <h2>이번 제휴의 목적은?</h2>
 <div class=actions><button id=fresh aria-pressed=true>다른 답변 찾기</button><button id=shared aria-pressed=false>함께 나온 곳 찾기</button></div>
 <p id=reason>${alt?field(alt.id)+'를 더하면 중복을 뺀 답변이 '+alt.total+'개입니다.':''}</p>
 <div id=target><label>두 번째 후보로 더하고 싶은 답변 수<input id=goal type=number inputmode=numeric min=1 max=10000 value=10></label><p id=possible></p></div>
 <div id=board></div>
 <small>${d.refs?'성공 답변에서 언급 횟수가 많은 최대 20개 브랜드만 비교합니다.':'공개 표에서 함께 나온 횟수를 확인한 15개 브랜드의 일부 조합만 비교합니다. 빠진 조합은 0으로 간주하지 않습니다.'}</small>
 <div id=history hidden><h2>지난번에 고른 조합</h2><div id=items></div><button id=clear>이 기기의 비교 기록 지우기</button></div>
 <details><summary>계산 근거와 표본 보기</summary><p>첫째 언급 수 + 둘째 언급 수 − 함께 나온 수 = 둘 중 하나라도 나온 답변 수. 둘째만 나온 수는 둘째 언급 수에서 겹친 수를 뺍니다.</p>
 ${d.refs?'<p>최근 동일한 주의 성공 답변만 집계합니다. 아래 숫자는 질문별로 두 번째 브랜드만 나온 답변 수입니다.</p><div id=refs></div>':'<p>GenRank.com 한국판 2026년 50~53주 카페 및 베이커리의 ‘함께 언급된 브랜드’ 표를 사용합니다. 아래 API 직접 조회는 한 주의 질문 표본이므로 4주 기록과 구분합니다.</p>'}<a href="${link}">분류 원문 ↗</a> · <a href="https://www.genrank.com/data/api">API v2 문서 ↗</a></details>
 <details id=query><summary>다른 분류를 직접 계산하기 · API</summary>
 <form method=post action=/pairs autocomplete=off><label>한국판 분류<input name=q required minlength=2 maxlength=100 placeholder="카페 및 베이커리"></label><label>개인 GenRank 키<input type=password name=key required maxlength=256 autocomplete=off></label>
 <p>전국 질문 최대 12개를 최대 세 번의 API 호출로 확인합니다. 질문별로 조회 한도가 차감됩니다. 키와 답변 원문은 저장하지 않습니다.</p><button>최근 한 주 계산하기</button></form></details>
 <footer><a href="/check/bread">광고 문구 교정실 ↗</a><a href="${link}">GenRank.com ↗</a></footer></main>
 <script>const data=${JSON.stringify(d).replaceAll('<','\\u003c')},choices=${choices.toString()},firstId=${a},secondId=${b},url=${JSON.stringify(link)};
 const $=id=>document.getElementById(id),name=i=>data.names[i],storage='rankproof.duo.3'
let a=firstId,b=secondId,together=false,records=[]
const offline=location.protocol==='file:'
if(offline){
 document.querySelectorAll('a[href^="/"]').forEach(x=>x.hidden=true)
 $('query').hidden=true
 document.querySelector('.kicker').textContent='RankProof / 오프라인 체험 · 실제 저장 기록'
}
try{records=JSON.parse(localStorage.getItem(storage)||'[]');if(!Array.isArray(records))records=[]}catch{}
const ranked=()=>choices(data,a).sort((x,y)=>together?y.both-x.both:y.plus-x.plus)
const picked=()=>ranked().find(x=>x.id===b)
function draw(previous){
 const list=ranked(),p=picked(),best=list[0],other=list.find(x=>x.id!==b),slug=data.key
 $('one').textContent=name(a);$('two').textContent=name(b)
 $('na').textContent=data.counts[a];$('nb').textContent='+ '+data.counts[b];$('both').textContent='− '+p.both
 $('sum').textContent=p.total+'개';$('added').textContent='+'+p.plus+'개'
 $('bar').replaceChildren(...[data.counts[a]-p.both,p.both,p.plus].map(n=>{const i=document.createElement('i');i.style.width=n/p.total*100+'%';return i}))
 $('left').textContent='첫째만 '+(data.counts[a]-p.both);$('middle').textContent='공통 '+p.both;$('right').textContent='둘째만 '+p.plus
 $('second').replaceChildren(...choices(data,a).map(x=>new Option(name(x.id),x.id,false,x.id===b)))
 $('swap').hidden=!other
 let next=(!data.refs&&a===0&&b===1&&!together)?2:other?.id
 if(other){$('swap').textContent=name(next)+' 후보로 바꾸기';$('swap').onclick=()=>change(next)}
 const delta=previous?p.total-previous.total:0
 $('delta').textContent=previous?name(previous.id)+' → '+name(b)+' · 중복 제외 '+previous.total+'개 → '+p.total+'개 ('+(delta>0?'+':'')+delta+'개)':''
 $('notice').textContent=''
 $('stress').textContent=''
 if(data.refs){
 const alone=data.sets.filter(([s,ids])=>ids.includes(b)&&!ids.includes(a))
 const per=data.refs.map(([slug,text])=>({text,num:alone.filter(([s])=>s===slug).length})).sort((x,y)=>y.num-x.num)
 $('stress').textContent=p.plus?'“'+per[0].text+'” 질문을 빼면 추가 답변은 '+(p.plus-per[0].num)+'개입니다. 이 질문 하나에서 '+per[0].num+'개가 나왔어요.':'이 표본에서는 두 번째만 나온 답변이 없습니다.'
 }else if(data.serviceCounts[b]&&p.plus){
 const most=Math.max(...data.serviceCounts[b]),low=Math.max(0,p.plus-most)
 $('stress').textContent='AI 서비스 한 곳을 빼면? '+(low?'최소 '+low+'개는 남아요.':'추가 답변이 남는다고 단정할 수 없어요.')+' 한 서비스가 언급한 최대 '+most+'개를 전부 빼 본 보수적 계산입니다.'
 }
 $('target').hidden=together
 targets()
 $('reason').textContent=name(a)+' 기준, 비교한 '+list.length+'곳 중 '+name(best.id)+(together?'와 함께 나온 답변이 '+best.both+'개로 가장 많습니다.':'만 더하는 답변이 '+best.plus+'개로 가장 많습니다.')
 $('board').replaceChildren(...list.map(x=>{const btn=document.createElement('button'),span=document.createElement('span');btn.textContent=name(x.id);span.textContent='공통 '+x.both+' · 추가 +'+x.plus;btn.append(span);btn.setAttribute('aria-current',x.id===b);btn.onclick=()=>{change(x.id);$('paper').scrollIntoView({block:'center'})};return btn}))
 $('fresh').setAttribute('aria-pressed',!together);$('shared').setAttribute('aria-pressed',together)
 if(data.refs)$('refs').replaceChildren(...data.refs.map(([slug,text,n])=>{const link=document.createElement('a');link.href='https://www.genrank.com/ko-kr/q/'+encodeURIComponent(slug);const count=data.sets.filter(([s,ids])=>s===slug&&ids.includes(b)&&!ids.includes(a)).length;link.textContent=text+' · '+count+'/'+n+'개 ↗';return link}))
 if(!offline&&!data.refs&&location.hash!=="#query"){try{history.replaceState(null,'','/duo/'+a+'/'+b)}catch{}}
 if(a!==0||b!==1||data.refs){
 document.querySelector('h1').textContent=name(b)+'만 나온 답변은 '+p.plus+'개.'
 document.querySelector('main>p').textContent=name(b)+'가 나온 '+data.counts[b]+'개 중 '+p.both+'개는 '+name(a)+'도 함께 나왔습니다.'
 }else{document.querySelector('h1').innerHTML='30번 나온 더벤티가<br>더한 답변은 <em>0개.</em>';document.querySelector('main>p').textContent='컴포즈커피가 나온 답변에 더벤티가 나온 30개가 모두 들어 있어요. 29번 나온 스타벅스로 바꾸면 어떨까요?'}
 saved()
}
function targets(){
 const n=$('goal').valueAsNumber,all=ranked(),met=all.filter(x=>x.plus>=n)
 $('possible').textContent=Number.isInteger(n)&&n>=1&&n<=10000?all.length+'곳 중 '+met.length+'곳 충족 · '+(met.length?met.map(x=>name(x.id)).join(', '):'현재 후보 중 최대 '+Math.max(...all.map(x=>x.plus))+'개'):'1~10,000 사이의 정수를 입력하세요.'
}
$('goal').oninput=targets
function change(id){const prev=picked();b=id;draw(prev)}
$('first').onchange=()=>{a=+$('first').value;b=ranked()[0].id;draw()}
$('second').onchange=()=>change(+$('second').value)
$('fresh').onclick=()=>{together=false;draw()}
$('shared').onclick=()=>{together=true;draw()}
function sentence(){const p=picked();return data.label+' · '+data.period+' | '+name(a)+' '+data.counts[a]+'개 + '+name(b)+' '+data.counts[b]+'개 − 함께 나온 '+p.both+'개 = AI 답변 '+p.total+'개. '+name(b)+'만 나온 답변 '+p.plus+'개. 출처: GenRank.com '+url}
$('copy').onclick=async()=>{let line=sentence();try{await navigator.clipboard.writeText(line);$('notice').textContent='출처를 포함해 복사했습니다.'}catch{$('notice').textContent=line;let r=document.createRange();r.selectNodeContents($('notice'));getSelection().removeAllRanges();getSelection().addRange(r)}}
function saved(){
 $('history').hidden=!records.length
 $('items').replaceChildren(...records.map(x=>{let line=document.createElement('p');line.textContent=x.line;if(x.cat===data.key&&x.first===name(a)&&x.second===name(b)&&x.period!==data.period&&x.live===!!data.refs)line.textContent+=' | 현재 추가 답변 '+picked().plus+'개 (질문과 응답 표본은 달라질 수 있음)';return line}))
}
$('pin').onclick=()=>{let line=sentence();records=[{line,first:name(a),second:name(b),cat:data.key,period:data.period,live:!!data.refs},...records.filter(x=>x.line!==line)].slice(0,8);try{localStorage.setItem(storage,JSON.stringify(records));$('notice').textContent='이 기기에 보관했습니다. 아래에서 최근 8건을 볼 수 있어요.'}catch{$('notice').textContent='이 탭에서만 유지됩니다.'}saved()}
$('clear').onclick=()=>{records=[];try{localStorage.removeItem(storage)}catch{}saved()}
$('csv').onclick=()=>{
 const quote=x=>'"'+String(x).replace(/^[\\s]*[=+@-]/,s=>"'"+s).replaceAll('"','""')+'"'
 const rows=[['분류','기간','기준','기준 답변','후보','후보 답변','공통','추가','합계','출처'],...ranked().map(x=>[data.label,data.period,name(a),data.counts[a],name(x.id),data.counts[x.id],x.both,x.plus,x.total,url])]
 let link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\\ufeff'+rows.map(xs=>xs.map(quote).join(',')).join('\\r\\n')],{type:'text/csv;charset=utf-8'}));link.download='RankProof.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000)
}
$('query').querySelector('form').onsubmit=()=>{$('query').querySelector('button').textContent='질문별 답변을 집계하고 있습니다…'}
if(location.hash==='#query')$('query').open=true
draw()
</script></html>`,{headers})
}

export default {async fetch(req,env){
 const url=new URL(req.url),saved=env.GENRANK_API_KEY?.trim()
 const pick=snapshots.find(x=>url.pathname==='/check/'+x.id)
 if(req.method==='GET'&&pick)return home(!!saved,'',pick)
 if(req.method==='GET'&&url.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml')
 if(req.method==='GET'&&url.pathname==='/sitemap.xml')return new Response('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/','/pairs-archive','/watch','/demo',...pairData.edges.map(([i,j])=>'/duo/'+i+'/'+j),...snapshots.map(x=>'/check/'+x.id)].map(path=>'<url><loc>'+base+path+'</loc></url>').join('')+'</urlset>',{headers:{'content-type':'application/xml'}})
 const img=/^\/preview\/([a-z]+)\.png$/.exec(url.pathname)
 if(img&&Object.hasOwn(pics,img[1]))return new Response(Uint8Array.from(atob(pics[img[1]]),x=>x.charCodeAt(0)),{headers:{'content-type':'image/png'}})
 if(req.method==='GET'&&url.pathname==='/watch')return page(`<h1>두 번째 브랜드를 고르기 전에</h1><p>더벤티와 스타벅스의 추가 답변 수를 비교하고, 성심당의 질문별 순위와 전체 순위를 확인해 보세요. 출처: GenRank.com · API v2</p><video style="width:100%;height:auto;background:#103f36" controls playsinline preload="metadata" src="/demo.mp4"></video><p><a href="/">조합 분석하기 →</a> · <a href="/check/bread">문구 교정하기 →</a></p>`,{brand:"시연 영상 · 겹침 영수증",id:"pair"})
 if(['GET','HEAD'].includes(req.method)&&url.pathname==='/demo.mp4'){
 const bytes=Uint8Array.from(atob(movie),x=>x.charCodeAt(0)),len=bytes.length;
 const m=/^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range')||'');
 const start=m?+m[1]:0,end=m&&m[2]?Math.min(+m[2],len-1):len-1;
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+len}})
 return new Response(req.method==='HEAD'?null:bytes.slice(start,end+1),{status:m?206:200,headers:{'Content-Type':'video/mp4','Content-Length':String(end-start+1),'Accept-Ranges':'bytes',...(m?{'Content-Range':'bytes '+start+'-'+end+'/'+len}:{})}})
 }
 if(req.method==='GET'&&url.pathname==='/demo')return home(!!saved)
 if(req.method==='GET'&&url.pathname==='/pairs-archive')return receipt(pairData)
 const m=/^\/duo\/(\d+)\/(\d+)$/.exec(url.pathname)
 if(req.method==='GET'&&m&&choices(pairData,+m[1]).some(x=>x.id===+m[2]))return receipt(pairData,+m[1],+m[2])
 if(req.method!=='POST'||!['/lookup','/pairs'].includes(url.pathname))return new Response('Not found',{status:404})
 if(req.headers.get('origin')!==url.origin||!req.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')||Number(req.headers.get('content-length'))>4096)return new Response('Forbidden',{status:403})
 try{
 const f=await req.formData(),key=saved||String(f.get('key')||'').trim(),q=String(f.get('q')||'').trim()
 if(!/^grk_[!-~]{1,252}$/.test(key))throw new Notice('grk_로 시작하는 API 키를 확인하세요.')
 if(q.length<2||q.length>100)throw new Notice('분류명을 2~100자로 입력하세요.')
 const a=await read('categories?language=ko&limit=20&q='+encodeURIComponent(q),key)
 if(!a.categories?.length)throw new Notice('일치하는 분류가 없습니다. 다른 검색어를 입력하세요.')
 const cat=(a.categories.find(c=>c.name_ko===q||c.key===q)||a.categories[0]).key
 check(/^[a-zA-Z0-9_-]+$/.test(cat))
 if(url.pathname==='/pairs')return receipt(await answerPairs(cat,a.categories.find(c=>c.key===cat)?.name_ko||cat,key))
 return result(await read('categories/'+cat+'/history?language=ko&weeks=3&top=50',key),cat)
 }catch(e){if(url.pathname==='/pairs')return page(`<h1>조합을 계산하지 못했어요</h1><p>${esc(e instanceof Notice?e.message:'응답 지연 또는 형식 오류입니다. 잠시 후 다시 시도하세요.')}</p><a href="/#query">다시 조회</a> · <a href="/">공개 기록 보기</a>`)
 return home(!!saved,e instanceof Notice?e.message:'GenRank 응답을 확인할 수 없습니다. 잠시 후 다시 시도하세요.')}
}}

