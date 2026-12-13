const prefix='hell-phase-one-'
const key=prefix+'__BUILD__'
const files=__FILES__
const root=self.registration.scope
const url=file=>new URL(file,root).href
async function verify(response,[name,size,hash]){
  if(!response?.ok||response.redirected)throw Error('Missing '+name)
  const data=await response.clone().arrayBuffer()
  const sha=new Uint8Array(await crypto.subtle.digest('SHA-256',data))
  if(data.byteLength!==size||Array.from(sha,v=>v.toString(16).padStart(2,'0')).join('')!==hash)
    throw Error('Damaged '+name)
}
async function stage(){
  const cache=await caches.open(key)
  for(const entry of files){
    const path=url(entry[0])
    try{await verify(await cache.match(path),entry)}
    catch{
      const response=await fetch(path,{cache:'no-store'})
      await verify(response,entry)
      await cache.put(path,response)
    }
  }
  for(const entry of files)await verify(await cache.match(url(entry[0])),entry)
}
// Never take control from the previous build while its tabs are open.
self.addEventListener('install',event=>event.waitUntil(stage()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const old of await caches.keys())if(old.startsWith(prefix)&&old!==key)await caches.delete(old)
  await self.clients.claim()
})()))
self.addEventListener('message',event=>event.waitUntil((async()=>{
  try{
    if(event.data==='repair')await stage()
    const cache=await caches.open(key)
    for(const entry of files)await verify(await cache.match(url(entry[0])),entry)
    event.ports[0].postMessage('ready')
  }catch(error){event.ports[0].postMessage(error.message)}
})()))
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return
  const path=new URL(event.request.url)
  path.search=''
  if(path.href===root)path.pathname+='index.html'
  if(!files.some(([name])=>url(name)===path.href))return
  event.respondWith((async()=>{
    const cached=await (await caches.open(key)).match(path.href)
    if(cached)return cached
    try{return await fetch(event.request)}
    catch{return new Response('Missing '+path.pathname+'. Reconnect and repair the offline install.',{status:503})}
  })())
})
