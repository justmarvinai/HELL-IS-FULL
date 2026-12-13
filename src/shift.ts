import R from '@dimforge/rapier3d-compat'

export const step=1/60, quota=1200, pressZ=-1.6
export const upgrades=[
  {id:'A1A',title:'Return plate',price:60,effect:'Fit a sprung plate on the left wall. Banks gain a powered stamp.'},
  {id:'A1B',title:'Clock feeder',price:160,effect:'Send a soul to the plate every six seconds. Press F to toggle.'},
  {id:'S1A',title:'Twin intake',price:120,effect:'Open the blue hatch on the right. Inflatable souls kick higher off a bank.'},
  {id:'C1A',title:'Clean bank seal',price:190,effect:'Earn two more stamps for a manual bank without a floor bounce.'},
  {id:'P1A',title:'Charge ratchet',price:240,effect:'Hold a perfect charge indefinitely once the meter turns green.'}
] as const
export type Upgrade=(typeof upgrades)[number]['id']
export type RecordBook={
  schema:1,gross:number,energy:number,deliveries:number,manualBanks:number,
  auto:number,best:number,owned:Upgrade[],feeding:boolean,revision:number,
  last:string,activeSeconds:number,highArc:boolean
}
export function fresh():RecordBook{
  return {schema:1,gross:0,energy:0,deliveries:0,manualBanks:0,auto:0,best:0,
    owned:[],feeding:false,revision:0,last:'No receipts yet',activeSeconds:0,highArc:false}
}
export const credits=(b:RecordBook)=>b.gross-upgrades.reduce((sum,u)=>sum+(b.owned.includes(u.id)?u.price:0),0)
export const complete=(b:RecordBook)=>b.gross>=quota&&b.manualBanks>0
export const clamp=(x:number,min:number,max:number)=>Math.max(min,Math.min(x,max))
export type Point={x:number,y:number,z:number}
export const point=(x:number,y:number,z:number)=>({x,y,z})
const radius=.29,wall=3.68,plate=3.07,gravity=10
const spawn=(lane:number)=>point(lane*1.48,1.08,2)
type Mode='arriving'|'ready'|'flying'|'held'|'returning'|'press'|'refill'|'closed'
export type Soul={
  lane:number,id:number,body:R.RigidBody,mode:Mode,p:Point,prev:Point,from:Point,
  age:number,air:number,bounces:number,stamps:Set<string>,guided:boolean,
  manual:boolean,perfect:boolean,hit:number
}
export type Signal='launch'|'bank'|'paid'|'return'|'buy'|'grab'|'arrival'|'bump'|'press'|'miss'|'toggle'
export type Feedback=(signal:Signal,text:string,soul?:Soul)=>void

export function priceSlip(stamps:number,perfect:boolean){
  const multiplier=Math.min(3,1+.25*(stamps+Number(perfect)))
  return {amount:Math.floor(10*multiplier),energy:Math.max(0,stamps-1),multiplier}
}

export class Shift {
  book:RecordBook
  report:Feedback
  world=new R.World(point(0,-gravity,0))
  events=new R.EventQueue(true)
  player={x:0,y:1.65,z:4.15,yaw:0,pitch:-.095,vy:0}
  keys=new Set<string>()
  souls:Soul[]=[]
  time=0
  nextFeed=6
  sequence=0
  charging:Soul|null=null
  held:Soul|null=null
  bank=false
  charge=0
  swing=0
  jaw=0
  misses=0
  plateTime=0
  constructor(book:RecordBook,report:Feedback){
    this.book=book
    this.report=report
    this.world.timestep=step
    this.plateTime=this.has('A1A')?1:0
    // Floor and ceiling use Rapier. Swept side planes distinguish banks from gutter returns.
    for(const y of [-.25,4.7])
      this.world.createCollider(R.ColliderDesc.cuboid(5,.25,7).setTranslation(0,y,1).setFriction(.35).setRestitution(.45))
    for(const lane of [0,1]){
      const p=spawn(lane)
      const body=this.world.createRigidBody(R.RigidBodyDesc.dynamic().setCcdEnabled(true).lockRotations())
      this.world.createCollider(R.ColliderDesc.ball(radius).setRestitution(.64)
        .setActiveEvents(R.ActiveEvents.COLLISION_EVENTS),body)
      body.setEnabled(false)
      const s:Soul={lane,body,p,prev:p,from:p,id:0,mode:'closed',age:0,air:0,bounces:0,
        stamps:new Set(),manual:false,perfect:false,guided:false,hit:0}
      this.souls.push(s)
      if(!lane||this.has('S1A'))this.arrive(s)
    }
  }
  has(id:Upgrade){return this.book.owned.includes(id)}
  buy(id:Upgrade){
    const u=upgrades.find(o=>o.id===id)
    if(!u||this.has(id)||(!this.has('A1A')&&id!=='A1A')||credits(this.book)<u.price)return false
    this.book.owned.push(id)
    if(id==='A1B'){this.book.feeding=true;this.nextFeed=6}
    if(id==='S1A')this.arrive(this.souls[1])
    this.report('buy',u.title+' installed')
    return true
  }
  toggle(){
    if(!this.has('A1B'))return
    this.book.feeding=!this.book.feeding
    this.nextFeed=6
    this.report('toggle',this.book.feeding?'Clock feeder running':'Clock feeder stopped')
  }
  cancel(){
    this.keys.clear()
    this.charging=null
    this.charge=0
    this.bank=false
  }
  get perfect(){return this.charge>=.72&&(this.charge<=.98||this.has('P1A'))}
  get power(){return clamp((this.charge-.12)/.77,0,1)}
  get nearDesk(){return Math.hypot(this.player.x-3.45,this.player.z-3.15)<1.55}
  get nearPlate(){return this.has('A1A')&&this.player.x< -2.05&&this.player.z<1.6}
  resetView(){
    this.cancel()
    Object.assign(this.player,{x:0,y:1.65,z:4.15,yaw:0,pitch:-.095,vy:0})
  }
  move(){
    const p=this.player
    const down=(key:string)=>Number(this.keys.has(key))
    const dx=down('KeyD')-down('KeyA'),dz=down('KeyS')-down('KeyW')
    const speed=(down('ShiftLeft')||down('ShiftRight')?5.3:3.2)*step/Math.max(1,Math.hypot(dx,dz))
    p.x=clamp(p.x+speed*(dx*Math.cos(p.yaw)+dz*Math.sin(p.yaw)),-3.56,3.56)
    p.z=clamp(p.z+speed*(dz*Math.cos(p.yaw)-dx*Math.sin(p.yaw)),-.71,5.55)
    if(this.has('A1A')&&p.z<1.6)p.x=Math.max(-2.87,p.x)
    if(p.z>2.32&&p.z<3.98)p.x=Math.min(2.78,p.x)
    if(this.keys.delete('Space')&&p.y<=1.65)p.vy=3.4
    p.vy-=step*10
    p.y=Math.max(1.65,p.y+p.vy*step)
    if(p.y===1.65)p.vy=0
    for(const s of this.souls){
      if(s.mode!=='ready')continue
      const x=p.x-s.p.x,z=p.z-s.p.z,d=Math.hypot(x,z)
      if(d<.68&&d>0){p.x=s.p.x+x*.68/d;p.z=s.p.z+z*.68/d}
    }
  }
  target(){
    if(this.held)return this.held
    const p=this.player
    let best=Infinity,chosen:Soul|null=null
    for(const s of this.souls){
      if(s.mode!=='ready'&&s.mode!=='flying')continue
      const d=Math.hypot(s.p.x-p.x,s.p.y-p.y,s.p.z-p.z)
      const facing=(-(s.p.x-p.x)*Math.sin(p.yaw)-(s.p.z-p.z)*Math.cos(p.yaw))*Math.cos(p.pitch)+(s.p.y-p.y)*Math.sin(p.pitch)
      const score=d-facing
      if(d<=2.85&&(facing/d>.68||d<1.15||this.bank)&&score<best){best=score;chosen=s}
    }
    return chosen
  }
  interact(){
    const s=this.target()
    if(this.nearDesk&&!this.held)return 'desk'
    if(this.nearPlate&&!this.held){
      this.book.highArc=!this.book.highArc
      this.report('toggle',this.book.highArc?'High return arc':'Low return arc')
      return
    }
    if(!s)return
    this.charging=null
    this.charge=0
    this.clearSlip(s)
    if(this.held){
      this.held=null
      s.manual=true
      this.fly(s,point(0,-.8,0))
    }else{
      this.held=s
      this.mode(s,'held')
      this.report('grab','Caught · Aim and throw',s)
    }
  }
  begin(){
    if(this.swing>.32)return
    this.charging=this.target()
    this.charge=0
    if(!this.charging){this.swing=1;this.report('miss','Move closer to a soul')}
  }
  release(){
    const s=this.charging
    this.charging=null
    if(!s)return
    const p=this.player
    if(s===this.held||((s.mode==='ready'||s.mode==='flying')&&Math.hypot(s.p.x-p.x,s.p.y-p.y,s.p.z-p.z)<2.9))
      this.launch(s,this.bank,false)
    this.charge=0
  }
  shot(s:Soul,bank:boolean,auto=false){
    const pos=s.p,p=this.player
    const speed=7.1+(auto?0:this.power)*6
    if(bank){
      const x=-(this.has('A1A')?plate:wall)
      const z=clamp((pos.z+pressZ)/2,-.44,.95)
      const t=Math.max(.24,Math.hypot(x-pos.x,z-pos.z)/(speed+1.4))
      return point((x-pos.x)/t,(1.48-pos.y)/t+gravity*t/2,(z-pos.z)/t)
    }
    const aimedX=-Math.sin(p.yaw),aimedZ=-Math.cos(p.yaw)
    const span=Math.hypot(pos.x,pos.z-pressZ)
    const along=(-pos.x*aimedX+(pressZ-pos.z)*aimedZ)/Math.max(span,.01)
    // Only assist shots pointed at the opening. High, low and sideways aims remain free.
    if(along>.98&&Math.abs(p.pitch+.08)<.33&&span>.24){
      const t=span/speed
      return point(-pos.x/t,(1.2-pos.y)/t+gravity*t/2,(pressZ-pos.z)/t)
    }
    const flat=speed*Math.cos(p.pitch)
    return point(aimedX*flat,2.4+speed*Math.sin(p.pitch),aimedZ*flat)
  }
  launch(s:Soul,bank:boolean,auto:boolean){
    const v=this.shot(s,bank,auto)
    if(s.mode==='flying')s.stamps.add('Redirect')
    if(s===this.held){s.stamps.add('Throw');this.held=null}
    if(!auto)this.swing=1
    s.manual=!auto
    s.perfect=!auto&&this.perfect
    if(!auto&&this.power>.8)s.stamps.add('Overdrive')
    s.guided=bank
    s.hit=1
    this.fly(s,v)
    this.report('launch',auto?'Clock feeder':s.perfect?'Perfect release':'',s)
  }
  fly(s:Soul,v:Point){
    this.mode(s,'flying')
    s.body.setBodyType(R.RigidBodyType.Dynamic,true)
    s.body.setTranslation(s.p,true)
    s.body.setLinvel(v,true)
    s.air=0
  }
  mode(s:Soul,mode:Mode){
    s.mode=mode
    s.age=0
    s.from=s.p
    s.body.setEnabled(mode==='flying'||mode==='ready')
    if(mode==='ready'){
      s.body.setBodyType(R.RigidBodyType.Fixed,true)
      s.body.setTranslation(s.p,true)
    }
  }
  arrive(s:Soul){
    s.id=++this.sequence
    s.p=s.prev=point(s.lane*1.48,3.7,2)
    this.mode(s,'arriving')
  }
  recall(s:Soul){
    if(s.mode!=='flying'&&s.mode!=='held')return
    if(this.held===s)this.held=null
    if(this.charging===s){this.charging=null;this.charge=0}
    this.mode(s,'returning')
    this.misses++
    this.clearSlip(s)
    this.report('return','Returned · No charge',s)
  }
  clearSlip(s:Soul){
    s.stamps.clear()
    s.guided=s.perfect=s.manual=false
    s.bounces=0
  }
  settle(s:Soul){
    if(s.mode!=='press')return
    const b=this.book
    const {amount,energy,multiplier}=priceSlip(s.stamps.size,s.perfect)
    if(s.stamps.has('Bank')&&s.manual)b.manualBanks++
    if(!s.manual)b.auto++
    b.gross+=amount
    b.energy+=energy
    b.deliveries++
    b.best=Math.max(b.best,s.stamps.size)
    const items=[...s.stamps]
    if(s.perfect)items.push('Perfect')
    b.last=(items.join(' + ')||'Direct')+'  ·  ×'+multiplier+'  ·  '+amount+' CR  ·  '+energy+' energy'
    this.mode(s,'refill')
    this.report('paid','+'+amount+' CR',s)
    this.clearSlip(s)
    this.misses=0
  }
  bounce(s:Soul,v:Point,left:boolean){
    const powered=left&&this.has('A1A')&&s.p.z>=-1.08&&s.p.z<=1.53
    s.p.x=(left?-1:1)*(powered?plate:wall)
    s.body.setTranslation(s.p,true)
    if(s.guided||powered){
      const t=powered ? (this.book.highArc ? .79 : .48) : .52
      v=point(-s.p.x/t,(1.17-s.p.y)/t+gravity*t/2+(s.lane ? .98 : 0),(pressZ-s.p.z)/t)
    }else v.x*=-.86
    s.body.setLinvel(v,true)
    s.guided=false
    s.stamps.add('Bank')
    if(powered)s.stamps.add('Spring')
    if(s.manual&&this.has('C1A')&&s.bounces===0){s.stamps.add('Clean');s.stamps.add('Seal')}
    s.hit=1
    this.report('bank',powered?'Spring bank':'Bank shot',s)
  }
  advance(s:Soul){
    const v=s.body.linvel()
    s.p=s.body.translation()
    if(!Number.isFinite(s.p.x+s.p.y+s.p.z)||s.age>4.5||s.p.z>5.85||s.p.y<-.3){
      this.recall(s);return
    }
    s.air+=step
    if(s.p.y<radius+.035){
      s.air=0
      if(!s.bounces){s.hit=.65;s.bounces++}
      if(s.age>1.3&&Math.abs(v.y)<.8){this.recall(s);return}
    }
    if(s.air>.83)s.stamps.add('Air time')
    if(s.p.z<=pressZ&&s.prev.z>pressZ){
      const f=(pressZ-s.prev.z)/(s.p.z-s.prev.z)
      const x=s.prev.x+(s.p.x-s.prev.x)*f,y=s.prev.y+(s.p.y-s.prev.y)*f
      if(Math.abs(x)<1.34&&y>.31&&y<2.24){
        s.p=point(x,y,pressZ)
        if(this.charging===s){this.charging=null;this.charge=0}
        this.mode(s,'press')
        this.report('press','',s)
      }else this.recall(s)
      return
    }
    const bound=this.has('A1A')&&s.p.z>=-1.08&&s.p.z<=1.53?plate:wall
    if(s.p.x<=-bound&&v.x<0)this.bounce(s,v,true)
    else if(s.p.x>=wall&&v.x>0)this.bounce(s,v,false)
  }
  tick(){
    this.time+=step
    this.book.activeSeconds+=step
    this.move()
    this.plateTime=Math.min(1,this.plateTime+(this.has('A1A')?step*1.5:0))
    this.swing=Math.max(0,this.swing-step*3.4)
    if(this.charging)this.charge+=step
    if(this.book.feeding){
      this.nextFeed=Math.max(0,this.nextFeed-step)
      const s=this.souls[0]
      if(!this.nextFeed&&s.mode==='ready'&&this.charging!==s){
        this.launch(s,true,true)
        this.nextFeed=6
      }
    }
    this.world.step(this.events)
    this.events.drainCollisionEvents((a,b,start)=>{
      if(!start)return
      const pair=this.souls.filter(s=>s.body.isEnabled()&&[a,b].includes(s.body.collider(0).handle))
      if(pair.length!==2)return
      const flying=pair.find(s=>s.mode==='flying')
      if(!flying)return
      for(const s of pair){
        if(s.mode==='ready'){
          s.manual=flying.manual
          this.fly(s,point((s.p.x-flying.p.x)*7,2,-5))
        }
        s.stamps.add('Collision')
        s.hit=1
      }
      this.report('bump','Double booking',flying)
    })
    this.jaw=0
    for(const s of this.souls){
      s.age+=step
      s.prev=s.p
      s.hit=Math.max(0,s.hit-step*5.2)
      const home=spawn(s.lane)
      switch(s.mode){
        case 'ready':
          s.p=point(home.x,home.y+Math.sin(this.time*2.7+s.lane)*.045,home.z)
          break
        case 'flying': this.advance(s);break
        case 'held':{
          const p=this.player
          s.p=point(clamp(p.x-1.05*Math.sin(p.yaw)-.45*Math.cos(p.yaw),-2.9,3.5),
            clamp(p.y-.34+Math.sin(p.pitch)*.8,.46,3.35),
            clamp(p.z-1.05*Math.cos(p.yaw)+.45*Math.sin(p.yaw),-1.25,5.4))
          break
        }
        case 'returning':
        case 'arriving':{
          const t=Math.min(1,s.age/(s.mode==='arriving' ? .52 : .7)),u=t*t*(3-2*t)
          s.p=point(s.from.x+(home.x-s.from.x)*u,s.from.y+(home.y-s.from.y)*u+Math.sin(t*Math.PI)*.34,s.from.z+(home.z-s.from.z)*u)
          if(t===1){this.mode(s,'ready');this.report('arrival','',s)}
          break
        }
        case 'press':{
          const t=Math.min(1,s.age/.4)
          this.jaw=Math.max(this.jaw,Math.sin(t*Math.PI))
          s.p=point(s.from.x*(1-t),s.from.y*(1-t)+.44*t,pressZ-t*.66)
          if(t>=1)this.settle(s)
          break
        }
        case 'refill':
          if(s.age>.78)this.arrive(s)
          break
      }
    }
  }
}

export async function makeShift(book:RecordBook,report:Feedback){
  await R.init()
  return new Shift(book,report)
}

