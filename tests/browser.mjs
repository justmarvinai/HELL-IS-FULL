import {chromium} from 'playwright'
import {mkdirSync,mkdtempSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
import {serve} from './static.mjs'

const channel=process.argv[2]??'chrome'
mkdirSync('.artifacts',{recursive:true})
const captures=resolve('.artifacts','phase2-'+channel)
const profile=mkdtempSync(captures+'-')
const launch=()=>chromium.launchPersistentContext(profile,{channel,headless:true,viewport:{width:1920,height:1080}})
const errors=[],results=[]
let context
const server=await serve()
const {url,log,files}=server
const report=(scenario,values)=>{results.push({scenario,...values});console.log(scenario,values)}
const traffic=()=>{const entries=log.splice(0);return {requests:entries.length,bytes:entries.reduce((sum,e)=>sum+e.bytes,0)}}
function observe(p){
  p.setDefaultTimeout(30000)
  p.on('pageerror',e=>errors.push(String(e)))
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  p.on('request',req=>{if(!req.url().startsWith(url))errors.push(req.url())})
  return p
}
async function boot(p,scenario,path=''){
  await p.goto(url+path)
  await p.waitForSelector('body[data-renderer]',{state:'attached'})
  await p.waitForTimeout(300)
  const info=await p.evaluate(()=>({
    browser:navigator.userAgent,renderer:document.body.dataset.renderer,
    ready:Math.round(performance.getEntriesByName('ready')[0].startTime),
    count:Number(document.querySelector('#balance').textContent)
  }))
  report(scenario,{...info,...traffic()})
  return info
}
async function waitText(p,selector,value){
  await p.waitForFunction(([selector,value])=>document.querySelector(selector)?.textContent===value,[selector,value])
}
async function ready(page){
  await page.waitForFunction(()=>document.querySelector('#reticle').classList.contains('lock')&&!document.querySelector('#tip').textContent.includes('redirect'))
}
async function tap(page,bank=false){
  if(bank)await page.mouse.down({button:'right'})
  await page.mouse.down()
  await page.mouse.up()
  if(bank)await page.mouse.up({button:'right'})
}
try{
  assert.equal((await fetch(url+'Mark.svg')).status,404)
  context=await launch()
  let page=observe(context.pages()[0])
  const cold=await boot(page,'cold')
  assert.equal(cold.count,0)
  await page.screenshot({path:captures+'-title.png'})
  await page.click('#start')
  await ready(page)
  const began=Date.now()
  report('pointer',{locked:await page.evaluate(()=>!!document.pointerLockElement)})
  await page.screenshot({path:captures+'-auto.png'})
  await page.mouse.down()
  await page.waitForSelector('#meter')
  await page.keyboard.press('Escape')
  await page.mouse.up()
  await waitText(page,'#heading','Shift paused')
  await page.click('#resume')
  await page.waitForTimeout(1250)
  await waitText(page,'#balance','0')
  await tap(page)
  await waitText(page,'#balance','10')
  report('first receipt',{ms:Date.now()-began})
  await ready(page)
  await page.keyboard.press('m')
  assert.equal(await page.getAttribute('#sound','aria-label'),'Unmute')
  await page.keyboard.press('e')
  await page.waitForFunction(()=>document.querySelector('#tip').textContent.includes('throw'))
  await page.keyboard.down('ArrowLeft')
  await page.waitForTimeout(647)
  await page.keyboard.up('ArrowLeft')
  await tap(page)
  await page.waitForFunction(()=>document.querySelector('#notice').textContent.includes('Returned'))
  assert.equal(await page.textContent('#balance'),'10')
  await page.keyboard.press('r')
  await ready(page)
  await page.mouse.down()
  await page.evaluate(()=>window.dispatchEvent(new Event('blur')))
  await page.mouse.up()
  await waitText(page,'#heading','Shift paused')
  await page.click('#resume')
  for(let i=1;i<=4;i++){
    await ready(page)
    await tap(page,true)
    await waitText(page,'#balance',String(10+15*i))
    assert.match(await page.textContent('#combo'),/Bank/)
  }
  await page.keyboard.press('Tab')
  await page.click('#A1A')
  await page.waitForSelector('#A1A.owned')
  report('plate purchased',{ms:Date.now()-began})
  await page.waitForSelector('body[data-saved=yes]',{state:'attached'})
  await page.click('#resume')
  await ready(page)
  await tap(page,true)
  await waitText(page,'#balance','27')
  assert.match(await page.textContent('#combo'),/Spring/)
  report('powered receipt',{ms:Date.now()-began})
  await page.waitForSelector('body[data-saved=yes]',{state:'attached'})
  const warm=await boot(page,'warm')
  assert.equal(warm.count,27)
  const gl=await boot(page,'forced','?renderer=webgl')
  assert.equal(gl.renderer,'WebGL 2')
  await page.click('#start')
  await ready(page)
  await page.screenshot({path:captures+'-gl.png'})
  await page.keyboard.press('Tab')
  assert.equal(await page.locator('#A1A.owned').count(),1)
  await page.click('#resume')
  for(let i=1;i<=8;i++){
    await ready(page)
    await tap(page,true)
    await waitText(page,'#balance',String(27+17*i))
  }
  await page.keyboard.press('Tab')
  await page.click('#A1B')
  report('feeder purchased',{ms:Date.now()-began})
  await page.click('#resume')
  // 27 carried over + 8 powered shots × 17 − 160 for the feeder + its first 17
  await waitText(page,'#balance','20')
  report('automatic receipt',{ms:Date.now()-began})
  await page.waitForSelector('body[data-saved=yes]',{state:'attached'})
  await page.keyboard.press('f')
  await page.waitForSelector('body[data-saved=yes]',{state:'attached'})
  await page.evaluate(()=>{
    const gl=document.querySelector('canvas').getContext('webgl2')
    gl.getExtension('WEBGL_lose_context').loseContext()
  })
  await waitText(page,'#heading','Test stopped')
  await page.click('#resume')
  await page.waitForSelector('body[data-renderer]',{state:'attached'})
  await waitText(page,'#cache','Install offline')
  traffic()
  // Damage a late, non-boot file and ensure partial content never reports ready.
  const original=files.get('/licenses.txt')
  files.set('/licenses.txt',Buffer.from('corrupt'))
  await page.click('#install')
  await waitText(page,'#cache','Retry offline')
  files.set('/licenses.txt',original)
  report('rejected partial',traffic())
  await page.click('#install')
  await waitText(page,'#cache','Offline ready')
  report('resumed',traffic())
  const cached=await page.evaluate(async()=>{
    const [key]=await caches.keys()
    const cache=await caches.open(key)
    const keys=await cache.keys()
    await cache.delete(new URL('./licenses.txt',location.href))
    return {key,files:keys.length}
  })
  assert.equal(cached.files,files.size-1)
  report('verified before eviction',cached)
  await boot(page,'cached')
  await waitText(page,'#cache','Repair offline')
  await page.click('#install')
  await waitText(page,'#cache','Offline ready')
  await context.close()
  // Start a new browser process with the persisted profile and no HTTP server.
  server.stop()
  traffic()
  context=await launch()
  page=observe(context.pages()[0])
  const offline=await boot(page,'offline restart')
  assert.equal(offline.count,20)
  await waitText(page,'#cache','Offline ready')
  await page.click('#start')
  await ready(page)
  await tap(page)
  await waitText(page,'#balance','30')
  assert.deepEqual(errors,[])
  report('passed',{errors})
  writeFileSync(captures+'.json',JSON.stringify(results,null,2))
}finally{
  await context?.close()
  server.stop()
}
