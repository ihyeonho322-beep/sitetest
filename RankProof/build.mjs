import {desk} from './desk.mjs'
import fs from 'node:fs'
import {archive} from './engine.mjs'
import {render} from './view.mjs'
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('Game.html',render({...archive,status:'보관판 · 오프라인'}))
let files=['engine','view','legacy','desk','worker'].map(n=>fs.readFileSync(n+'.mjs','utf8'))
files[2]='const legacy=(()=>{'+files[2].replace('export default','return')+'})()'
const src=files.join('\n').replace(/^import .*$/gm,'').replace(/^export (?!default)/gm,'')
 .replace("/*MOVIE*/''",()=>JSON.stringify(fs.existsSync('demo.mp4')?fs.readFileSync('demo.mp4').toString('base64'):''))
 .replace("/*POSTER*/''",()=>JSON.stringify(fs.existsSync('cover.png')?fs.readFileSync('cover.png').toString('base64'):''))
fs.writeFileSync('dist/server/index.js',src)
fs.writeFileSync('RankProof.html',desk({...archive,status:'보관판 · 오프라인'}))
