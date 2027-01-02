import http from 'node:http'
import app from './dist/server/index.js'
http.createServer(async(req,res)=>{
 try{
 const init={method:req.method,headers:req.headers}
 if(req.method==='POST')Object.assign(init,{body:req,duplex:'half'})
 const r=await app.fetch(new Request('http://127.0.0.1:8787'+req.url,init),{GENRANK_API_KEY:process.env.GENRANK_API_KEY})
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))
 }catch{res.writeHead(500);res.end('Request failed')}
}).listen(8787,'127.0.0.1')
