import {createServer} from 'node:http'
import {readdirSync,readFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {once} from 'node:events'
const mime={html:'text/html',js:'text/javascript',css:'text/css',woff2:'font/woff2',svg:'image/svg+xml',txt:'text/plain'}
export async function serve(root='dist',port=0){
  const files=new Map()
  for(const entry of readdirSync(root,{recursive:true,withFileTypes:true})){
    if(!entry.isFile())continue
    const path=(entry.parentPath+'/'+entry.name).slice(root.length).replaceAll('\\','/')
    files.set(path,readFileSync(root+path))
  }
  const log=[]
  const server=createServer((req,res)=>{
    let path=req.url.split('?')[0]
    if(path==='/')path='/index.html'
    const data=files.get(path)
    if(!data){res.writeHead(404).end();return}
    const payload=gzipSync(data)
    res.writeHead(200,{'Content-Type':mime[path.split('.').pop()],'Content-Length':payload.length,'Content-Encoding':'gzip',
      'Cache-Control':path.startsWith('/assets/')?'public,max-age=31536000,immutable':'no-cache'})
    log.push({path,bytes:payload.length,query:decodeURIComponent(req.url.split('?')[1]??'')})
    res.end(payload)
  })
  server.listen(port,'127.0.0.1')
  await once(server,'listening')
  return {url:'http://127.0.0.1:'+server.address().port+'/',files,log,stop:()=>{server.close();server.closeAllConnections()}}
}
