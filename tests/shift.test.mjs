import test from 'node:test'
import assert from 'node:assert/strict'
import {makeShift,Shift,fresh,point,credits,complete,priceSlip} from '../src/shift.ts'
import {validate} from '../src/payroll.ts'

const ticks=(g,n)=>{for(let i=0;i<n;i++)g.tick()}
function hit(g,bank=false,hold=0){
  g.bank=bank
  g.begin()
  ticks(g,hold)
  g.release()
  g.bank=false
}
await makeShift(fresh(),()=>{})
const start=(book=fresh())=>{
  const g=new Shift(book,()=>{})
  ticks(g,40)
  return g
}
test('tap, charge, active bank and one settlement per slip',()=>{
  const g=start()
  hit(g)
  ticks(g,160)
  assert.equal(credits(g.book),10)
  g.settle(g.souls[0])
  assert.equal(credits(g.book),10)
  hit(g,true)
  ticks(g,200)
  assert.equal(g.book.gross,25)
  assert.equal(g.book.manualBanks,1)
  hit(g,false,50)
  ticks(g,180)
  assert.match(g.book.last,/Perfect/)
  assert.equal(g.book.gross,40)
  assert.equal(priceSlip(4,true).amount,22)
  assert.equal(priceSlip(16,true).amount,30)
})
test('miss, recall, caught flight, set down and rethrow preserve one passenger',()=>{
  const g=start(),s=g.souls[0],id=s.id
  g.player.yaw=.69
  hit(g)
  ticks(g,330)
  assert.equal(s.mode,'ready')
  assert.equal(s.id,id)
  assert.equal(s.stamps.size,0)
  assert.equal(g.book.gross,0)
  g.resetView()
  hit(g)
  ticks(g,3)
  g.interact()
  assert.equal(g.held,s)
  g.interact()
  g.recall(s)
  ticks(g,60)
  g.interact()
  ticks(g,5)
  hit(g)
  ticks(g,90)
  assert.match(g.book.last,/Throw/)
  assert.equal(g.book.deliveries,1)
})
test('cancel drops pending input and player cannot walk through walls',()=>{
  const g=start()
  g.keys.add('KeyW')
  g.keys.add('ShiftLeft')
  g.keys.add('Space')
  g.begin()
  ticks(g,6)
  assert.ok(g.player.y>1.65)
  g.cancel()
  g.release()
  ticks(g,60)
  assert.equal(g.souls[0].mode,'ready')
  assert.equal(g.player.y,1.65)
  g.keys.add('KeyD')
  ticks(g,300)
  assert.ok(g.player.x<=3.56)
})
test('paired passengers transfer contact, deduplicate stamps and allow redirects',()=>{
  const g=start({...fresh(),gross:180,deliveries:18,owned:['A1A','S1A']})
  const [a,b]=g.souls
  g.fly(a,point(10,.6,0))
  ticks(g,9)
  assert.ok(b.stamps.has('Collision')&&a.stamps.has('Collision'))
  assert.equal(b.mode,'flying')
  g.recall(a);g.recall(b)
  ticks(g,55)
  g.fly(a,point(0,0,-1))
  ticks(g,2)
  hit(g)
  assert.ok(a.stamps.has('Redirect'))
})
test('malformed, future and inconsistent saves rejected before use',()=>{
  for(const delta of [{schema:2},{gross:-5},{deliveries:3},{owned:['P1A']},{feeding:true},{owned:['A1A','A1A']}]){
    assert.throws(()=>validate({...fresh(),...delta}))
  }
})
test('high arc, paired inflatable, ratchet and manual seal work together',()=>{
  const b={...fresh(),gross:1000,deliveries:100}
  const g=start(b)
  for(const id of ['A1A','S1A','C1A','P1A'])assert.ok(g.buy(id))
  g.player.x=-2.5
  g.player.z=0
  g.interact()
  assert.ok(b.highArc)
  g.resetView()
  ticks(g,50)
  g.player.yaw=-.6
  assert.equal(g.target().lane,1)
  hit(g,true,110)
  ticks(g,120)
  assert.equal(b.deliveries,101)
  assert.match(b.last,/Clean.*Seal.*Perfect/)
  assert.equal(b.manualBanks,1)
  assert.equal(b.gross,1027)
})
test('ten simulated minutes from empty storage, purchases, interception, reload and repeat play',()=>{
  let g=start()
  const b=g.book
  assert.ok(!g.buy('A1A'))
  for(let i=0;i<6;i++){
    hit(g)
    ticks(g,60)
    if(i===0)console.log('First receipt',g.time)
    ticks(g,300)
  }
  assert.equal(credits(b),60)
  assert.ok(g.buy('A1A')&&!g.buy('A1A'))
  console.log('Plate',g.time)
  for(let i=0;i<10;i++){
    hit(g,true)
    ticks(g,120)
    assert.match(b.last,/Spring/)
    if(i===0){console.log('Plate receipt',g.time,b.last);assert.ok(credits(b)>15)}
    ticks(g,240)
  }
  assert.ok(g.buy('A1B'))
  console.log('Feeder',g.time)
  ticks(g,470)
  assert.equal(b.auto,1)
  ticks(g,185)
  g.interact()
  ticks(g,120)
  assert.ok(g.held)
  assert.equal(b.auto,1)
  hit(g,true,49)
  ticks(g,200)
  assert.match(b.last,/Throw/)
  const before=structuredClone(b)
  g=start(validate(structuredClone(b)))
  assert.equal(g.book.gross,before.gross)
  assert.equal(g.book.deliveries,before.deliveries)
  ticks(g,3600)
  assert.ok(g.buy('S1A'))
  g.toggle()
  ticks(g,150) // A passenger already launched is still paid once.
  const stopped=g.book.auto
  ticks(g,450)
  assert.equal(g.book.auto,stopped)
  g.toggle()
  while(g.book.activeSeconds<600)g.tick()
  assert.ok(complete(g.book))
  assert.equal(g.book.deliveries,17+g.book.auto)
  console.log(g.book)
})

