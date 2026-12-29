const movie=/*MOVIE*/""
const headers={'content-type':'text/html; charset=utf-8','cache-control':'private, no-store','referrer-policy':'same-origin','x-content-type-options':'nosniff','content-security-policy':"default-src 'none'; media-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'self'"}
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const page=body=>new Response(`<!doctype html><html lang=ko><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><meta name=description content="광고 속 AI 추천 순위와 3주 연속 표현을 GenRank 한국판 기록과 대조하고 출처가 담긴 검증 카드를 만드세요."><title>RankProof | 광고 속 AI 추천 순위 검증</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f4f4ec;color:#123e36;font:16px/1.5 system-ui,"Noto Sans CJK KR",sans-serif;word-break:keep-all;overflow-wrap:anywhere}main{max-width:900px;margin:auto;padding:18px 5% 40px}header,footer,.line{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}header{padding-bottom:14px;border-bottom:2px solid;font-size:14px}header b{font-size:20px;letter-spacing:-1px}header b:before{content:'✓';display:inline-block;background:#d2ff86;padding:0 6px;border-radius:6px;transform:rotate(-8deg);margin-right:8px}a{color:inherit;text-underline-offset:4px}h1{font-size:clamp(26px,5vw,46px);letter-spacing:-.055em;line-height:1.2;margin:24px 0 8px}p{margin:8px 0 16px}article,details{background:white;border:1px solid #cdd8d1;padding:clamp(14px,3vw,28px);border-radius:20px;margin:16px 0}select,input,button{font:inherit;border-radius:10px;padding:10px;width:100%;background:white;border:1px solid #9aafa6;color:inherit;min-width:0}select,input{margin-top:5px}button,summary,select{cursor:pointer}button,summary,label{font-weight:bold}button{background:#103f36;color:#d5ff93;border:0}button:hover{background:#235d50}button:disabled{opacity:.5}label{display:block;min-width:0;font-size:14px;margin:10px 0}small,footer,.sub{color:#48645e;font-size:13px}footer{margin-top:24px}output{display:block;white-space:pre-line;padding:14px 0;font-weight:600}aside{background:#fff0db;padding:14px;border-radius:12px}.pair{display:grid;grid-template-columns:1fr 1fr;gap:12px}.pair>*{min-width:0}.tabs{display:flex;gap:8px;margin:18px 0 0}.tabs button{border:1px solid #a7bbb0;width:auto;border-radius:30px;padding:8px 16px;font-size:14px}.tabs [aria-pressed=false],#save{background:transparent;color:#16473d;border:1px solid #92a99e}.proof{padding:18px;border-radius:13px;background:#ebf7d9;margin:14px 0}.proof.bad{background:#fff0df;color:#80350f}strong{display:block;font-size:clamp(21px,4vw,32px);letter-spacing:-.045em}#trend{display:flex;gap:8px;margin:10px 0}#trend div{flex:1;text-align:center;background:#f3f6f4;border-radius:9px;padding:7px 1px}#trend b{display:block;font-size:19px}#trend div:last-child{background:#d6f2e7}#source{font-size:13px}#claim{font-size:15px}hr{border:0;border-top:1px dashed #a4ada8;margin:14px 0}.proof p{margin:4px 0}video{width:100%;max-height:75vh;background:#143e35;border-radius:16px}button:focus-visible,a:focus-visible{outline:3px solid #d88a17} @media(max-width:480px){main{padding-top:12px}.pair{gap:8px}.pair button{font-size:14px}.proof{padding:12px}header b{font-size:17px}header{font-size:12px}article{margin-top:12px}label{margin:6px 0}h1{margin-top:18px}}
</style><main><header><b>RankProof</b><a href="/">순위 검증</a><a href="/watch">시연 영상 ↗</a></header>${body}<footer><a href="https://www.genrank.com/ko-kr" rel=noreferrer>출처: GenRank.com</a><a href="https://www.genrank.com/data/api">공식 API 문서 ↗</a></footer></main></html>`,{headers})
function home(hasKey,error=''){
 return page(`<h1>광고에 ‘1위’라고 써도 될까?</h1><p>브랜드와 순위를 바꿔 보세요. 기록에 맞게 문구를 고쳐 드려요.</p>
 <div class=line><small>키 없이 체험 · 저장된 실제 기록</small><a href="#live" onclick="document.getElementById('live').open=true">다른 분류 조회 ↓</a></div>
 <div class=tabs><button>카페 순위 수정</button><button>치과 3주 검증</button></div>
 ${panel([{name:'카페 및 베이커리',cat:'places-cafes',dates:['2026-12-27'],type:'공식 주간 순위 예시',rows:[{name:'투썸',ranks:[2]},{name:'컴포즈커피',ranks:[1]},{name:'메가커피',ranks:[3]}]},{name:'치과',cat:'services-health-dental',dates:['2026-12-13','2026-12-20','2026-12-27'],type:'API 조회 기록',rows:[{name:'서울대학교치과병원',ranks:[1,1,1]}]}])}
 <details id=live ${error?'open':''}><summary>최신 순위 직접 조회 · GenRank API</summary>
 ${error?'<aside role=alert>'+esc(error)+'</aside>':''}
 <form method=post action="/lookup" autocomplete=off>
 <label>찾을 분류<input name=q required minlength=2 maxlength=100 placeholder="예: 치과, 일정 관리 앱"></label>
 ${hasKey?'':`<label>GenRank API 키<input name=key type=password autocomplete=off required maxlength=256 placeholder="grk_로 시작하는 키"></label><small>이번 조회에만 사용합니다. 서버가 GenRank에 인증하며 키는 저장하지 않습니다. 채팅에 보내지 마세요.</small>`}
 <button style="margin-top:22px">실제 순위 조회하기 →</button></form>
 <p><small>가장 먼저 일치하는 분류의 상위 50개 브랜드를 조회합니다. 결과에서 분류명을 확인하세요. 조회 한 번에 API를 최대 2회 호출합니다.</small></p></details>${error?'<script>document.getElementById("live").scrollIntoView()</script>':""}`)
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
 return page(`<h1>${esc(name)}</h1><p>한국판 · ${last} 주 기준 · 공식 API 조회 성공</p>
 ${panel([{name,cat,rows,dates,type:'공식 API 조회'}])}<a href="/">다시 조회하기</a>`)
}
function panel(data){
 return `<article>
 <div class=line><b id=cat></b><a id=source target=_blank rel=noreferrer>GenRank.com 원문 ↗</a></div>
 <small id=period></small>
 <label>브랜드<select id=brand></select></label>
 <div class=pair><label>광고에 적힌 순위<input type=number min=1 step=1 id=rank value=1></label><label>주장한 기간<select id=span><option value=1>기준 주</option><option value=3>3주 연속</option></select></label></div>
 <div id=trend></div>
 <div class=proof aria-live=polite><div id=claim></div><strong id=verdict></strong><p id=why></p></div>
 <hr><b>기록으로 확인한 문구</b><output id=out></output>
 <div class=pair><button id=copy>문구 복사</button><button id=save>검증 카드 저장</button></div><p class=sub id=note role=status></p>
 <small>순위는 AI 답변에 등장한 브랜드 기준입니다. 상품이나 진료의 품질을 평가하지 않습니다. 원문은 갱신되므로 게시 전 측정 주와 정정 여부를 확인하세요.</small></article>
 <script>
 const sets=${JSON.stringify(data).replaceAll('<','\\u003c')},el=id=>document.getElementById(id);
 let current;
 function selectSet(i){
 current=sets[i];document.querySelectorAll('.tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 el('cat').textContent=current.name;el('source').href='https://www.genrank.com/ko-kr/c/'+current.cat;
 el('period').textContent='한국판 · '+current.dates.at(-1)+' 주 기준 · '+current.type;
 el('brand').replaceChildren(...current.rows.map((e,j)=>new Option(e.name,j)));el('rank').value=1;el('span').value=i===1?3:1;show()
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
export default {async fetch(req,env){
 const url=new URL(req.url),saved=env.GENRANK_API_KEY?.trim()
 if(req.method==='GET'&&url.pathname==='/watch')return page(`<h1>순위 한 줄, 게시하기 전에</h1><p>카페 순위를 바로잡고 치과의 연속 기록을 확인하는 과정입니다.</p><video controls playsinline preload="metadata" src="/demo.mp4"></video><p><a href="/">직접 검증하기 →</a></p>`)
 if(['GET','HEAD'].includes(req.method)&&url.pathname==='/demo.mp4'){
 const bytes=Uint8Array.from(atob(movie),x=>x.charCodeAt(0)),len=bytes.length;
 const m=/^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range')||'');
 const start=m?+m[1]:0,end=m&&m[2]?Math.min(+m[2],len-1):len-1;
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+len}})
 return new Response(req.method==='HEAD'?null:bytes.slice(start,end+1),{status:m?206:200,headers:{'Content-Type':'video/mp4','Content-Length':String(end-start+1),'Accept-Ranges':'bytes',...(m?{'Content-Range':'bytes '+start+'-'+end+'/'+len}:{})}})
 }
 if(req.method==='GET'&&url.pathname==='/demo')return home(!!saved)
 if(req.method==='GET'&&url.pathname==='/')return home(!!saved)
 if(req.method!=='POST'||url.pathname!=='/lookup')return new Response('Not found',{status:404})
 if(req.headers.get('origin')!==url.origin||!req.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')||Number(req.headers.get('content-length'))>4096)return new Response('Forbidden',{status:403})
 try{
 const f=await req.formData(),key=saved||String(f.get('key')||'').trim(),q=String(f.get('q')||'').trim()
 if(!/^grk_[!-~]{1,252}$/.test(key))throw new Notice('grk_로 시작하는 API 키를 확인하세요.')
 if(q.length<2||q.length>100)throw new Notice('분류명을 2~100자로 입력하세요.')
 const a=await read('categories?language=ko&limit=20&q='+encodeURIComponent(q),key)
 if(!a.categories?.length)throw new Notice('일치하는 분류가 없습니다. 다른 검색어를 입력하세요.')
 const cat=(a.categories.find(c=>c.name_ko===q||c.key===q)||a.categories[0]).key
 check(/^[a-zA-Z0-9_-]+$/.test(cat))
 return result(await read('categories/'+cat+'/history?language=ko&weeks=3&top=50',key),cat)
 }catch(e){return home(!!saved,e instanceof Notice?e.message:'GenRank 응답을 확인할 수 없습니다. 잠시 후 다시 시도하세요.')}
}}
