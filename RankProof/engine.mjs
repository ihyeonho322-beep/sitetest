export const topics=[['저가 커피','cafes-transactional-general',2],['디저트','cafes-best-general-3',3],['빵지순례','cafes-best-general-6',3]]
// Public question pages, first eligible names in display order. Same entity aliases shortened.
export const archive={week:'2026-12-27',version:'7.3',rows:[
['ChatGPT','컴포즈커피 더벤티','노티드 빌리엔젤 백금당','성심당 이성당 맘모스베이커리'],
['네이버 AI 브리핑','컴포즈커피 메가커피','벨뷰그릭요거트 이미양과자 카테고릭','성심당 이성당 궁전제과'],
['Claude','컴포즈커피 더벤티','투썸플레이스 할리스 탐앤탐스','성심당 이성당 만동제과'],
['Gemini','컴포즈커피 메가커피','누데이크 투썸플레이스 빌리엔젤','성심당 이성당 태극당'],
['구글 AI 개요','메가커피 컴포즈커피','투썸플레이스 할리스 스타벅스','성심당 이성당 태극당'],
['네이버 AI탭','메가커피 패스오더','','애소아소금빵 아베베베이커리 효자베이커리']
].map(([name,...lists])=>({name,lists:lists.map(s=>s?s.split(' '):[])}))}
export function normalize(data){
 const rows=topics.map(([,slug])=>data.results.find(r=>r.question?.slug===slug))
 const {week_start:week,methodology_version:version}=rows[0]||{}
 if(!/^\d{4}-\d\d-\d\d$/.test(week)||!version||!rows.every(r=>r?.week_start===week&&r.methodology_version===version))throw Error('edition')
 const models=new Map(rows.flatMap(r=>r.models.map(m=>[m.model_id,m.name])))
 const names=new Map(), lists=rows.map((r,i)=>{
 const map=new Map()
 for(const a of r.responses){
 if(a.status!=='ok'||a.week_start!==week||!models.has(a.model_id)||!Array.isArray(a.entities))continue
 const ids=new Set()
 for(const e of [...a.entities].sort((x,y)=>x.rank-y.rank)){
 if(!e.id||!e.name||!Number.isInteger(e.rank)||e.rank<1||e.role&&e.role!=='answer')continue
 if(!names.has(e.id))names.set(e.id,e.name)
 ids.add(e.id)
 }
 map.set(a.model_id,[...ids].slice(0,topics[i][2]).map(id=>names.get(id)))}
 return map})
 const entries=[...models].filter(([id,name])=>name&&lists.every(m=>m.has(id))).map(([id,name])=>({name,lists:lists.map(m=>m.get(id))}))
 if(entries.length<3||entries.length>10||new Set(entries.map(r=>r.name)).size!==entries.length)throw Error('sample')
 return {week,version,rows:entries}
}
export function solve(rows){
 const all=rows.map((_,i)=>i),clues=[]
 rows[0].lists.forEach((_,q)=>{
 for(const brand of new Set(rows.flatMap(r=>r.lists[q]))){
 const yes=all.filter(i=>rows[i].lists[q].includes(brand))
 if(yes.length&&yes.length<rows.length)clues.push({q,brand,yes})}})
 const memo=new Map()
 function plan(left){
 if(left.length<=1)return {cost:0}
 const key=left.join(',')
 if(memo.has(key))return memo.get(key)
 let best={cost:Infinity,balance:Infinity}
 for(const c of clues){
 const a=left.filter(i=>c.yes.includes(i)),b=left.filter(i=>!c.yes.includes(i))
 if(!a.length||!b.length)continue
 const cost=1+Math.max(plan(a).cost,plan(b).cost),balance=Math.abs(a.length-b.length)
 if(cost<best.cost||cost===best.cost&&balance<best.balance)best={cost,c,balance}
 }
 memo.set(key,best);return best
 }
 return {all,clues,plan}
}

// Keep the cohort fixed for every subset. Missing lists are not negative evidence.
export function compare(rows,mask){
 const valid=rows.filter(r=>r.lists.length===3&&r.lists.every(l=>l.length))
 const groups=new Map()
 for(const r of valid){
  const key=JSON.stringify(r.lists.map((l,i)=>mask&(1<<i)?[...new Set(l)].sort():null))
  if(!groups.has(key))groups.set(key,[])
  groups.get(key).push(r)
 }
 return {valid,groups:[...groups.values()],excluded:rows.filter(r=>!valid.includes(r)).map(r=>r.name)}
}
