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
assert.equal(form.headers.get('referrer-policy'),'no-referrer')
assert.equal(await test({},'','null'),'Forbidden')
for (const [id,name,gap] of [['bread','성심당',4],['chain','뚜레쥬르',7],['cake','투썸',1],['coffee','메가커피',1]]){
 const h=await (await app.fetch(new Request(origin+'/check/'+id),{})).text()
 assert(h.includes('<title>'+name))
 assert(h.includes('<b>'+gap+'계단</b>'))
 assert(h.includes('href="https://www.genrank.com/ko-kr/q/'))
 assert(h.includes('href="https://www.genrank.com/ko-kr/c/places-cafes"'))
}
data.points.pop()
data.weeks=['2026-12-13','2026-12-20','2026-12-27'].map(week_start=>({week_start,methodology_version:'3.1'}))
data.points=data.weeks.map(({week_start},i)=>({week_start,rank:5-i,entity_id:'x'}))
const diff=await test()
assert(diff.includes('1개 중 <b>1개</b>')&&diff.includes('4위 → 3위'))
data.weeks[0].methodology_version='2.0'
assert((await test()).includes('일괄 비교는 보류'))
data.weeks[0].methodology_version='3.1'
console.log('RankProof regression checks passed')

const readPage=async path=>app.fetch(new Request(origin+path),{})
const root=await (await readPage('/pairs-archive')).text()
assert(root.includes('id=sum>57개')&&root.includes('id=added>+0개'))
const pairs=JSON.parse(root.split('const data=')[1].split(',choices=')[0])
assert.equal(pairs.edges.length,28)
for(const [i,j,k] of pairs.edges){
 for(const [a,b] of [[i,j],[j,i]]){
 const page=await (await readPage('/duo/'+a+'/'+b)).text()
 assert(page.includes('id=sum>'+(pairs.counts[a]+pairs.counts[b]-k)+'개'))
 assert(page.includes('id=added>+'+(pairs.counts[b]-k)+'개'))
 }
}
assert.equal((await readPage('/duo/0/0')).status,404)
assert((await (await readPage('/watch')).text()).includes('/demo.mp4'))
console.log('56 ordered combinations passed')

