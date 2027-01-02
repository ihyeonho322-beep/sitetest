import {analyse} from './desk.mjs'
import {archive} from './engine.mjs'
import assert from 'node:assert/strict'
let cases=0
for(let i=0;i<3;i++){
 const raw=archive.rows.map(r=>({name:r.name,list:r.lists[i]}))
 const {rows,counts}=analyse(raw,[0])
 assert.equal(rows.length,[6,5,6][i])
 if(i===2)assert.deepEqual(counts.slice(0,3).map(x=>x.by.length),[5,5,2])
 for(let m=1;m<2**rows.length;m++){
  const idx=rows.map((_,j)=>j).filter(j=>m&(1<<j))
  const a=analyse(raw,idx)
  assert.equal(new Set([...a.covered,...a.fewest.flatMap(g=>g.list)]).size,counts.length)
  for(let k=0;k<2**a.gains.length;k++){
   const sub=a.gains.filter((_,j)=>k&(1<<j))
   if(sub.length<a.fewest.length)assert(new Set([...a.covered,...sub.flatMap(g=>g.list)]).size<counts.length)
  }
  cases++
 }
}
console.log('Optimal additional sets verified',cases)
