import * as T from 'three/webgpu'
import {specimen} from './soul'
import {complete,credits,type Shift} from './shift'

type Kit=Record<'iron'|'black'|'red'|'steel'|'ochre'|'hot'|'brass'|'lamp'|'mint'|'stripes',T.Material>&{glowMap:T.Texture}
const pi=Math.PI
const cube=new T.BoxGeometry()
function part(parent:T.Object3D,geo:T.BufferGeometry,m:T.Material,x:number,y:number,z:number){
  const mesh=new T.Mesh(geo,m)
  mesh.position.set(x,y,z)
  parent.add(mesh)
  return mesh
}
function box(parent:T.Object3D,m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number){
  const mesh=part(parent,cube,m,x,y,z)
  mesh.scale.set(w,h,d)
  return mesh
}
function barrel(parent:T.Object3D,m:T.Material,x:number,y:number,z:number,r:number,h:number){
  return part(parent,new T.CylinderGeometry(r,r,h,32),m,x,y,z)
}
function label(parent:T.Object3D,text:string,x:number,y:number,z:number,w:number,h:number,color='#ffe3aa'){
  const c=document.createElement('canvas')
  c.width=768
  c.height=144
  const ctx=c.getContext('2d')!
  ctx.fillStyle=color
  ctx.textAlign='center'
  ctx.font='110px Anton'
  ctx.fillText(text,384,119,745)
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  return part(parent,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true}),x,y,z)
}
function group(parent:T.Object3D,x:number,y:number,z:number){
  const g=new T.Group()
  parent.add(g)
  g.position.set(x,y,z)
  return g
}
export function production(scene:T.Scene,g:Shift,k:Kit){
  const {iron,steel,black,red,ochre,hot,brass,lamp,mint,stripes}=k
  box(scene,black,0,4.7,1,14,.32,13)
  box(scene,iron,0,2.2,6.2,10,5,.3)
  for(const s of [-1,1]){
    box(scene,iron,4.12*s,2.2,2.45,.3,5,7.36)
    for(let i=0;i<5;i++){
      const z=1.55*i-.76
      box(scene,black,s*3.94,2,z,.17,4.6,.18)
      box(scene,brass,s*3.84,2,z,.045,4.6,.075)
      box(scene,black,s*3.85,3.54,z+.71,.36,.25,1.3)
      box(scene,lamp,s*3.66,3.52,z+.71,.036,.092,1.09)
      box(scene,red,s*3.9,.26,z+.74,.25,.5,1.46)
      box(scene,steel,s*3.9,4.39,z+.74,.24,.14,1.45)
    }
    for(const y of [.23,.48,3.78,4.05]){
      barrel(scene,y<1?steel:red,s*2.52,y,5.77,.102,2.87).rotation.z=pi/2
    }
    box(scene,black,s*1.52,1.79,5.78,.41,3.7,.34)
    box(scene,red,s*1.53,1.79,5.57,.22,3.45,.14)
  }
  const gate=group(scene,0,0,5.89)
  box(gate,black,0,1.6,0,2.78,3.2,.15)
  for(let i=0;i<13;i++)box(gate,steel,0,.13+.24*i,-.12,2.74,.215,.1)
  box(gate,stripes,0,.13,-.19,2.79,.24,.05)
  const sign=group(scene,0,3.5,5.52)
  sign.rotation.y=pi
  box(sign,black,0,0,0,3.21,.52,.15)
  label(sign,'02   INDUSTRIAL DAMNATION',0,0,.08,2.89,.36)
  const closed=group(scene,0,1.65,6)
  closed.rotation.y=pi
  label(closed,'END OF TEST SHIFT',0,0,.01,2.3,.42)
  // The press jaw and the opening share their position with the swept sensor.
  const press=group(scene,0,0,-1.99)
  box(press,black,0,1.42,-.49,3.13,2.85,.32)
  for(let i=-6;i<=6;i++)box(press,hot,i*.203,1.29,-.3,.064,1.77,.08)
  box(press,red,0,2.75,0,3.55,.69,.76)
  box(press,brass,0,2.77,.386,3.05,.51,.08)
  box(press,black,0,2.77,.443,2.97,.45,.05)
  label(press,'PAYROLL  PRESS',0,2.77,.48,2.69,.374)
  box(press,iron,0,.146,0,3.51,.292,1.07)
  box(press,lamp,0,.293,.39,2.73,.062,.27)
  const jaw=group(press,0,2.33,0)
  box(jaw,steel,0,0,0,2.76,.36,.69)
  box(jaw,stripes,0,0,.36,2.69,.26,.04)
  for(const s of [-1,1]){
    box(press,red,s*1.592,1.39,0,.42,2.52,.74)
    box(press,brass,s*1.59,1.29,.389,.24,1.92,.1)
    box(press,lamp,s*1.394,1.25,.408,.052,1.84,.06)
    barrel(jaw,steel,s*.91,1.18,0,.116,2.3)
    barrel(press,iron,s*.91,3.23,0,.22,.52)
    for(const h of [.31,2.29,2.99])
      barrel(press,iron,s*1.6,h,.452,.083,.061).rotation.x=pi/2
    for(let i=0;i<3;i++)
      box(press,lamp,s*(.63+i*.245),1.26,-.19,.128,.09,.04)
  }
  const target=group(press,0,1.25,-.11)
  for(const r of [.48,.3,.11])part(target,new T.TorusGeometry(r,.044,8,48),lamp,0,0,0)
  const dial=group(press,0,3.42,.51)
  dial.rotation.z=-.13
  barrel(dial,black,0,0,0,.448,.15).rotation.x=pi/2
  barrel(dial,brass,0,0,.08,.401,.052).rotation.x=pi/2
  barrel(dial,lamp,0,0,.111,.352,.032).rotation.x=pi/2
  for(let i=0;i<12;i++){
    const t=i*pi/6
    box(dial,black,.292*Math.sin(t),.292*Math.cos(t),.136,.022,.064,.01).rotation.z=-t
  }
  box(dial,black,-.08,.056,.147,.036,.23,.012).rotation.z=.94
  const hand=group(dial,0,0,.165)
  box(hand,red,0,.113,0,.023,.278,.018)
  const panel=group(scene,-3.78,1.36,.22)
  panel.rotation.y=pi/2
  box(panel,black,0,0,0,2.59,1.79,.1)
  box(panel,ochre,0,0,.062,2.48,1.68,.04)
  box(panel,iron,0,0,.1,2.37,1.58,.04)
  const bankLabel=label(panel,'BANK',0,.46,.133,1.94,.37)
  for(let i=0;i<3;i++)for(const d of [-1,1])
    box(panel,ochre,-.62+i*.55,-.221+d*.165,.131,.48,.118,.023).rotation.z=-d*.77
  const feeder=group(scene,0,0,2)
  const lever=group(feeder,-.54,.21,0)
  barrel(lever,red,0,0,0,.115,.41)
  barrel(lever,brass,0,.215,0,.131,.098)
  const desk=group(scene,3.48,0,3.15)
  desk.rotation.y=-pi/2
  box(desk,red,0,.54,0,1.36,1.08,.72)
  box(desk,black,0,1.09,0,1.47,.07,.87)
  box(desk,black,0,.68,.38,1.2,.43,.06)
  label(desk,'UPGRADES',0,.68,.417,1.1,.26)
  const bulb=barrel(desk,hot,0,1.24,0,.145,.22)
  const actors=g.souls.map(s=>{
    const station=group(scene,s.lane*1.48,0,2)
    for(const [h,r,y,m] of [[.096,.705,.047,black],[.052,.671,.113,steel],[.09,.61,.18,red],[.041,.562,.24,iron],
      [.7,.62,4.2,red],[.126,.68,3.87,steel],[.093,.568,3.79,black]] as const)barrel(station,m,0,y,0,r,h)
    for(const r of [.43,.52])part(station,new T.TorusGeometry(r,.016,8,48),s.lane?lamp:mint,0,.27,0).rotation.x=pi/2
    const model=group(scene,0,0,0),animate=specimen(model,!!s.lane)
    const shadow=part(scene,new T.PlaneGeometry(1.38,1.38),new T.MeshBasicMaterial({
      color:0x120910,map:k.glowMap,transparent:true,opacity:.8,depthWrite:false}),0,.01,0)
    shadow.rotation.x=-pi/2
    return (time:number,alpha:number,menu:boolean)=>{
      station.visible=s.mode!=='closed'
      model.visible=shadow.visible=menu?!s.lane:!['closed','refill'].includes(s.mode)
      if(!model.visible)return
      const x=menu?0:T.MathUtils.lerp(s.prev.x,s.p.x,alpha)
      const z=menu?2:T.MathUtils.lerp(s.prev.z,s.p.z,alpha)
      const y=menu?1.18+.04*Math.sin(time*2.3):T.MathUtils.lerp(s.prev.y,s.p.y,alpha)
      const size=s.mode==='held'?.32:.57
      model.scale.setScalar(size)
      if(s.mode==='press')model.scale.y*=Math.max(.04,1-s.age*3.4)
      model.position.set(x,y-.34*model.scale.y/.57,z)
      model.rotation.y=menu?-.18:Math.atan2(g.player.x-x,g.player.z-z)
      model.rotation.z=s.mode==='flying'?.34*Math.sin(s.age*10):0
      shadow.position.set(x,Math.hypot(x-station.position.x,z-2)<.66?.27:.009,z)
      animate(time,0,s.mode==='flying'?6:0,s.hit+(s===g.charging?.52*g.power:0))
    }
  })
  const guide=Array.from({length:22},()=>part(scene,new T.SphereGeometry(.038,8,6),mint,0,0,0))
  const flecks=Array.from({length:19},()=>box(scene,lamp,0,0,0,.043,.071,.032))
  let count=g.book.deliveries,burst=-1,gateLift=0
  return (time:number,alpha:number,menu:boolean,reduced:boolean)=>{
    for(const draw of actors)draw(time,alpha,menu)
    jaw.position.y=2.33-g.jaw*1.83
    target.visible=g.jaw<.43
    hand.rotation.z=-time*1.5
    panel.visible=!menu
    bankLabel.visible=!menu
    panel.position.x=-3.78+.34*g.plateTime
    panel.rotation.y=pi/2+.24*g.plateTime
    panel.rotation.x=.22*Math.sin(g.plateTime*pi)-(g.book.highArc?.27:0)
    feeder.visible=g.has('A1B')
    lever.position.y=.2+(g.book.feeding?Math.max(0,1-g.nextFeed)*.26:0)
    bulb.material=credits(g.book)>=60?mint:hot
    gateLift=Math.min(3.2,gateLift+(complete(g.book)?.035:0))
    gate.position.y=gateLift
    const focused=g.charging??g.target()
    const preview=focused&&(g.bank||g.charging||g.misses>1)&&!menu
    const v=preview?g.shot(focused,g.bank):null
    guide.forEach((dot,i)=>{
      dot.visible=!!v
      if(!v||!focused)return
      const p=focused.p,t=(i+1)*.031
      const x=p.x+v.x*t,z=p.z+v.z*t,y=p.y+v.y*t-5*t*t
      dot.visible=x>-(g.has('A1A')?3.07:3.68)&&Math.abs(x)<3.7&&z>-1.6&&y>0
      dot.position.set(x,y,z)
    })
    if(count!==g.book.deliveries){burst=time;count=g.book.deliveries}
    flecks.forEach((m,i)=>{
      const t=time-burst
      m.visible=!reduced&&t<.67
      if(m.visible){
        m.position.set(Math.sin(i*19)*t*3,.74+t*(i%7)-6*t*t,-1.47+t*(i%4))
        m.rotation.set(i+t*7,t*4,i*.7)
      }
    })
  }
}

// A camera-local payroll mallet with brass end caps, grip, bolts and a stamp.
export function mallet(camera:T.PerspectiveCamera,g:Shift){
  const root=group(camera,0,0,0)
  const paint=(color:number)=>new T.MeshPhongMaterial({color,specular:0x544136,shininess:28,emissive:new T.Color(color).multiplyScalar(.24)})
  const brass=paint(0xdb9239),red=paint(0xb72d1e),iron=paint(0x34282c),grip=paint(0x512d25)
  barrel(root,grip,0,-.25,0,.038,.59)
  for(let i=0;i<8;i++)barrel(root,iron,0,-.198-i*.034,0,.044,.019)
  barrel(root,brass,0,-.118,0,.052,.08)
  barrel(root,brass,0,.113,0,.048,.057)
  box(root,red,0,0,0,.268,.206,.207)
  box(root,iron,0,0,.108,.216,.145,.024)
  box(root,brass,0,0,.124,.198,.126,.012)
  box(root,iron,0,0,.134,.173,.108,.01)
  label(root,'H.I.F.',0,0,.142,.169,.074)
  for(const s of [-1,1]){
    for(const [x,r,w,m] of [[.135,.145,.039,iron],[.172,.132,.066,brass],[.204,.14,.026,iron],[.229,.122,.034,brass]] as const)
      barrel(root,m,s*x,0,0,r,w).rotation.z=pi/2
    for(const d of [-1,1])barrel(root,brass,s*.101,d*.083,.108,.011,.016).rotation.x=pi/2
  }
  const ratchet=barrel(root,brass,0,-.18,0,.061,.048)
  const glove=part(root,new T.SphereGeometry(.089,16,12),iron,0,-.36,0)
  glove.scale.y=1.27
  return (reduced:boolean)=>{
    ratchet.visible=g.has('P1A')
    const wind=g.power,hit=Math.sin(g.swing*pi)**2
    const bob=!reduced&&g.keys.size?Math.sin(g.time*11)*.011:0
    const wide=Math.min(1,camera.aspect/1.65)
    root.position.set((.52+.04*wind-.39*hit)*wide,-.235+.124*wind-.06*hit+bob,-.77-.1*hit)
    root.scale.setScalar(.85*wide)
    root.rotation.set(-.14+.24*wind-1.09*hit,-.12-.11*wind,.17-.42*wind+.9*hit,'YXZ')
  }
}
