import fs from 'node:fs'
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js',fs.readFileSync('worker.mjs','utf8').replace('/*PICS*/{}',()=>JSON.stringify(Object.fromEntries(['bread','cake','chain','coffee','pair'].filter(k=>fs.existsSync(k+'.png')).map(k=>[k,fs.readFileSync(k+'.png').toString('base64')])))).replace('/*MOVIE*/""',()=>JSON.stringify(fs.existsSync('demo.mp4')?fs.readFileSync('demo.mp4').toString('base64'):'')))
