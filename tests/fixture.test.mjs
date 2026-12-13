import test from 'node:test'
import assert from 'node:assert/strict'
import {makeRig,crossed,deck} from '../src/rig.ts'
import {readCounter} from '../src/store.ts'

test('sweep catches an entire skipped plane once and only going down',()=>{
  assert.equal(crossed(10,-10,.803),true)
  assert.equal(crossed(-10,10,.803),false)
  assert.equal(crossed(1,.803,.803),true)
  assert.equal(crossed(.803,0,.803),false)
})
test('actual WASM contacts pass across idle phases with one result per cycle',async()=>{
  let contacts=0,passed=0
  const rig=await makeRig(()=>contacts++,success=>{assert.ok(success);passed++})
  for(let n=1;n<=60;n++){
    for(let i=0;i<n;i++)rig.tick()
    rig.drop()
    for(let i=0;i<96;i++){
      rig.drop()
      rig.tick()
      const [,y]=rig.pose(.5,false)
      assert.ok(y>=deck && y<1.2)
    }
    assert.equal(rig.busy,false)
    assert.equal(contacts,n)
    assert.equal(passed,n)
  }
})
test('counter refuses to replace newer and malformed records',()=>{
  assert.equal(readCounter(undefined).drops,0)
  assert.equal(readCounter({schema:1,drops:5}).drops,5)
  for(const record of [null,{schema:2,drops:0},...[NaN,Infinity,-1,.3,2**53,'4'].map(drops=>({schema:1,drops}))]){
    assert.throws(()=>readCounter(record))
  }
})
