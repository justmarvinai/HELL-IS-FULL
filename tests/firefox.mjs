// Use a fresh local profile and the installed Firefox binary. Only the harness
// lives outside the built game. It reads the same-origin frame like a user.
import {spawn} from 'node:child_process'
import {mkdtempSync,mkdirSync} from 'node:fs'
import {resolve} from 'node:path'
import {serve} from './static.mjs'
import {setTimeout as delay} from 'node:timers/promises'
import assert from 'node:assert/strict'
mkdirSync('.artifacts',{recursive:true})
const profile=mkdtempSync(resolve('.artifacts','firefox-'))
const server=await serve()
const fx=process.env.FIREFOX_PATH??'C:/Program Files/Mozilla Firefox/firefox.exe'
server.files.set('/harness.html',Buffer.from(`<!doctype html>
<style>*{margin:0;border:0}iframe{width:100%;height:100vh}</style>
<iframe src="/"></iframe><script>
const frame=document.querySelector('iframe')
const report=(...msg)=>fetch('/report.txt?'+encodeURIComponent(msg.join(' ')))
const wait=ms=>new Promise(r=>setTimeout(r,ms))
async function run(){
 const doc=frame.contentDocument
 for(let i=0;i<200&&!doc.body.dataset.renderer&&!doc.querySelector('dialog[open]');i++)await wait(100)
 const renderer=doc.body.dataset.renderer
 if(!renderer){await report('error',doc.body.innerText);return}
 await report('renderer',renderer,frame.contentWindow.performance.getEntriesByName('ready')[0].startTime)
 if(doc.querySelector('dialog[open]'))doc.getElementById('resume').click()
 if(doc.getElementById('balance').textContent==='10'){await report('restored',renderer);return}
 doc.getElementById('start').click()
 for(let n=0;n<120&&!doc.querySelector('#reticle.lock');n++)await wait(100)
 const canvas=doc.querySelector('canvas')
 for(const type of ['mousedown','mouseup'])canvas.dispatchEvent(new frame.contentWindow.MouseEvent(type,{bubbles:true,button:0}))
 for(let i=0;i<100&&doc.getElementById('balance').textContent!=='10';i++)await wait(100)
 if(doc.getElementById('balance').textContent!=='10'){await report('error','drop');return}
 for(let n=0;n<100&&doc.body.dataset.saved!=='yes';n++)await wait(100)
 frame.src='/?renderer=webgl'
}
frame.onload=()=>run().catch(e=>report('error',e))
</script>`))
server.files.set('/report.txt',Buffer.from('ok'))
const child=spawn(fx,['-headless','-no-remote','-profile',profile,server.url+'harness.html'],{windowsHide:true,stdio:'ignore'})
try{
  for(let n=0;n<200;n++){
    await delay(250)
    const result=server.log.findLast(v=>v.path==='/report.txt')
    if(!result)continue
    console.log(result.query)
    if(result.query.startsWith('error'))throw Error(result.query)
    if(result.query.startsWith('restored')){assert.equal(result.query,'restored WebGL 2');break}
    server.log.length=0
  }
  assert.ok(server.log.some(v=>v.query==='restored WebGL 2'),'Firefox restore not observed')
}finally{
  child.kill()
  server.stop()
}
