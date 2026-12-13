import * as T from 'three/webgpu'

const tau = Math.PI * 2
const ink = new T.MeshPhongMaterial({ color: 0x160f22, specular: 0x322939, shininess: 60 })
const glint = new T.MeshBasicMaterial({ color: 0xfffdf0 })
const blush = new T.MeshBasicMaterial({ color: 0xffab8b })
const skin = new T.MeshPhongMaterial({ color: 0x84ffde, emissive: 0x277562, specular: 0x669487, shininess: 36, vertexColors: true })

// Each row defines height, radius and the tip's lateral drift in local space.
function flame() {
  const contour = new T.CatmullRomCurve3([
    [0,0,0],[.09,.39,0],[.29,.57,0],[.56,.60,0],[.89,.51,-.015],
    [1.13,.345,-.035],[1.29,.21,.01],[1.43,.115,.145],[1.57,.055,.21],[1.67,0,.175]
  ].map(([y,r,x]) => new T.Vector3(x,y,r)))
  const points:number[]=[], colors:number[]=[], bones:number[]=[], weights:number[]=[], faces:number[]=[]
  const n=64
  contour.getPoints(48).forEach(({x,y,z:r},j)=>{
    const w=T.MathUtils.smoothstep(y,.98,1.58)
    const color=new T.Color(0x31cbb3).lerp(new T.Color(0xfafff7),T.MathUtils.smoothstep(y,0,.86))
    for(let i=0;i<n;i++){
      const angle=i*tau/n
      const a=j*n+i, b=j*n+(i+1)%n
      points.push(x+r*Math.sin(angle),y+.025*Math.cos(5*angle)*Math.sin(Math.PI*Math.min(1,y/.4)),r*.88*Math.cos(angle))
      colors.push(color.r,color.g,color.b)
      bones.push(0,1,0,0)
      weights.push(1-w,w,0,0)
      if(j) faces.push(a-n,b-n,a,b-n,b,a)
    }
  })
  const g=new T.BufferGeometry()
  g.setIndex(faces)
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(bones,4))
  g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
  g.computeVertexNormals()
  const mesh=new T.SkinnedMesh(g,skin)
  const base=new T.Bone(), tip=new T.Bone()
  tip.position.y=1.05
  base.add(tip)
  mesh.add(base)
  mesh.bind(new T.Skeleton([base,tip]))
  mesh.frustumCulled=false
  return {mesh,tip}
}

export function specimen(scene:T.Group,blue=false) {
  const soul=new T.Group()
  scene.add(soul)
  const {mesh,tip}=flame()
  if(blue){
    mesh.material=skin.clone()
    mesh.material.color.setHex(0x80bfff)
    mesh.material.emissive.setHex(0x334987)
  }
  soul.add(mesh)
  const ball=new T.SphereGeometry(1,32,20)
  function oval(mat:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,parent:T.Object3D=soul) {
    const obj=new T.Mesh(ball,mat)
    obj.position.set(x,y,z)
    obj.scale.set(w,h,d)
    parent.add(obj)
    return obj
  }
  const palms=new T.MeshPhongMaterial({color:blue?0x84b9ff:0x70ffda,emissive:0x368978,specular:0x9cfce4})
  const eyes:T.Group[]=[],hands:T.Group[]=[]
  for(const s of [-1,1]){
    const eye=new T.Group()
    soul.add(eye)
    eye.position.set(s*.214,.717,.453)
    eye.rotation.y=.33*s
    eye.rotation.x=-.19
    oval(ink,0,0,0,.091,.149,.046,eye)
    oval(glint,-.024,.055,.042,.024,.031,.009,eye)
    oval(glint,.031,-.052,.042,.01,.012,.006,eye)
    eyes.push(eye)
    const cheek=oval(blush,s*.364,.557,.422,.075,.031,.017)
    cheek.rotation.y=.62*s
    const brow=oval(ink,s*.214,.943,.38,.087,.021,.022)
    brow.rotation.set(-.26,s*.45,-s*.43)
    const hand=new T.Group()
    soul.add(hand)
    hand.position.set(.753*s,.48,.14)
    oval(palms,0,0,0,.117,.164,.125,hand)
    oval(palms,-s*.086,.055,.037,.063,.078,.073,hand)
    hands.push(hand)
  }
  // A clipped paper slip with a tiny punched corner.
  const slip=new T.Group()
  slip.position.set(.316,.218,.476)
  slip.rotation.set(.18,.42,-.28)
  const paper=new T.Mesh(new T.BoxGeometry(.196,.246,.016),glint)
  slip.add(paper)
  for(const [w,y] of [[.028,.083],[.129,-.03],[.083,-.065]]){
    const punch=new T.Mesh(new T.BoxGeometry(w,.019,.02),ink)
    punch.position.y=y
    slip.add(punch)
  }
  soul.add(slip)
  const mouth=oval(ink,0,.534,.526,.058,.068,.018)
  const halo=new T.Mesh(new T.TorusGeometry(.354,.027,12,72),new T.MeshPhongMaterial({
    color:0xffc34d,emissive:0xb45b0a,specular:0xffed9a,shininess:24
  }))
  scene.add(halo)
  return (time:number,bottom:number,speed:number,hit:number)=>{
    const bob=Math.sin(time*2.35)
    const stretch=1+Math.min(.13,speed*.024)-hit*.25+.018*bob
    soul.position.y=bottom
    soul.scale.set(1/Math.sqrt(stretch),stretch,1/Math.sqrt(stretch))
    soul.rotation.y=.14*Math.sin(time*1.35)
    tip.rotation.z=.23*Math.sin(time*3.1)
    halo.position.set(.13, bottom+1.79*stretch+.045*Math.sin(time*2.35-.8),0)
    halo.rotation.set(1.37,.13,.14+time*.4)
    for(const eye of eyes)eye.scale.y=1-.96*Math.pow(Math.max(0,Math.sin(time*1.9-1)),96)
    mouth.scale.y=.065+speed*.006
    slip.rotation.x=.18+Math.sin(time*5)*.11+speed*.07
    hands.forEach((hand,i)=>{
      hand.rotation.z=(i?1:-1)*(-.41+.22*bob-speed*.15)
      hand.position.y=.43+.075*Math.sin(time*2.35-.93+i*.4)+speed*.065
    })
  }
}
