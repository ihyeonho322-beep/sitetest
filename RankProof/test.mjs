import app from './worker.mjs'
import assert from 'node:assert/strict'
let calls=0,code=200
const point={entity_id:'x',week_start:'2026-12-27',rank:3}
const data={category:{key:'abc',name_ko:'치과'},weeks:[{week_start:point.week_start,methodology_version:'3.1'}],entities:[{id:'x',name:'검증용'}],points:[point]}
globalThis.fetch=async(url,opt)=>{
 calls++
 assert.equal(opt.headers.Authorization,'Bearer grk_test')
 assert.ok(url.startsWith('https://www.genrank.com/api/v2/categories')&&url.includes('language=ko'))
 return Response.json(url.includes('/history')?data:{categories:[{key:'abc'}]},{status:code})
}
const origin='https://test.example'
async function test(env={},key='grk_test',from=origin){
 const res=await app.fetch(new Request(origin+'/lookup',{method:'POST',body:new URLSearchParams({key,q:'치과'}),headers:{origin:from}}),env)
 const h=await res.text()
 assert(!h.includes('grk_test'))
 return h
}
const html=await test()
assert.equal(calls,2)
assert(html.includes('조회 성공'))
new Function(html.split('<script>')[1].split('</script>')[0])
assert((await test({GENRANK_API_KEY:'grk_test'},'')).includes('조회 성공'))
assert.equal(await test({},'','https://wrong.example'),'Forbidden')
for(code of [401,403,429,503])assert((await test()).includes('('+code+')'))
code=200;data.points.push(point)
assert((await test()).includes('자료가 누락'))
console.log('OK')
const form=await app.fetch(new Request(origin+'/'),{})
assert.equal(form.headers.get('referrer-policy'),'same-origin')
assert.equal(await test({},'','null'),'Forbidden')
