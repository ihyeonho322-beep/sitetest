import {topics,solve,compare} from './engine.mjs'
function esc(v){return String(v).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))}
function play(d,topics,solve,esc){
 const {all,clues,plan}=solve(d.rows),limit=plan(all).cost
 const el=id=>document.getElementById(id),word=c=>topics[c.q][0]+' · '+c.brand
 const link=q=>'<a href="https://www.genrank.com/ko-kr/q/'+topics[q][1]+'" target="_blank" rel="noopener noreferrer">'+topics[q][0]+' ↗</a>'
 let left=all,history=[],hint=false,finished=false,caseNo=0
 const key='rp7-'+d.week+'-'+d.rows.map(r=>r.name).join('|')
 let solved=[]
 try{solved=JSON.parse(localStorage.getItem(key)||'[]').filter(x=>all.includes(x))}catch{}
 let order=all.slice()
 for(let i=order.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 let target=order.find(i=>!solved.includes(i))??order[0]
 function choose(c){
 if(finished)return
 const hit=c.yes.includes(target),before=left.length
 left=left.filter(i=>c.yes.includes(i)===hit)
 history.push({c,hit,before,after:left.length})
 finished=left.length===1||history.length>=limit
 if(finished&&left.length===1&&!solved.includes(target)){solved.push(target);try{localStorage.setItem(key,JSON.stringify(solved))}catch{}}
 draw()
 }
 function draw(){
 el('count').textContent=left.length+' / '+all.length
 el('progress').textContent='해결한 AI '+solved.length+' / '+all.length
 el('turn').textContent=finished?'사건 종료':'남은 질문 '+(limit-history.length)+'회'
 el('suspects').innerHTML=all.map(i=>'<span class="'+(left.includes(i)?'alive':'out')+'">'+esc(d.rows[i].name)+'</span>').join('')
 el('log').innerHTML=history.map(({c,hit,before,after})=>'<div><b>'+(hit?'있음':'없음')+'</b> '+esc(word(c))+' <small>'+before+' → '+after+'곳</small></div>').join('')
 const options=clues.filter(c=>left.some(i=>c.yes.includes(i))&&left.some(i=>!c.yes.includes(i)))
 const best=plan(left)
 el('ask').hidden=finished;el('end').hidden=!finished
 if(!finished){
 el('help').textContent=hint?'추천 단서 숨기기':'어떤 단서가 좋을까?'
 el('hint').textContent=hint?'추천 단서  '+word(best.c)+' · 어느 쪽이든 최대 '+best.cost+'번이면 구별됩니다.':''
 el('options').innerHTML=''
 for(let i=0;i<topics.length;i++){
 const group=options.filter(c=>c.q===i)
 if(!group.length)continue
 const row=document.createElement('div')
 row.innerHTML='<strong>'+topics[i][0]+' <small>앞 '+topics[i][2]+'개</small></strong>'
 const list=document.createElement('div')
 for(const c of group){
 const b=document.createElement('button'),yes=left.filter(i=>c.yes.includes(i)).length
 b.textContent=c.brand;const split=document.createElement('small');split.textContent=yes+' : '+(left.length-yes);b.append(split)
 b.className='clue'+(hint&&best.c===c?' best':'')
 b.title='있음 '+yes+'곳 / 없음 '+(left.length-yes)+'곳'
 b.onclick=()=>{choose(c);el('case').scrollIntoView({block:'start'});el(finished?'result':'turn').focus({preventScroll:true})}
 list.append(b)
 }
 row.append(list);el('options').append(row)
 }
 }else{
 const r=d.rows[target]
 el('result').textContent=(left.length===1?'찾았다! ':'시간 초과 · ')+r.name
 el('why').textContent=left.length===1?history.length+'번 만에 한 곳만 남았습니다.':'아직 '+left.length+'곳이 가능합니다. '+word(best.c)+' 단서로 더 좁힐 수 있었어요.'
 el('proof').innerHTML=r.lists.map((l,i)=>'<div>'+link(i)+' '+esc(l.join(' · ')||'추출된 이름 없음')+'</div>').join('')
 }
 }
 if(el('refresh'))el('refresh').onclick=async()=>{
 const b=el('refresh'),s=el('status');b.disabled=true;s.textContent='같은 주의 답변을 확인 중입니다.'
 const timer=setTimeout(()=>s.textContent='응답이 늦습니다. 지금 문제는 계속 풀 수 있어요.',1200)
 try{
 const r=await fetch('/edition',{signal:AbortSignal.timeout(8500)})
 if(!r.ok)throw Error()
 const v=await r.json()
 s.textContent=v.week+' 주 · '+v.status
 if(v.week!==d.week||v.status!==d.status){
 const a=document.createElement('a');a.href='/';a.textContent=' 새로 시작하기';s.append(a)
 }
 }catch{s.textContent='연결 실패 · 진행 중인 기록을 유지합니다.'}
 finally{clearTimeout(timer);b.disabled=false}
 }
 el('help').onclick=()=>{hint=!hint;draw()}
 el('again').onclick=()=>{caseNo++;const other=order.filter(i=>i!==target);target=other.find(i=>!solved.includes(i))??other[caseNo%other.length];left=all;history=[];hint=false;finished=false;draw();el('case').scrollIntoView()}
 el('print').onclick=()=>window.print()
 el('save').onclick=()=>{
 const rows=['사라진 서명 / '+d.week+' 주 / '+d.status,'출처: GenRank.com',...history.map(({c,hit,before,after})=>word(c)+' '+(hit?'있음':'없음')+' '+before+' → '+after),'정답: '+d.rows[target].name,el('why').textContent,...topics.map(([name,slug],i)=>name+' '+d.rows[target].lists[i].join(', ')+' https://www.genrank.com/ko-kr/q/'+slug)]
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.join('\n')],{type:'text/plain;charset=utf-8'}));a.download='RankProof-'+d.week+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }
 draw()
}
function experiment(d,topics,compare,esc,start,base){
 const el=id=>document.getElementById(id)
 const archivePage=base&&location.pathname.startsWith('/lab/')
 const address=m=>base+'/lab/'+d.week+'/'+m
 const initial=()=>/^#lab-[1-7]$/.test(location.hash)?Number(location.hash.at(-1)):start
 let mask=initial()
 function show(m){
  mask=m
  const {groups,valid,excluded}=compare(d.rows,m)
  const ties=groups.filter(g=>g.length>1)
  const names=topics.filter((_,i)=>m&(1<<i)).map(t=>t[0]).join(' + ')
  el('types').textContent=groups.length+' / '+valid.length
  el('verdict').textContent=valid.length<2?'비교할 기록이 부족합니다.':ties.length?ties.map(g=>g.map(r=>r.name).join(' · ')).join(' / ')+'의 조합이 같습니다.':'선택한 질문으로 모든 조합이 갈립니다.'
  el('cohort').textContent=valid.length+'곳을 같은 조건으로 비교합니다. '+(excluded.length?'빈 목록 제외 · '+excluded.join(', '):'')
  el('switches').querySelectorAll('button').forEach((b,i)=>{
   b.setAttribute('aria-pressed',String(!!(m&(1<<i))))
   b.disabled=m===(1<<i)
  })
  el('groups').innerHTML=groups.sort((a,b)=>b.length-a.length).map((g,i)=>
   '<div class="group '+(g.length>1?'tied':'')+'"><b>'+String(i+1).padStart(2,'0')+'　'+g.map(r=>esc(r.name)).join(' · ')+'</b>'+
   g[0].lists.map((l,j)=>m&(1<<j)?'<div><a target="_blank" rel="noopener noreferrer" href="https://www.genrank.com/ko-kr/q/'+topics[j][1]+'">'+topics[j][0]+' ↗</a>　'+l.slice().sort().map(esc).join(' · ')+'</div>':'').join('')+'</div>').join('')
  el('task').value=d.week+' 주 • '+names+'\n브랜드 순서를 지우면 AI '+valid.length+'곳은 몇 가지 조합으로 나뉠까요? 어떤 질문을 바꾸면 결과가 달라질까요?\n'+(base&&d.status!=='API 확인판'?address(m):'선택한 주제에서 브랜드의 포함 여부만 비교하세요.')+'\n출처: GenRank.com'
  el('copied').textContent=''
  if(archivePage&&location.pathname!==new URL(address(m)).pathname)history.replaceState(null,'',address(m))
 }
 el('switches').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>show(mask^(1<<i)))
 el('dessert').onclick=()=>show(2)
 el('pair').onclick=()=>show(5)
 el('copy').onclick=async()=>{
  const t=el('task')
  try{await navigator.clipboard.writeText(t.value);el('copied').textContent='문제를 복사했습니다.'}
  catch{t.focus();t.select();el('copied').textContent='선택한 내용을 복사하세요.'}
 }
 el('fromgame').onclick=()=>{show(5);el('lab').scrollIntoView()}
 show(mask)
 if(archivePage)el('lab').scrollIntoView()
}

export function render(d,origin='',start=5,shared=false){
 const stats=compare(d.rows,5), sweet=compare(d.rows,2)
 const title=shared?topics.filter((_,i)=>start&(1<<i)).map(t=>t[0]).join(' + ')+' 조합 실험 · '+d.week:'사라진 서명'
 const question=stats.groups.length<sweet.groups.length?'커피와 빵보다 디저트 하나가 더 많은 AI를 구별할까요?':'어떤 질문이 AI를 가장 잘 구별할까요?'

 const {all,plan}=solve(d.rows),first=plan(all),n=all.length,c=first.c
 const src=i=>'<a href="https://www.genrank.com/ko-kr/q/'+topics[i][1]+'">'+topics[i][0]+' ↗</a>'
 const table='<table><thead><tr><th>AI 서비스</th>'+topics.map((t,i)=>'<th>'+src(i)+'<br>앞 '+t[2]+'개</th>').join('')+'</tr></thead><tbody>'+d.rows.map(r=>'<tr><th>'+esc(r.name)+'</th>'+r.lists.map(l=>'<td>'+esc(l.join(' · ')||'없음')+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
 function tree(ids){
 if(ids.length===1)return '<b>'+esc(d.rows[ids[0]].name)+'</b>'
 let x=plan(ids).c
 return esc(topics[x.q][0]+' / '+x.brand)+'?<ul>'+[true,false].map(hit=>'<li>'+(hit?'있음 → ':'없음 → ')+tree(ids.filter(i=>x.yes.includes(i)===hit))+'</li>').join('')+'</ul>'
 }
 return `<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} · AI ${n}곳을 ${first.cost}번 안에 찾기 | RankProof</title>
 <meta name="description" content="${title} · ${question} 미디어 수업용 활동지와 해설을 인쇄하세요.">
 <meta property="og:image" content="${esc(origin)}/cover.png"><meta property="og:title" content="${title} · RankProof"><style>
 *{box-sizing:border-box}body{margin:0;background:#ebe8dc;color:#162f29;font:16px/1.55 system-ui,sans-serif;word-break:keep-all;overflow-wrap:anywhere}main{max-width:900px;margin:auto;padding:18px 26px 45px}nav,.line,header{display:flex;align-items:center;justify-content:space-between;gap:12px}nav{font:bold 13px monospace;letter-spacing:1px;padding-bottom:15px}header{background:#113f36;color:#fff9e8;padding:26px 34px;border-radius:16px 16px 0 0}h1{font:900 clamp(34px,5.8vw,58px)/1.12 serif;letter-spacing:-.06em;margin:12px 0}p{margin:8px 0}header p{max-width:445px}header small{color:#f8cf74;letter-spacing:2px;font-weight:bold}svg{width:23%;flex-shrink:0}article{padding:22px 32px 26px;background:#fffdf4;border-bottom:2px solid #153c34}button{background:#fffdf4;border:1px solid #a9b2a6;color:inherit;font:inherit;cursor:pointer;border-radius:7px;min-height:42px;padding:7px 13px;font-weight:650}button:hover,button.best,.solid{background:#ffcf68;color:#162f29;border-color:#162f29}button:focus-visible,a:focus-visible{outline:3px solid #ba4518}a{color:#075a46;text-underline-offset:3px}h2{font-size:21px;letter-spacing:-.04em;margin:10px 0}small,footer{font-size:13px}#suspects,#options>div>div,.actions{display:flex;flex-wrap:wrap;gap:7px}#suspects span{font-size:14px;font-weight:650;padding:4px 9px;border-radius:3px;background:#d9e9dd}#suspects .out{text-decoration:line-through;color:#787c75;background:#edece4}#turn{font-weight:bold;color:#a1381b}#log div,#proof div{border-bottom:1px dotted #98a99f;padding:7px 0;font-size:14px}#log small{float:right}#log b{color:#a1381b}#ask,#end{margin-top:16px;border-top:2px dashed #b6bcad;padding-top:10px}#options>div{display:flex;gap:14px;margin-top:12px}#options strong{min-width:85px;font-size:15px}#options small{display:block;font-weight:400}#options .clue small{font:12px monospace;display:block;color:#42635c;margin-top:4px}#help{font-size:13px;border:0;text-decoration:underline;background:transparent;padding:0}#hint{font-size:14px;color:#a1381b;font-weight:600}#result{font-size:28px}#proof{margin:15px 0}footer{padding:16px 0}details{border-top:1px solid #a7ad9e;padding:14px 0;font-size:14px}summary{cursor:pointer;font-weight:bold}table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{border:1px solid #b6bcad;padding:7px;font-size:13px;word-break:normal}#paper{display:none}#case{scroll-margin-top:10px}
 @media(max-width:600px){main{padding:10px}header{padding:18px;position:relative;display:block}svg{position:absolute;width:74px;top:10px;right:14px}header p{font-size:14px}header small{font-size:11px}article{padding:15px}#options>div{display:block;margin-top:14px}#options small{display:inline}#options strong{display:block;margin-bottom:5px}#options button{padding:7px 10px;font-size:14px}#suspects span{font-size:12px}h2{font-size:17px}th,td{font-size:11px;padding:4px}#help{font-size:12px}nav{font-size:11px;padding:5px 2px 12px}}
 @media print{main{display:none}#paper{display:block}body{background:white;font-size:14px}#answer{break-before:page}li{margin:5px}h1{font-size:32px}}
 #lab{scroll-margin:12px;background:#fffdf4;border-top:6px solid #e8623f;margin:16px 0}
 #lab h2{font-size:clamp(21px,3vw,29px);line-height:1.32;letter-spacing:-.04em;margin:8px 0}
 .jump{display:block;padding:13px 18px;background:#ffda88;color:#113f36;font-weight:750}
 #switches{display:flex;gap:6px;flex-wrap:wrap;margin:15px 0}
 #switches [aria-pressed=true]{background:#164e40;color:white}
 #switches [aria-pressed=true]:before{content:'✓ '}
 #switches button:disabled{cursor:default}
 #types{display:block;font:bold 36px/1.1 Georgia,serif}
 .metric{padding:14px 0;border-block:1px solid #bebaaa;margin:14px 0}
 .group{padding:12px;border-bottom:1px solid #ded9c6;font-size:14px}
 .group.tied{background:#ffedce}
 .group div{margin-top:4px}
 #task{box-sizing:border-box;width:100%;background:#f7f3e6;border:1px solid #bbb8a9;color:inherit;padding:10px;font:inherit;margin:8px 0}
 #lab a{color:#1a5548}
 </style><main><nav><b>RANKPROOF / 07</b><span id="progress">주간 추리 교실</span></nav>
 <header><div><small>${esc(d.week)} 주  /  카페 편</small><h1>사라진 서명</h1><p>미디어 수업용 추리 게임 · 세 답변의 서명이 지워졌습니다. 브랜드를 눌러 ${first.cost}번 안에 작성한 AI를 찾으세요.</p></div>
 <svg viewBox="0 0 180 144" aria-hidden="true"><g transform="rotate(-10 90 72)"><path fill="#f8edc9" d="M24 9H146V132l-12-7-12 7-12-7-12 7-12-7-12 7-12-7-12 7-12-7-14 7Z"/><path stroke="#153e34" stroke-width="5" d="M38 26h72m-72 12h39m-39 64h48m-48 11h30"/><path fill="#e75c39" d="M8 51h151v42H8z"/><path fill="#fff9e6" d="M41 72q43-37 86 0-43 37-86 0"/><circle cx="84" cy="72" r="17" fill="#143e34"/><circle cx="90" cy="66" r="5" fill="#fff9e6"/></g><path fill="#ffca5c" d="M150 0l5 20 18 5-18 5-5 18-6-18-19-5 19-5Z"/></svg></header>
 <a class="jump" href="#lab">실험하기　${question} ↘</a>
 <article id="case"><div class="line"><h2>남은 후보 <span id="count">${n} / ${n}</span></h2><span tabindex="-1" id="turn"></span></div><div id="suspects"></div><div aria-live="polite" id="log"></div>
 <section id="ask"><div class="line"><h2>이 이름이 나왔을까?</h2><button id="help">어떤 단서가 좋을까?</button></div><p id="hint"></p><small>숫자는 ‘있음 : 없음’으로 나뉠 후보 수입니다. 두 수가 비슷한 단서를 골라 보세요.</small><div id="options"></div></section>
 <section hidden id="end"><h2 id="result" tabindex="-1"></h2><p id="why"></p><div id="proof"></div><div class="actions"><button id="fromgame" class="solid">질문을 바꿔 검증하기</button><button id="again">다음 사건</button><button id="save">추리 기록 저장</button></div></section></article>
 <article id="lab">
 <small>실험실　/　${esc(d.week)} 주　·　출처: GenRank.com</small>
 <h2>${question}</h2>
 <p>브랜드의 순서를 지우고 이름만 비교합니다. 질문을 켜고 끄면서 같은 조합이 남는지 확인하세요.</p>
 <div id="switches">${topics.map(t=>'<button>'+t[0]+' · '+t[2]+'개</button>').join('')}</div>
 <div class="metric" aria-live="polite"><small>서로 다른 조합 수 / 비교한 AI 수</small><strong id="types"></strong><p id="verdict"></p></div>
 <div class="actions"><button class="solid" id="dessert">디저트만 보기</button><button id="pair">커피와 빵만 보기</button></div>
 <p><small id="cohort"></small></p>
 <div id="groups"></div>
 <p><small>주제별 앞 2·3·3개 이름을 사용합니다. 이 기록에서만 성립하며 추천 품질을 뜻하지 않습니다.</small></p>
 <details><summary>친구에게 낼 문제 만들기</summary><textarea id="task" aria-label="문제 문구" rows="5" readonly></textarea><button id="copy">문제 복사</button> <span role="status" id="copied"></span></details>
 ${origin&&d.status!=='API 확인판'?'<p>주제별 실험　'+topics.map((t,i)=>'<a href="/lab/'+esc(d.week)+'/'+(1<<i)+'">'+t[0]+'</a>').join('　')+'</p>':''}
 <a href="#case">추리 게임으로 돌아가기 ↑</a></article>
 <footer>${origin?'<button id="refresh">최신 기록 확인</button> <span role="status" id="status"></span><p></p>':''}출처: <a href="https://www.genrank.com/ko-kr/c/places-cafes">GenRank.com</a> · ${esc(d.week)} 주 · ${esc(d.status)}<br>${topics.map((_,i)=>src(i)).join('　')}<p>${origin?'서버에 키가 연결되면 같은 질문으로 단서와 최소 질문 수를 다시 계산합니다.':'오프라인판은 위 날짜의 공개 기록으로 진행합니다.'} 해결 기록은 이 기기에만 남습니다.</p></footer>
 <details><summary>왜 ${first.cost}번일까? · 최소 질문 수와 해설</summary><p>${topics[c.q][0]}에서 ‘${esc(c.brand)}’ 단서는 ${c.yes.length}곳과 ${n-c.yes.length}곳으로 후보를 나눕니다. 모든 단서를 시험해 더 오래 걸리는 쪽의 질문 수가 최소가 되는 경로를 골랐습니다. 운이 좋으면 더 빨리 끝납니다.</p>${tree(all)}</details>
 <details><summary>출제 근거 · 서비스별 단서 원장</summary><p>같은 측정 주와 산정 방식(v${esc(d.version)})의 기록을 사용합니다. 질문별 유효 브랜드를 언급 순으로 중복 제거하고 앞 2·3·3개만 남겼습니다. ‘없음’은 이 범위 안에서만 해당합니다. 순위나 추천의 강도를 뜻하지 않습니다. 보관판은 공개 질문 화면을 바탕으로 일부 상호를 줄여 표기했습니다.</p>${table}</details>
 <details><summary>수업에서 둘이 함께 풀기</summary><p>활동지와 교사용 풀이가 한 장씩 출력됩니다. 한 사람은 AI 한 곳을 몰래 고르고 다른 사람은 브랜드 하나씩 물어보세요. 답이 같아도 질문 순서에 따라 몇 번이 더 걸리는지 비교해 보세요.</p><button id="print">활동지와 해설 인쇄</button></details>
 ${origin?'<p><a href="/watch">시연 보기</a> · <a href="/pairs-archive">이전 조합 분석</a> · <a href="/check/bread">광고 문구 교정실</a></p>':''}</main>
 <section id="paper"><h1>사라진 서명 / 활동지</h1><p>${esc(d.week)} 주 · 출처: GenRank.com · ${esc(d.status)}</p><p>출제자는 한 행을 비밀리에 고릅니다. 탐정은 질문 주제와 브랜드 하나를 정해 해당 칸에 있는지 묻습니다. 답과 맞지 않는 행을 지워 ${first.cost}번 안에 한 곳만 남기세요.</p>${table}${all.map((_,i)=>'<p>'+(i+1)+'번째 질문 _________________________　있음 / 없음　 남은 후보 ______</p>').join('')}<div id="answer"><h1>교사용 풀이 / ${first.cost}번 이내</h1><p>출처: GenRank.com · ${esc(d.week)} 주</p>${tree(all)}<p>첫 질문으로 가장 자주 등장하는 이름을 고르면 왜 불리할 수 있을까요?</p></div></section>
 <script>(${play.toString()})(${JSON.stringify(d).replaceAll('<','\\u003c')},${JSON.stringify(topics)},${solve.toString()},${esc.toString()});(${experiment.toString()})(${JSON.stringify(d).replaceAll('<','\\u003c')},${JSON.stringify(topics)},${compare.toString()},${esc.toString()},${start},${JSON.stringify(origin).replaceAll('<','\\u003c')})</script></html>`
}
