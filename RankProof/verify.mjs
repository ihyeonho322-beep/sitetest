import assert from 'node:assert/strict'
import {solve,topics,normalize,archive} from './engine.mjs'
import {render} from './view.mjs'
import {edition} from './worker.mjs'
import {Script} from 'node:vm'
const {rows}=archive,week=archive.week
const raw={results:topics.map(([,slug],q)=>({question:{slug},week_start:week,methodology_version:'7.3',models:rows.map(({name},i)=>({model_id:String(i),name})),responses:rows.map((r,i)=>({status:'ok',model_id:String(i),week_start:week,entities:r.lists[q].map((name,k)=>({name,id:name,rank:k+1,role:'answer'})).reverse()}))}))}
assert.deepEqual(normalize(raw),archive)
const html=render(archive)
new Script(html.split('<script>')[1].split('</script>')[0])
const s=solve(rows)
assert.equal(s.plan(s.all).cost,3)
for(const i of s.all){
 let ids=s.all
 for(let j=0;j<3&&ids.length>1;j++){
 const {c}=s.plan(ids)
 ids=ids.filter(k=>c.yes.includes(k)===c.yes.includes(i))
 }
 assert.deepEqual(ids,[i])
}
function exhaustive(ids,depth){
 if(ids.length<=1)return true
 if(!depth)return false
 return s.clues.some(c=>[true,false].every(b=>exhaustive(ids.filter(i=>c.yes.includes(i)===b),depth-1)))
}
assert(!exhaustive(s.all,2)&&exhaustive(s.all,3))
const dup=solve([rows[0],rows[0],rows[2]])
assert.equal(dup.plan(dup.all).cost,Infinity)
let partial=structuredClone(raw)
partial.results[1].week_start='2026-12-20'
assert.throws(()=>normalize(partial))
partial=structuredClone(raw);partial.results[0].responses[0].status='failed'
assert.equal(normalize(partial).rows.length,5)
let now=Date.parse('2027-01-02T14:59:00Z'),calls=0
Date.now=()=>now
globalThis.fetch=async (u,o)=>{calls++;assert(u.includes('/questions/results?'));assert(o.headers.Authorization==='Bearer mock');return Response.json(raw)}
await Promise.all([edition('mock'),edition('mock')])
assert.equal((await edition('mock')).status,'API 확인판')
assert.equal(calls,1)
now+=61000
await edition('mock')
assert.equal(calls,2)
for(const status of [401,403,429,500,0]){
 now+=3700000
 globalThis.fetch=async()=>{if(!status)throw new DOMException('','TimeoutError');return new Response('',{status})}
 assert.match((await edition('mock')).status,/보관판/)
}
console.log('PASS · all six solutions, optimal depth, indistinguishable cases, partial & mixed weeks, mock cache rollover, auth, quota, timeout')
