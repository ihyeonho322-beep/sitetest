import fs from 'node:fs'
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js',fs.readFileSync('worker.mjs','utf8').replace('/*MOVIE*/""',()=>JSON.stringify(fs.existsSync('demo.mp4')?fs.readFileSync('demo.mp4').toString('base64'):'')))
