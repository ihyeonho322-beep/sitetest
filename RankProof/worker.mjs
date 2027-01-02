import {desk} from './desk.mjs'
import legacy from './legacy.mjs'
import {topics,archive,normalize,solve} from './engine.mjs'
import {render} from './view.mjs'
export const endpoint='https://www.genrank.com/api/v2/questions/results?language=ko&slugs='+topics.map(t=>t[1]).join(',')
let cached,until=0,pending
export async function edition(key){
 if(!key)return {...archive,status:'보관판 · 서버 키 미연결'}
 if(Date.now()<until&&cached)return cached
 if(pending)return pending
 pending=(async()=>{
 try{
 const res=await fetch(endpoint,{headers:{Authorization:'Bearer '+key,Accept:'application/json'},redirect:'error',signal:AbortSignal.timeout(6500)})
 if(!res.ok)throw Error(String(res.status))
 const d=normalize(await res.json()),s=solve(d.rows)
 if(!Number.isFinite(s.plan(s.all).cost))throw Error('tie')
 if(d.week<(cached?.week||archive.week))throw Error('edition')
 cached={...d,status:'API 확인판'}
 const now=Date.now(),kst=new Date(now+32400000)
 const nextSun=Date.UTC(kst.getUTCFullYear(),kst.getUTCMonth(),kst.getUTCDate()+7-kst.getUTCDay())-32400000
 until=Math.min(nextSun,now+3600000)
 }catch(e){
 let reason=({'tie':'같은 단서로 구분 불가','edition':'측정 주차 불일치','sample':'공통 응답 부족','429':'조회 한도 도달','401':'인증 실패','403':'조회 권한 없음'})[e.message]|| (e.name==='TimeoutError'?'응답 지연':'자료 조회 실패')
 cached={...(cached||archive),status:reason+' · 보관판'};until=Date.now()+60000
 }return cached})()
 try{return await pending}finally{pending=null}
}
const movie=/*MOVIE*/''
const poster=/*POSTER*/''
export default {async fetch(req,env={}){
 const u=new URL(req.url),p=u.pathname
 const lab=p.match(/^\/lab\/(\d{4}-\d{2}-\d{2})\/([1-7])$/)
 if(lab&&req.method==='GET'&&lab[1]===archive.week)return new Response(render({...archive,status:'보관판'},u.origin,+lab[2],true),{headers:{'content-type':'text/html;charset=utf-8'}})
 if(p.startsWith('/lab/'))return new Response('해당 주차의 보관 기록이 없습니다.',{status:404,headers:{'content-type':'text/plain;charset=utf-8'}})
 if(req.method==='GET'&&p==='/edition'){
 const {week,status}=await edition(env.GENRANK_API_KEY?.trim())
 return Response.json({week,status},{headers:{'cache-control':'no-store'}})
 }
 if(req.method==='GET'&&(p==='/'||p==='/game')){
 const data=await Promise.race([edition(env.GENRANK_API_KEY?.trim()),new Promise(resolve=>setTimeout(()=>resolve({...(cached||archive),status:'응답 지연 · 보관판'}),1800))])
 return new Response((p==='/'?desk:render)(data,u.origin),{headers:{'content-type':'text/html;charset=utf-8','cache-control':'no-cache','referrer-policy':'no-referrer','x-content-type-options':'nosniff'}})
 }
 if(p==='/cover.png'&&poster)return new Response(Uint8Array.from(atob(poster),x=>x.charCodeAt(0)),{headers:{'content-type':'image/png'}})
 if(p==='/watch')return new Response('<html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AI 추천 비교실 · 시연</title><body style="background:#142e2a;color:white;text-align:center;font:16px sans-serif"><h1>사라진 서명</h1><video controls playsinline src="/demo.mp4" style="max-width:100%;max-height:74vh"></video><p>출처: GenRank.com · 2026-12-27 주 보관판</p><a href="/" style="color:white">직접 비교하기</a></body></html>',{headers:{'content-type':'text/html;charset=utf-8'}})
 if(p==='/demo.mp4'&&movie){
 const bytes=Uint8Array.from(atob(movie),x=>x.charCodeAt(0)),len=bytes.length
 const m=/^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range')||'')
 const start=m?+m[1]:0,end=m&&m[2]?Math.min(+m[2],len-1):len-1
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+len}})
 return new Response(req.method==='HEAD'?null:bytes.slice(start,end+1),{status:m?206:200,headers:{'Content-Type':'video/mp4','Accept-Ranges':'bytes','Content-Length':String(end-start+1),...(m?{'Content-Range':'bytes '+start+'-'+end+'/'+len}:{})}})}
 return legacy.fetch(req,env)
}}
