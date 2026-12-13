import * as T from 'three/webgpu'
import { chamber } from './chamber'
import { mallet } from './floor'
import { Chimes } from './audio'
import { payroll } from './payroll'
import { offline } from './offline'
import { clamp,complete,credits,fresh,makeShift,quota,step,upgrades,type Signal } from './shift'

const el=(id:string)=>document.getElementById(id)!
const button=(id:string)=>el(id) as HTMLButtonElement
const panel=el('panel') as HTMLDialogElement
const resume=button('resume'), audio=new Chimes()
const forced=new URLSearchParams(location.search).get('renderer')==='webgl'
const swap=el('switch') as HTMLAnchorElement
swap.href=forced?'./':'./?renderer=webgl'
swap.textContent=forced?'Use automatic graphics':'Force WebGL 2'
const set=(id:string,value:string|number)=>{
  const node=el(id)
  if(node.textContent!==String(value))node.textContent=String(value)
}
let failed=false
function failure(message:string){
  failed=true
  audio.suspend()
  document.exitPointerLock?.()
  set('heading','Test stopped')
  set('detail',message)
  el('guide').hidden=el('shop').hidden=true
  panel.append(swap,resume)
  resume.textContent='Retry'
  resume.onclick=()=>location.reload()
  if(!panel.open)panel.showModal()
}
panel.oncancel=e=>e.preventDefault()
void offline()

async function boot(){
  const view=new T.WebGPURenderer({canvas:document.createElement('canvas'),forceWebGL:forced,antialias:true,alpha:false})
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,1,.045,40)
  scene.add(camera)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const canvas=view.domElement
  el('bay').append(canvas)
  const lost=()=>failure('Graphics connection lost. Retry to reload the last saved shift.')
  canvas.addEventListener('webglcontextlost',lost)
  try{await view.init()}catch{
    failure('No graphics device available. Enable hardware acceleration or try a browser with WebGL 2.')
    return
  }
  const backend=view.backend as typeof view.backend & {device?:GPUDevice}
  const name=backend.device?'WebGPU':'WebGL 2'
  void backend.device?.lost.then(lost)
  backend.device?.addEventListener('uncapturederror',lost)
  set('backend',name+'   /   Local build')
  let title=true,locked=false
  const active=()=>!title&&!panel.open&&!failed
  function resize(){
    camera.aspect=innerWidth/innerHeight
    camera.fov=title?Math.max(45,2*Math.atan(.52/camera.aspect)*180/Math.PI):64
    camera.updateProjectionMatrix()
    view.setPixelRatio(Math.min(window.devicePixelRatio,1.5))
    view.setSize(innerWidth,innerHeight,false)
  }
  resize()
  window.addEventListener('resize',resize)
  await Promise.all([document.fonts.load('64px Anton'),document.fonts.load('600 16px Plex')])
  let store=await payroll().catch(()=>undefined)
  const b=store?.book??fresh()
  set('balance',credits(b))
  const storageError=()=>{store=undefined;set('storage','Session only · Save unavailable or open in another tab')}
  if(!store)storageError()
  let savedAt=b.activeSeconds
  function save(){
    savedAt=b.activeSeconds
    if(!store)return
    document.body.dataset.saved='pending'
    const revision=b.revision+1
    void store.save().then(()=>{
      if(b.revision===revision)document.body.dataset.saved='yes'
    }).catch(storageError)
  }

  let noticeUntil=0,receiptUntil=0,menuTime=0
  let promoted=complete(b)
  function notice(text:string,duration=1.6){
    set('notice',text)
    noticeUntil=g.time+duration
  }
  function feedback(kind:Signal,text:string){
    audio.cue(kind)
    if(kind==='paid'){
      set('reward',text)
      set('combo',b.last)
      receiptUntil=g.time+2.06
      if(!promoted&&complete(b)){
        promoted=true
        notice('Contract filed · Your raise is under review.',5)
        audio.cue('buy')
      }else if(!g.has('A1A')&&credits(b)>=60)notice('Plate available · Tab to install',3)
    }else if(text)notice(text)
    if(kind==='paid'||kind==='buy'||kind==='toggle')save()
  }
  const g=await makeShift(b,feedback)
  const animate=chamber(scene,g)
  const tool=mallet(camera,g)
  const toolRoot=camera.children[0]
  const unlock=()=>audio.unlock().catch(()=>notice('Audio unavailable'))
  const sound=button('sound')
  sound.onclick=()=>{
    audio.muted=!audio.muted
    sound.classList.toggle('muted',audio.muted)
    sound.ariaLabel=audio.muted?'Unmute':'Mute'
    sound.title=sound.ariaLabel+' (M)'
    if(audio.muted)audio.suspend()
    else if(!panel.open)void unlock().then(()=>audio.cue('grab'))
    if(!title)notice(audio.muted?'Muted':'Sound on')
  }
  function hud(){
    const target=g.charging??g.target()
    set('balance',credits(b))
    set('energy',b.energy)
    set('job',complete(b)?'Contract filed':'Employee Processing')
    set('objective',complete(b)?'Keep the line running':!b.deliveries?'Send a soul into the press':
      !g.has('A1A')?credits(b)<60?'Earn 60 CR for the return plate':'Press Tab to fit the return plate':
      !b.manualBanks?'Bank a soul off the left wall':!g.has('A1B')?'Install the clock feeder · 160 CR':'Reach '+quota+' gross credits')
    set('quota',b.gross+' / '+quota+' CR   ·   '+(b.manualBanks?'Bank filed':'Bank required'))
    el('progress').style.width=Math.min(100,b.gross/quota*100)+'%'
    set('feed',g.has('A1B')?'[F] Feeder '+(b.feeding?Math.ceil(g.nextFeed)+'s':'off'):'')
    el('reticle').classList.toggle('lock',!!target)
    el('meter').hidden=!g.charging
    el('power').style.width=g.power*100+'%'
    el('power').style.background=g.perfect?'var(--mint)':'var(--amber)'
    el('receipt').hidden=g.time>receiptUntil
    if(g.time>noticeUntil)set('notice','')
    const flying=g.souls.find(s=>s.mode==='flying'||s.mode==='press')
    const slip=flying&&[...flying.stamps].join('  +  ')
    set('tip',g.nearDesk&&!g.held?'[E] Upgrade desk':
      g.nearPlate&&!g.held?'[E] Set '+(b.highArc?'low':'high')+' return arc':
      g.charging?g.perfect?'Perfect · Release now':'Release to launch':
      g.held?'Click to throw   ·   [E] Set down':
      g.bank&&target?'Bank lined up · Click to launch':
      target?.mode==='flying'?'[E] Catch   ·   Click to redirect':
      target?!b.deliveries?'Click to strike   ·   [E] Grab':
        !b.manualBanks?'Hold right click + left click to bank':'Click or hold to strike   ·   [E] Grab':
      flying?slip||'In transit':g.souls.some(s=>s.mode==='ready')?'Approach a soul   ·   [R] Face the press':'')
  }

  function shop(){
    const list=el('shop')
    list.replaceChildren()
    set('detail',credits(b)+' CR available   ·   '+b.energy+' energy   ·   '+b.deliveries+' filed')
    for(const u of upgrades){
      const owned=g.has(u.id),locked=u.id!=='A1A'&&!g.has('A1A')
      const row=document.createElement('button')
      row.id=u.id
      row.disabled=owned||locked||credits(b)<u.price
      row.classList.toggle('owned',owned)
      row.append(u.title)
      const cost=document.createElement('span'),effect=document.createElement('small')
      cost.textContent=owned?'Installed':locked?'Needs plate':u.price+' CR'
      effect.textContent=u.effect
      row.append(cost,effect)
      row.onclick=()=>{
        if(g.buy(u.id)){shop();resume.focus()}
      }
      list.append(row)
    }
  }
  let last=0,accumulator=0
  function pause(board=false){
    if(failed||panel.open)return
    g.cancel()
    if(!title)save()
    audio.suspend()
    el('guide').hidden=board
    el('shop').hidden=!board
    set('heading',board?'Upgrades':title?'Controls':'Shift paused')
    set('detail',title?'Aim at the payroll press. A missed soul comes back.':'')
    set('ledger',title?name+' · '+el('cache').textContent:
      b.deliveries+' filed · '+b.auto+' automatic · '+b.gross+' gross CR · '+name+'\nLast slip · '+b.last)
    if(board)shop()
    set('resume',title?'Back':'Resume')
    panel.showModal()
    if(document.pointerLockElement)document.exitPointerLock()
    resume.focus()
  }
  function play(){
    if(failed)return
    g.cancel()
    panel.close()
    if(title){
      title=false
      el('title').hidden=true
      el('hud').hidden=false
      document.body.classList.add('active')
      resize()
      notice(b.deliveries?'Shift restored':'Welcome aboard. Your probation began yesterday.',3.1)
    }
    last=performance.now()
    accumulator=0
    void unlock()
    if(canvas.requestPointerLock){
      try{void canvas.requestPointerLock()?.catch(()=>notice('Mouse capture unavailable · Use arrow keys'))}
      catch{notice('Use arrow keys to aim')}
    }
  }
  button('start').onclick=play
  button('help').onclick=()=>pause()
  resume.onclick=()=>{if(title)panel.close();else play()}
  document.addEventListener('pointerlockchange',()=>{
    const was=locked
    locked=document.pointerLockElement===canvas
    if(was&&!locked&&active())pause()
  })
  const sensitivity=el('sensitivity') as HTMLInputElement
  function look(x:number,y:number){
    const p=g.player
    p.yaw-=x
    p.pitch=clamp(p.pitch-y,-1.23,1.23)
  }
  document.addEventListener('mousemove',e=>{
    if(!active()||!locked)return
    const scale=sensitivity.valueAsNumber*.0002
    look(e.movementX*scale,e.movementY*scale)
  })
  document.addEventListener('contextmenu',e=>{if(active())e.preventDefault()})
  document.addEventListener('mousedown',e=>{
    if(!active()||(!locked&&e.target!==canvas))return
    if(e.button===2)g.bank=true
    if(e.button===0)g.begin()
  })
  document.addEventListener('mouseup',e=>{
    if(!active())return
    if(e.button===0)g.release()
    if(e.button===2)g.bank=false
  })
  window.addEventListener('keydown',e=>{
    if(failed||e.altKey||e.ctrlKey||e.metaKey)return
    if(e.code==='Escape'){
      e.preventDefault()
      if(!e.repeat&&!panel.open&&!title)pause()
      else if(title&&panel.open)panel.close()
      return
    }
    if(panel.open)return
    if(e.code==='KeyM'&&!e.repeat)sound.click()
    if(title){
      if(e.code==='Enter'&&!e.repeat&&!(e.target instanceof HTMLButtonElement))button('start').click()
      return
    }
    e.preventDefault()
    if(e.repeat)return
    if(e.code==='Tab')pause(true)
    else if(e.code==='KeyE'&&g.interact()==='desk')pause(true)
    else if(e.code==='KeyF')g.toggle()
    else if(e.code==='KeyR'){
      for(const s of g.souls)g.recall(s)
      g.resetView()
    }else if(e.code==='KeyI')pause()
    else g.keys.add(e.code)
  })
  window.addEventListener('keyup',e=>g.keys.delete(e.code))
  window.addEventListener('blur',()=>{if(active())pause()})
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&active())pause()})
  window.addEventListener('pagehide',()=>{if(active())pause()})

  function draw(){
    toolRoot.visible=!title
    const p=g.player
    if(title){
      camera.position.set(0,1.54,4.27)
      camera.rotation.set(-.058,.29,0,'YXZ')
    }else{
      camera.position.set(p.x,p.y,p.z)
      camera.rotation.set(p.pitch,p.yaw,0,'YXZ')
      tool(reduced.matches)
      hud()
    }
    animate(reduced.matches?0:title?menuTime:g.time,accumulator/step,title,reduced.matches)
    view.render(scene,camera)
  }
  function frame(now:number){
    if(failed)return
    const elapsed=clamp((now-last)/1000,0,.125)
    last=now
    if(!panel.open){
      if(title)menuTime+=elapsed
      else{
        const key=(code:string)=>Number(g.keys.has(code))
        look((key('ArrowRight')-key('ArrowLeft'))*elapsed*1.45,(key('ArrowDown')-key('ArrowUp'))*elapsed)
        accumulator+=elapsed
        while(accumulator>=step){g.tick();accumulator-=step}
        if(b.activeSeconds-savedAt>=15)save()
      }
      try{draw()}catch(error){console.error(error);lost();return}
    }
    requestAnimationFrame(frame)
  }
  draw()
  if(failed)return
  button('start').disabled=false
  set('startLabel',b.deliveries?'Continue':'Clock in')
  document.body.dataset.renderer=name
  performance.mark('ready')
  last=performance.now()
  requestAnimationFrame(frame)
}
boot().catch(error=>{
  console.error(error)
  failure('Initialization failed. Check local files and graphics support, then retry.')
})
