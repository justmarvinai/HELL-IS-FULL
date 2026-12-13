import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {serve} from './static.mjs'

const s=await serve()
const browser=await chromium.launch({channel:'chrome'})
async function start(page){
  await page.goto(s.url)
  await page.waitForSelector('body[data-renderer]',{state:'attached'})
}
async function status(page,label){
  await page.waitForFunction(label=>document.querySelector('#cache').textContent===label,label)
}
try{
  const blocked=await browser.newPage()
  await blocked.addInitScript(()=>{
    Object.defineProperty(navigator,'gpu',{value:undefined})
    const get=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=function(type,...args){
      return type==='webgl2'?null:get.call(this,type,...args)
    }
  })
  await blocked.goto(s.url)
  await blocked.waitForSelector('dialog[open]')
  assert.match(await blocked.textContent('#detail'),/No graphics/)
  await blocked.close()
  console.log('Missing graphics diagnostic passed')

  const fallback=await browser.newPage()
  await fallback.addInitScript(()=>{
    Object.defineProperty(navigator,'gpu',{value:undefined})
    Object.defineProperty(window,'indexedDB',{get(){throw Error('Storage disabled')}})
  })
  await start(fallback)
  assert.equal(await fallback.getAttribute('body','data-renderer'),'WebGL 2')
  await fallback.click('#start')
  await fallback.waitForSelector('#reticle.lock')
  await fallback.mouse.down()
  await fallback.mouse.up()
  await fallback.waitForFunction(()=>document.querySelector('#balance').textContent==='10')
  assert.match(await fallback.textContent('#storage'),/Session only/)
  await fallback.close()
  console.log('Automatic fallback and storage denial passed')

  const ctx=await browser.newContext()
  let page=await ctx.newPage()
  await start(page)
  await page.click('#start')
  await page.waitForSelector('#reticle.lock')
  await page.mouse.down()
  await page.mouse.up()
  await page.waitForFunction(()=>document.querySelector('#balance').textContent==='10')
  await page.waitForSelector('body[data-saved=yes]',{state:'attached'})
  await start(page)
  s.log.length=0
  await page.click('#install')
  await status(page,'Offline ready')
  console.log('Intact installation',s.log.length,s.log.reduce((n,r)=>n+r.bytes,0))
  const original=s.files.get('/sw.js')
  const [id]=await page.evaluate(()=>caches.keys())
  const next=id+'-rehearsal'
  for(const [from,to] of [[id,next],[next,id]]){
    s.files.set('/sw.js',Buffer.from(original.toString().replace(id.slice(-16),to.slice('hell-phase-one-'.length))))
    await page.evaluate(async()=>{await (await navigator.serviceWorker.ready).update()})
    await page.waitForFunction(async()=>!!(await navigator.serviceWorker.ready).waiting)
    assert.deepEqual((await page.evaluate(()=>caches.keys())).sort(),[id,next].sort())
    await page.close()
    // Give the worker its own activation turn after the final tab closes.
    await new Promise(resolve=>setTimeout(resolve,2000))
    page=await ctx.newPage()
    await start(page)
    console.log('Reopened',await page.evaluate(async()=>[document.querySelector('#cache').textContent,await caches.keys()]))
    await status(page,'Offline ready')
    assert.deepEqual(await page.evaluate(()=>caches.keys()),[to])
    assert.equal(await page.textContent('#balance'),'10')
    console.log(from,'to',to,'passed')
  }
}finally{
  await browser.close()
  s.stop()
}
