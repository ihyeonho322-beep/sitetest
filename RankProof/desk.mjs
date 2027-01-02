import {topics} from './engine.mjs'
import {render} from './view.mjs'
export function analyse(raw,indices){
 const clean=s=>s.normalize('NFC').trim().replace(/\s+/g,' ')
 const dict=new Map()
 const rows=raw.map(r=>({name:r.name,list:[...new Set(r.list.map(clean).filter(Boolean).map(x=>{
  const k=x.toLowerCase()
  if(!dict.has(k))dict.set(k,x)
  return dict.get(k)
 }))]})).filter(r=>r.list.length)
 const selected=rows.filter((_,i)=>indices.includes(i))
 const covered=new Set(selected.flatMap(r=>r.list))
 const counts=[...dict.values()].map(name=>({name,by:rows.filter(r=>r.list.includes(name)).map(r=>r.name)})).sort((a,b)=>b.by.length-a.by.length)
 const gains=rows.map((r,i)=>({...r,i,extra:r.list.filter(x=>!covered.has(x))})).filter(r=>!indices.includes(r.i)).sort((a,b)=>b.extra.length-a.extra.length)
 const pairs=rows.flatMap((r,i)=>rows.slice(i+1).map(s=>{
  const same=r.list.filter(x=>s.list.includes(x)).length,total=new Set([...r.list,...s.list]).size
  return {a:r.name,b:s.name,same,total,ratio:same/total}
 })).sort((x,y)=>y.ratio-x.ratio)
 // Search at most 2^11 subsets for 12 inputs and a nonempty starting set.
 const todo=new Set(counts.map(x=>x.name).filter(x=>!covered.has(x)))
 let fewest=gains.filter(g=>g.extra.length)
 function cover(i,left,taken){
  if(!left.size){if(taken.length<fewest.length)fewest=taken;return}
  if(i>=gains.length||taken.length+1>=fewest.length)return
  const remaining=new Set(left)
  for(const x of gains[i].extra)remaining.delete(x)
  if(remaining.size<left.size)cover(i+1,remaining,[...taken,gains[i]])
  cover(i+1,left,taken)
 }
 cover(0,todo,[])
 return {rows,covered,counts,gains,pairs,fewest}
}
function run(d,topics,analyse,game){
 const $=id=>document.getElementById(id),esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
 const btn=(label,act,id,active=false)=>'<button data-do="'+act+'" data-id="'+id+'" aria-pressed="'+active+'">'+esc(label)+'</button>'
 const opt=(s,i,j)=>'<option value="'+i+'" '+(i===j?'selected':'')+'>'+esc(s)+'</option>'
 const unique=l=>[...new Set(l)]
 let topic=2,mode=0,chosen=[0],mine=0,rival=1,threshold=2,custom=null,basket=new Set(),focusAI=-1
 const tabs=['소비자','자영업자','마케팅','여행자','연구자']
 let model,source,context,report
 const reset=()=>{chosen=[0];mine=0;rival=1;threshold=2;focusAI=-1;basket.clear();draw()}
 function draw(){
  const raw=custom?custom.rows:d.rows.map(r=>({name:r.name,list:r.lists[topic]}))
  model=analyse(raw,chosen)
  const {rows,counts,gains,covered,pairs,fewest}=model,n=rows.length
  const title=custom?custom.title:topics[topic][0]
  source=custom?'':'https://www.genrank.com/ko-kr/q/'+topics[topic][1]
  context=custom?'직접 입력 · '+title:d.week+' 주 · '+title+' · 앞 '+topics[topic][2]+'개 · '+d.status
  $('topics').innerHTML=topics.map(([t],i)=>btn(t,'topic',i,!custom&&topic===i)).join('')+btn(custom?'입력 수정':'+ 내 목록','open',0,!!custom)
  $('role').innerHTML=tabs.map((t,i)=>btn(t,'mode',i,i===mode)).join('')
  const excluded=raw.filter(r=>!r.list.length).map(r=>r.name)
  $('meta').innerHTML=esc(context)+' · '+n+'곳'+(excluded.length?' · 빈 목록 제외 '+esc(excluded.join(', ')):'')+(source?'　<a target="_blank" rel="noreferrer" href="'+source+'">출처: GenRank.com ↗</a>':' · 입력한 자료는 이 탭에서만 처리합니다.')
  $('foot').innerHTML=source?'출처: GenRank.com · 산정 방식 '+esc(d.version)+' · 질문별로 앞쪽 브랜드만 비교합니다. 일부 이름은 간략히 표기했습니다.':'직접 입력한 이름은 공백과 대소문자를 정리하고 같은 목록 안의 중복을 제거합니다. 별칭은 직접 통일해 주세요.'
  $('save').disabled=!n
  if(!n){$('body').textContent='비교할 목록이 없습니다. 다른 주제를 선택하세요.';$('raw').innerHTML='';$('tray').innerHTML='';return}
  if(rival>=counts.length)rival=0
  const names=counts.map(x=>x.name),uniq=counts.filter(x=>x.by.length===1)
  const pick=x=>btn((basket.has(x)?'✓ ':'＋ ')+x,'pick',names.indexOf(x),basket.has(x))
  const chips=l=>l.map(pick).join(' ')
  const brand=(id,label,j)=>'<label>'+label+' <select id="'+id+'">'+names.map((x,i)=>opt(x,i,j)).join('')+'</select></label>'
  const head=(a,b)=>'<h2>'+esc(a)+'</h2><p>'+esc(b)+'</p>'
  const note=s=>'<div class="note">'+esc(s)+'</div>'
  const matrix=(columns,body)=>'<div class="table"><table><thead><tr>'+columns.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+body.map(row=>'<tr>'+row.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
  const lists=l=>l.map(x=>'<div class="item">'+pick(x.name)+'<div class="bar"><i style="width:'+100*x.by.length/n+'%"></i></div><strong>'+x.by.length+' / '+n+'</strong><small>'+esc(x.by.join(' · '))+'</small></div>').join('')
  const selectAI=()=>'<div class="pile">'+rows.map((x,i)=>btn(x.name,'ai',i,chosen.includes(i))).join('')+'</div>'
  const more=()=>{
   let g=gains[0],ties=gains.filter(x=>x.extra.length===g?.extra.length)
   return '<section><h3>이미 확인한 AI를 모두 고르세요</h3>'+selectAI()+'<p>이미 찾은 이름　'+chips([...covered])+'</p>'+note('현재 '+covered.size+'개 확보 · '+(g?.extra.length?ties.map(x=>x.name).join(', ')+'에서 각각 최대 '+g.extra.length+'개 추가 가능':'이 표본에서 더 추가할 이름이 없습니다.'))+(fewest.length?'<p><b>목록의 '+counts.length+'개를 모두 보려면 최소 '+fewest.length+'곳 더</b><br>'+esc(fewest.map(x=>x.name).join(' + '))+'<br><small>가능한 조합 중 한 가지입니다. 이 질문의 기록에만 해당합니다.</small></p>':'')+gains.map(x=>'<div class="gain"><b>'+esc(x.name)+'</b><strong>+'+x.extra.length+'</strong><div>'+(chips(x.extra)||'모두 중복')+'</div></div>').join('')+'</section>'
  }
  const left=counts[mine],right=counts[rival],gap=rows.filter(r=>!r.list.includes(left.name)&&r.list.includes(right.name)),own=rows.filter(r=>r.list.includes(left.name)&&!r.list.includes(right.name)),both=rows.filter(r=>r.list.includes(left.name)&&r.list.includes(right.name))
  let html='',headline='',summary=''
  if(mode===0){
   const found=counts.filter(x=>x.by.length>=threshold)
   headline=threshold+'곳 이상에 함께 나온 후보 '+found.length+'개'
   summary='자주 언급된 이름을 먼저 담고, 이미 본 목록에 없는 후보도 찾아보세요.'
   html='<label>최소 언급 수 <select id="min">'+rows.map((_,i)=>opt((i+1)+'곳',i+1,threshold)).join('')+'</select></label>'+ (lists(found)||note('조건을 만족하는 후보가 없습니다. 언급 수를 낮춰 보세요.'))+more()
  }else if(mode===1||mode===2){
   let owner=mode===1
   headline=owner?'경쟁 업체만 나온 답변은 어디일까?':'두 브랜드의 노출이 얼마나 겹칠까?'
   summary=owner?'각 AI의 목록을 비교해 먼저 점검할 질문을 정하세요.':'두 브랜드를 함께 살필 때 추가로 포착하는 AI를 계산합니다.'
   html='<div class="pile">'+brand('mine',owner?'우리 업체':'기준 브랜드',mine)+brand('rival',owner?'경쟁 업체':'비교 브랜드',rival)+'</div>'
   if(mine===rival)html+=note('서로 다른 두 이름을 선택하세요. 목록에 없는 업체는 내 목록에 실제 자료를 입력해 비교하세요.')
   else {
    let union=both.length+gap.length+own.length
    headline=owner?'경쟁 업체만 나온 AI '+gap.length+'곳':'두 브랜드를 합치면 '+left.by.length+'곳 → '+union+'곳'
    html+=note(owner?(gap.length?gap.map(r=>r.name).join(', ')+'의 원문에서 상호 표기와 질문 조건을 대조하세요.':'비교 업체만 등장한 목록은 없습니다.'):'공통 '+both.length+'곳 · 기준만 '+own.length+'곳 · 비교만 '+gap.length+'곳. 노출 단위는 AI 서비스이며 고객 수가 아닙니다.')
    html+=matrix(['AI',left.name,right.name],rows.map(r=>[r.name,...[left,right].map(x=>r.list.includes(x.name)?'등장':'—')]))
    if(!owner)html+='<h3>기준 브랜드에 더할 때 늘어나는 AI 수</h3>'+matrix(['비교 후보','추가','겹침'],counts.filter(x=>x!==left).map(x=>[x.name,x.by.filter(y=>!left.by.includes(y)).length,x.by.filter(y=>left.by.includes(y)).length]).sort((a,b)=>b[1]-a[1]))
    if(owner&&gap.length)html+='<h3>첫 점검 대상 · '+esc(gap[0].name)+'</h3><p>비교한 이름　'+esc(gap[0].list.join(' · '))+'</p><p>① 질문이 내 업종과 지역에 맞는지 확인하세요. ② 원문에서 지점명과 다른 표기도 찾아보세요. ③ 같은 조건으로 다시 물은 뒤 두 목록을 ‘내 목록’에 넣어 비교하세요.</p>'+(source?'<a target="_blank" rel="noreferrer" href="'+source+'">해당 질문 열기 ↗</a>':'')
    html+=note('— 는 비교 범위에 이름이 없다는 뜻입니다. 누락 원인이나 실제 영업 성과는 이 자료만으로 판단할 수 없습니다.')
   }
  }else if(mode===3){
   const items=uniq.filter(x=>focusAI<0||x.by[0]===rows[focusAI].name)
   headline='한 곳에서만 찾은 후보 '+items.length+'개'
   summary='관광지나 음식점 이름을 담아 지도에서 위치와 영업 여부를 확인하세요. 단독 언급은 유명세와 무관합니다.'
   html='<label>출처 <select id="filter">'+opt('모든 AI',-1,focusAI)+rows.map((x,i)=>opt(x.name,i,focusAI)).join('')+'</select></label>'+items.map(x=>'<div class="place">'+pick(x.name)+'<span>'+esc(x.by[0])+'</span><a href="https://map.naver.com/p/search/'+encodeURIComponent(x.name)+'" rel="noreferrer" target="_blank">지도 검색 ↗</a></div>').join('')+(items.length?'':note('이 조건에 맞는 단독 후보가 없습니다.'))+more()
  }else{
   headline='서로 다른 이름 '+counts.length+'개 중 단독 언급 '+uniq.length+'개'
   summary='같은 질문에서 AI 두 곳의 추천 목록이 얼마나 겹치는지 비교합니다.'
   html=note('자카드 유사도 = 공통 이름 수 ÷ 중복을 뺀 전체 이름 수. 순서는 무시합니다. 한 질문만으로 추천 편향을 입증할 수 없습니다.')+matrix(['AI','이름 수','단독 언급'],rows.map(r=>[r.name,r.list.length,uniq.filter(x=>x.by.includes(r.name)).length]))+'<h3>AI 조합별 유사도</h3>'+matrix(['비교 대상','공통 / 전체','유사도'],pairs.map(x=>[x.a+' × '+x.b,x.same+' / '+x.total,(100*x.ratio).toFixed(1)+'%']))
  }
  $('body').innerHTML=head(headline,summary)+html
  $('raw').innerHTML=matrix(['AI','비교한 이름'],rows.map(x=>[x.name,x.list.join(' · ')]))
  $('tray').innerHTML='<b>담은 후보 '+basket.size+'개</b> '+(basket.size?chips([...basket]):'<span>이름을 누르면 이곳에 모입니다.</span>')
  report=[context,tabs[mode]+' · '+headline,...(mode===1||mode===2?[left.name+' / '+right.name,'비교만 등장 · '+(gap.map(r=>r.name).join(', ')||'없음')]:[]),'담은 후보 · '+[...basket].join(', '),...(mode===0||mode===3?['확인한 AI · '+chosen.map(i=>rows[i].name).join(', '),'전체 후보에 필요한 추가 AI 조합 · '+(fewest.map(x=>x.name).join(' + ')||'없음')]:[]),...rows.map(r=>r.name+' · '+r.list.join(', ')),source].join('\n')
  $('feedback').textContent=''
  for(const id of ['min','mine','rival','filter'])if($(id))$(id).onchange=e=>{const x=+e.target.value;if(id==='min')threshold=x;if(id==='mine')mine=x;if(id==='rival')rival=x;if(id==='filter')focusAI=x;draw();$(id).focus({preventScroll:true})}
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-do]');if(!b)return
  const a=b.dataset.do,i=+b.dataset.id
  if(a==='open')return $('manual').showModal()
  if(a==='topic'){if(!custom&&topic===i)return;topic=i;custom=null;reset();return}
  if(a==='mode')mode=i
  if(a==='pick'){const x=model.counts[i].name;basket.has(x)?basket.delete(x):basket.add(x)}
  if(a==='ai'){if(!chosen.includes(i))chosen.push(i);else if(chosen.length>1)chosen=chosen.filter(k=>k!==i);else return}
  draw()
 })
 $('apply').onclick=()=>{
  try{
   const lines=$('input').value.split(/\r?\n/).filter(l=>l.trim())
   if(lines.length<2||lines.length>12)throw Error('AI별로 한 줄씩 2~12줄을 입력하세요.')
   const rows=lines.map((l,i)=>{
    const m=l.match(/^([^:：]{1,45})[:：](.+)$/)
    if(!m||!m[1].trim())throw Error((i+1)+'번째 줄에 AI 이름과 콜론을 넣어 주세요.')
    const list=m[2].split(/[,，]/).map(x=>x.trim()).filter(Boolean)
    if(!list.length||list.length>50||list.some(x=>x.length>90))throw Error((i+1)+'번째 줄에 짧은 이름 1~50개를 넣어 주세요.')
    return {name:m[1].trim(),list}
   })
   if(unique(rows.map(r=>r.name.toLowerCase())).length!==rows.length)throw Error('AI 이름이 중복되었습니다.')
   custom={title:$('subject').value.trim()||'직접 비교',rows};$('manual').close();reset()
  }catch(e){$('error').textContent=e.message}
 }
 $('close').onclick=()=>$('manual').close()
 $('save').onclick=()=>{
  const {counts,rows,pairs}=model
  const data=[[context,source],['후보','언급 수','담기',...rows.map(x=>x.name)],...counts.map(x=>[x.name,x.by.length,basket.has(x.name)?1:0,...rows.map(r=>Number(r.list.includes(x.name)))]),[],['AI A','AI B','공통','전체','자카드'],...pairs.map(x=>[x.a,x.b,x.same,x.total,x.ratio.toFixed(5)])]
  const csv=data.map(row=>row.map(x=>'"'+String(x).replace(/^(?=\s*[=+@-])/,"'").replaceAll('"','""')+'"').join(',')).join('\r\n')
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));a.download='RankProof.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(report);$('feedback').textContent='복사했습니다.'}catch{prompt('결과를 복사하세요.',report)}}
 $('game').onclick=()=>{if(!$('frame').srcdoc)$('frame').srcdoc=game;$('play').showModal()}
 $('exit').onclick=()=>$('play').close()
 draw()
}
export function desk(d,origin=''){
 const json=x=>JSON.stringify(x).replaceAll('<','\\u003c')
 return `<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
 <title>RankProof · AI 추천 비교실</title><meta name="description" content="여러 AI의 공통 추천과 한 곳에서만 나온 이름을 찾고, 경쟁 업체와의 노출 차이를 비교하세요.">
 <meta property="og:image" content="${origin}/cover.png"><style>
 *{box-sizing:border-box}body{background:#f4f3ed;color:#122d31;font:16px/1.55 system-ui,sans-serif;word-break:keep-all;margin:0;overflow-wrap:anywhere}main{max-width:1000px;margin:auto;padding:18px 28px 64px}nav,.pile,#topics,#role,.actions,.place,#tray{display:flex;align-items:center;gap:8px;flex-wrap:wrap}nav{justify-content:space-between;margin-bottom:16px}nav b{font:bold 21px Georgia;letter-spacing:-.8px}nav b:before{content:'◒';color:#007363;margin-right:7px}
 header{position:relative;background:#103c3c;color:#fffcf1;border-radius:20px;padding:28px 36px;overflow:hidden}svg{position:absolute;right:4%;top:6%;width:29%;height:88%}header small{color:#bbefba;font-size:13px;font-weight:bold;letter-spacing:2px}
 h1{font-size:clamp(29px,4vw,44px);line-height:1.22;letter-spacing:-.055em;margin:10px 0}header p{color:#dae7df;max-width:66%}p{margin:6px 0 12px;color:#526466}button,select,input,textarea{font:inherit;color:inherit;border:1px solid #c6d1cc;border-radius:9px;background:white;padding:9px 14px;max-width:100%}button,select{cursor:pointer;min-height:42px}button{font-weight:650;font-size:15px}button:hover,button:focus-visible{border-color:#087865;background:#e7f4ee}button[aria-pressed=true],.primary,.primary:hover{background:#07695d;color:white;border-color:#07695d}
 #topics{margin-top:18px}#topics button:last-child{margin-left:auto;border:1px dashed #09695c}#meta,footer,small,#tray span,.place span{font-size:14px;color:#53686a}#meta{padding:10px 0}a{color:#07695d;text-underline-offset:3px}#role{gap:0;border-bottom:1px solid #bdc9c4}#role button{border:none;border-radius:0;background:none;color:#526466;padding:12px 19px;border-bottom:3px solid transparent}#role [aria-pressed=true]{border-color:#006b5b;color:#006154}
 article{background:#fff;border-radius:16px;border:1px solid #d6ded8;overflow:hidden}#body,#tray,.actions,details{padding:22px 30px}#tray,.actions,details,section{border-top:1px solid #dce2db}#tray{background:#f1f7ef}#tray b{margin-right:12px}h2,h3{line-height:1.35;letter-spacing:-.04em;margin:0 0 6px}h2{font-size:26px}h3{font-size:19px;margin:18px 0 10px}section{margin-top:24px}
 label{font-weight:600;font-size:14px;display:inline-block;margin:6px 0;max-width:100%}select{margin-left:5px;background:#f8faf7}
 .item{display:grid;grid-template-columns:minmax(155px,1fr) 2fr 60px;gap:2px 14px;align-items:center;margin-top:12px}.item small{grid-column:2/4}.bar{height:9px;border-radius:8px;background:#e6eee9}.bar i{display:block;background:#068675;border-radius:8px;height:100%}
 .note{background:#fff2d2;padding:14px 18px;margin:16px 0;border-radius:10px;font-weight:600}
 .gain{display:grid;grid-template-columns:150px 40px 1fr}.gain,.place{padding:10px 0;align-items:center;border-bottom:1px solid #edf0eb}.gain strong{color:#007969}.gain button{margin:2px 0}.place a{margin-left:auto}.table{overflow:auto}table{border-collapse:collapse;width:100%;font-size:15px}td,th{text-align:left;padding:11px;border-bottom:1px solid #dce3de}th{background:#f2f6f2}summary{cursor:pointer;font-weight:700}footer{padding:18px 0}
 dialog{border:0;border-radius:16px;max-width:min(92%,610px);padding:24px;color:inherit}dialog::backdrop{background:#092d31aa}input,textarea{width:100%;margin:6px 0}#error{color:#932c20}#play{width:94vw;max-width:960px;height:94vh;padding:10px}iframe{width:100%;height:calc(100% - 50px);border:0}#exit{float:right}#feedback{color:#007363}
 @media(max-width:680px){main{padding:10px}nav{margin-bottom:10px}header{padding:19px}svg{display:none}header p{max-width:none;font-size:14px}header small{letter-spacing:1px}button,select{font-size:14px;padding:7px 9px}#topics{gap:4px}#topics button{padding:6px;font-size:13px}#role{justify-content:space-around}#role button{padding:10px 2px;font-size:13px}#body,#tray,.actions,details{padding:16px}h2{font-size:22px}.item{grid-template-columns:minmax(116px,1.7fr) 1fr 42px;gap:4px 8px}.item small{grid-column:1/-1}.gain{grid-template-columns:1fr 44px;gap:5px}.gain div{grid-column:1/-1}td,th{padding:7px;font-size:14px}.place span{font-size:13px}#meta{font-size:12px}.place a{font-size:13px}dialog{padding:14px}#role button{flex:1 0 auto}}
 </style><main>
 <nav><b>RankProof</b><button id="game">사라진 서명 게임 ↗</button></nav>
 <header><small>AI 추천 비교실</small><h1>다른 AI에 물어보면<br>어떤 이름이 더 나올까?</h1><p>여러 곳이 함께 추천한 이름과 한 곳만 추천한 이름을 구분해 보세요.</p>
 <svg viewBox="0 0 260 180" aria-hidden="true"><defs><clipPath id="lens"><circle cx="93" cy="90" r="74"/></clipPath></defs><circle cx="93" cy="90" r="74" fill="#bcedbb"/><circle cx="167" cy="90" r="74" fill="#ffb76a"/><circle cx="167" cy="90" r="74" clip-path="url(#lens)" fill="#fffadf"/><g fill="#143d39"><circle cx="60" cy="76" r="7"/><circle cx="74" cy="109" r="7"/><circle cx="197" cy="87" r="7"/><path d="M130 59Q130 90 153 90Q130 90 130 121Q130 90 107 90Q130 90 130 59Z"/></g></svg></header>
 <div id="topics"></div><div id="meta"></div>
 <article><div id="role"></div><div id="body"></div><div id="tray"></div><div class="actions"><button id="copy" class="primary">결과 복사</button><button id="save">비교표 CSV 저장</button><span id="feedback" role="status"></span></div>
 <details><summary>어떤 이름을 비교했나요?</summary><div id="raw"></div></details></article>
 <footer><span id="foot"></span> 언급 횟수는 품질이나 판매 순위가 아닙니다. 주제를 바꾸면 담은 후보가 초기화됩니다. ${origin?'<a href="/watch">시연 보기</a>':''}</footer>
 <dialog id="manual"><h2>내가 받은 추천 비교</h2><p>같은 질문에 받은 제품·식당·여행지 이름만 쉼표로 나눠 넣으세요. AI마다 같은 개수로 맞추면 비교하기 좋습니다.</p>
 <input id="subject" maxlength="72" aria-label="비교 주제" placeholder="예시 · 대전에서 비 오는 날 갈 곳">
 <textarea id="input" rows="6" aria-label="AI별 추천 이름" placeholder="AI 1: 장소 가, 장소 나&#10;AI 2: 장소 나, 장소 다"></textarea>
 <small>2~12곳, 한 줄당 최대 50개. 개인정보나 API 키는 넣지 마세요. 새로고침하면 사라집니다.</small><p id="error" role="alert"></p>
 <button class="primary" id="apply">비교하기</button> <button id="close">닫기</button></dialog>
 <dialog id="play"><button id="exit">게임 닫기</button><iframe id="frame" title="사라진 서명"></iframe></dialog>
 </main><script>(${run.toString()})(${json(d)},${json(topics)},${analyse.toString()},${json(render(d,origin))})</script></html>`
}
