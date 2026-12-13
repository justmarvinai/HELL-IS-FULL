import R from '@dimforge/rapier3d-compat'

export const step=1/60
export const deck=.44
const radius=.32
const idle=(t:number)=>1.085+.059*Math.sin(2.35*t)

export function crossed(before:number,after:number,plane:number){
  return before>plane && after<=plane
}

// This isolated test fixture has one moving body and one fixed plate.
export async function makeRig(onContact:()=>void,onFinish:(passed:boolean)=>void){
  await R.init()
  const world=new R.World({x:0,y:-10,z:0})
  world.timestep=step
  const queue=new R.EventQueue(true)
  world.createCollider(R.ColliderDesc.cuboid(1.48,deck/2,1.48).setTranslation(0,deck/2,0))
  const body=world.createRigidBody(R.RigidBodyDesc.dynamic().setCcdEnabled(true))
  world.createCollider(R.ColliderDesc.ball(radius).setRestitution(.63)
    .setRestitutionCombineRule(R.CoefficientCombineRule.Max).setActiveEvents(R.ActiveEvents.COLLISION_EVENTS),body)
  let y=idle(0),last=y,time=0,age=0,hit=0,speed=0,returnFrom=0
  let running=false,sensor=false,contact=false
  return {
    get busy(){return running},
    get result(){return {sensor,contact}},
    drop(){
      if(running)return
      running=true
      age=0
      contact=sensor=false
      body.setTranslation({x:0,y:y+radius,z:0},true)
      body.setLinvel({x:0,y:-3.4,z:0},true)
    },
    tick(){
      time+=step
      last=y
      hit=Math.max(0,hit-step*6)
      if(!running){y=idle(time);return}
      age++
      if(age<=60){
        world.step(queue)
        const bottom=body.translation().y-radius
        sensor ||= crossed(last,bottom,.803)
        y=Math.max(deck,bottom)
        speed=Math.abs(body.linvel().y)
        queue.drainCollisionEvents((_a,_b,started)=>{
          if(!started)return
          if(!contact){onContact();hit=1}
          contact=true
        })
        returnFrom=y
      }else{
        const t=(age-60)/36
        speed=0
        y=returnFrom+(idle(time)-returnFrom)*t*t*(3-2*t)
        if(age===96){
          running=false
          onFinish(sensor && contact)
        }
      }
    },
    pose(alpha:number,reduced:boolean):[number,number,number,number]{
      return [reduced?0:time, reduced&&!running?idle(0):last+(y-last)*alpha,speed,reduced?0:hit]
    }
  }
}
