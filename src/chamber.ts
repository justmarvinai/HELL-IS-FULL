import * as T from 'three/webgpu'
import { production } from './floor'
import type { Shift } from './shift'

const pi=Math.PI


function texture(w:number,h:number,paint:(ctx:CanvasRenderingContext2D)=>void){
  const c=document.createElement('canvas')
  c.width=w
  c.height=h
  paint(c.getContext('2d')!)
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return map
}

export function chamber(scene:T.Scene,g:Shift) {
  let seed=127
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const grain=texture(512,512,c=>{
    c.fillStyle='#eee8e2'
    c.fillRect(0,0,512,512)
    for(let i=0;i<42000;i++){
      c.fillStyle='rgba(25,18,26,'+rand()*.23+')'
      c.fillRect(rand()*512,rand()*512,rand()*2,rand()*3)
    }
    for(let i=0;i<300;i++){
      c.fillStyle='rgba(57,36,23,.09)'
      c.fillRect(rand()*512,rand()*512,rand()**3*38,1)
    }
  })
  const paint=(color:number,specular=0x342c28)=>new T.MeshPhongMaterial({color,specular,shininess:27,map:grain})
  const lit=(color:number)=>new T.MeshBasicMaterial({color})
  const iron=paint(0x443f46), steel=paint(0x82766c), black=paint(0x211e26,0x151218)
  const red=paint(0x9a3020),brass=paint(0xd58c42),ochre=paint(0xe4a632)
  const hot=lit(0xff6725),lamp=lit(0xffebae),mint=lit(0x8cffe0)
  const stripes=new T.MeshPhongMaterial({map:texture(1024,128,c=>{
    c.fillStyle='#211d20'
    c.fillRect(0,0,1024,128)
    c.fillStyle='#ffba26'
    c.transform(1,0,-.7,1,0,0)
    for(let x=0;x<1152;x+=128)c.fillRect(x,0,64,128)
    c.fillStyle='#241c1980'
    for(let i=0;i<3600;i++)c.fillRect(rand()*1024,rand()*128,rand()*5,rand()*3)
  })})
  const glowMap=texture(128,128,c=>{
    const g=c.createRadialGradient(64,64,0,64,64,64)
    g.addColorStop(0,'#fff')
    g.addColorStop(.26,'#ffffff60')
    g.addColorStop(1,'#ffffff00')
    c.fillStyle=g
    c.fillRect(0,0,128,128)
  })
  function glow(x:number,y:number,z:number,w:number,h:number,color:number,intensity:number) {
    const m=new T.SpriteMaterial({map:glowMap,color,transparent:true,opacity:intensity,blending:T.AdditiveBlending,depthWrite:false})
    const s=new T.Sprite(m)
    s.position.set(x,y,z)
    s.scale.set(w,h,1)
    scene.add(s)
    return s
  }
  function place(g:T.BufferGeometry,m:T.Material,x:number,y:number,z:number) {
    const o=new T.Mesh(g,m)
    o.position.set(x,y,z)
    scene.add(o)
    return o
  }
  const cube=new T.BoxGeometry()
  function box(m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number){
    const o=place(cube,m,x,y,z)
    o.scale.set(w,h,d)
    return o
  }
  function tube(m:T.Material,r:number,coords:number[][]){
    const curve=new T.CatmullRomCurve3(coords.map(p=>new T.Vector3(...p)))
    return place(new T.TubeGeometry(curve,48,r,16,false),m,0,0,0)
  }
  function batch(g:T.BufferGeometry,m:T.Material,count:number,transform:(o:T.Object3D,i:number)=>void){
    const instances=new T.InstancedMesh(g,m,count)
    for(let i=0;i<count;i++){
      const part=new T.Object3D()
      transform(part,i)
      part.updateMatrix()
      instances.setMatrixAt(i,part.matrix)
    }
    scene.add(instances)
    return instances
  }
  function sign(x:number,z:number,left:boolean){
    const panel=texture(512,640,c=>{
      c.textAlign='center'
      c.fillStyle='#f6d5aa'
      if(left){
        c.font='98px Anton'
        c.fillText('B A Y',256,153)
        c.font='416px Anton'
        c.fillText('01',256,557)
      }else{
        c.fillStyle='#ffb727'
        c.lineWidth=28
        c.strokeStyle='#ffb727'
        c.lineJoin='round'
        c.beginPath()
        c.moveTo(256,86)
        c.lineTo(464,427)
        c.lineTo(48,427)
        c.closePath()
        c.stroke()
        c.font='215px Anton'
        c.fillText('!',256,372)
        c.font='68px Anton'
        c.fillText('KEEP CLEAR',256,550)
      }
      for(let i=0;i<6200;i++) c.clearRect(rand()*512,rand()*640,rand()*4,rand()*3)
    })
    place(new T.PlaneGeometry(1.05,1.31),new T.MeshBasicMaterial({map:panel,transparent:true,opacity:.75}),x,1.8,z)
  }

  scene.background=new T.Color(0x21171f)
  scene.fog=new T.FogExp2(0x301b22,.043)
  box(black,0,1.5,-4,20,9,.5)
  batch(cube,iron,25,(o,i)=>{
    o.position.set((i-12)*.48,1.8,-3.62)
    o.scale.set(.46,7,.21)
  })
  batch(cube,iron,110,(o,i)=>{
    o.position.set((i%10-4.5)*1.3,-.08,Math.floor(i/10)-3.5)
    o.scale.set(1.28,.15,.98)
  })
  // Recessed pressure door and its segmented illuminated collar.
  function rim(r:number,thickness:number,z:number,m:T.Material){
    place(new T.TorusGeometry(r,thickness,12,96),m,0,1.59,z)
  }
  rim(2.42,.24,-3.33,black)
  rim(2.53,.084,-3.10,steel)
  rim(2.32,.081,-3.04,red)
  rim(2.21,.025,-3.04,hot)
  rim(2.08,.12,-3.14,iron)
  rim(1.94,.035,-3.10,brass)
  batch(cube,steel,24,(o,i)=>{
    const a=pi*i/12
    o.position.set(2.4*Math.cos(a),1.59+2.4*Math.sin(a),-2.98)
    o.scale.set(.4,.13,.16)
    o.rotation.z=a
  })
  batch(new T.CylinderGeometry(.056,.056,.06,6),black,24,(o,i)=>{
    const a=pi*i/12
    o.position.set(2.43*Math.cos(a),1.59+2.43*Math.sin(a),-2.88)
    o.rotation.x=pi/2
  })
  for(const s of [-1,1]){
    box(black,s*3.4,1.98,-3.18,1.4,4.75,.48)
    box(iron,s*3.4,1.88,-2.91,1.29,2.1,.08)
    sign(s*3.4,-2.86,s<0)
    for(const y of [.72,3.04])box(steel,s*3.4,y,-2.88,1.36,.1,.15)
    for(const x of [2.83,3.97])for(const y of [.95,2.8])
      box(steel,s*x,y,-2.84,.06,.06,.04)
    box(black,s*3.4,2.88,-2.72,.92,.19,.28)
    box(lamp,s*3.4,2.8,-2.57,.79,.055,.05)
    glow(s*3.4,2.78,-2.49,1.7,.67,0xff9834,.7)
    for(let j=0;j<3;j++){
      const x=s*(4.32+j*.44), y=3.54+j*.38
      tube(j===1?steel:red,.176,[[x,-.4,-2.16],[x,y-.49,-2.16],[x-s*.1,y-.16,-2.16],[x-s*.48,y,-2.16],[s*.2,y,-2.16]])
      for(const h of [.59,2.58,2.75])
        place(new T.CylinderGeometry(.222,.222,.102,20),iron,x,h,-2.16)
    }
    for(let i=0;i<5;i++){
      tube(black,.022+i*.005,[[s*6,4.9,-1],[s*3.2,3.31+i*.08,-1.62],[s*.4,4.5,-1.54]])
    }
    box(black,s*3.72,.56,-1.44,2.8,1.21,.32)
    box(hot,s*3.72,.56,-1.23,2.58,.85,.05)
    batch(cube,black,20,(o,i)=>{
      o.position.set(s*(2.44+i*.135),.56,-1.16)
      o.scale.set(.078,1,.14)
    })
    for(const y of [.13,.56,.99])box(iron,s*3.72,y,-1.13,2.65,.055,.13)
    glow(s*3.73,.63,-.99,4.9,2,0xff4309,.68)
    box(stripes,s*2.08,.007,.39,3.2,.01,.29).rotation.y=pi/2
    box(black,s*2.04,.93,-1.98,.37,1.86,.52)
    box(hot,s*2.04,1.34,-1.7,.079,.72,.05)
    glow(s*2.04,1.31,-1.65,.7,1.5,0xff5114,.6)
    box(black,s*5.7,1.6,0,.4,6,9)
  }
  glow(0,1.37,-1.75,4.1,3.7,0xff6821,.42)
  box(black,0,4.31,-.9,2.5,.24,.64)
  box(lamp,0,4.18,-.9,2.21,.044,.58)
  glow(0,4.17,-.87,4.4,1.38,0xffd789,.63)
  scene.add(new T.HemisphereLight(0xffeee0,0x995446,.72))
  function light(color:number,power:number,x:number,y:number,z:number,range:number) {
    const l=new T.PointLight(color,power,range)
    l.position.set(x,y,z)
    scene.add(l)
    return l
  }
  light(0xffe6bc,17,-1,3.7,1.2,7)
  light(0x9cffef,6,1.3,2.75,.65,5)
  for(const s of [-1,1])light(0xff4a12,18,s*3.12,1.55,-.58,5)
  light(0xffddb5,12,0,3.46,3.8,7)
  light(0xff691f,10,0,1.15,-1.62,3.7)
  const particles=batch(new T.OctahedronGeometry(.009),hot,100,()=>{})
  const data=Array.from({length:particles.count},()=>[rand()*10-5,rand()*4,rand()*4-2,.1+rand()*.3])
  const p=new T.Object3D()
  const animate=production(scene,g,{iron,steel,black,red,ochre,hot,brass,lamp,mint,stripes,glowMap})
  return (time:number,alpha:number,menu:boolean,reduced:boolean)=>{
    animate(time,alpha,menu,reduced)
    data.forEach(([x,start,z,v],i)=>{
      const h=(start+time*v)%4
      p.position.set(x+.19*Math.sin(h*3),h,z)
      p.scale.setScalar(Math.min(1,4-h,Math.abs(x)*.6)*(.62+.48*Math.sin(v*time*8+i)))
      p.updateMatrix()
      particles.setMatrixAt(i,p.matrix)
    })
    particles.instanceMatrix.needsUpdate=true
  }
}
