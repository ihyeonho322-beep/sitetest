import http from 'node:http'
import app from './dist/server/index.js'
const origin='http://127.0.0.1:8787'
http.createServer(async(req,res)=>{
 try{
 if(req.headers.host!=='127.0.0.1:8787'){res.writeHead(400).end();return}
 let body=''
 for await(const chunk of req){body+=chunk;if(body.length>4096){res.writeHead(413).end();return}}
 const request=new Request(origin+req.url,{headers:req.headers,method:req.method,body:body||undefined})
 const reply=await app.fetch(request,{})
 res.writeHead(reply.status,Object.fromEntries(reply.headers))
 res.end(Buffer.from(await reply.arrayBuffer()))
 }catch{res.writeHead(500).end('Request failed')}
}).listen(8787,'127.0.0.1',()=>console.log(origin))
