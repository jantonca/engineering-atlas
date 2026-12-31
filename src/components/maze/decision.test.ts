import test from 'node:test'
import assert from 'node:assert/strict'
import {examples,decision,tiny,teenagers,atLeastOne,release} from './decision.ts'
import {open} from './maze.ts'
import {routes,trail} from './rollout.ts'

test('all ten groups stay on the winding paths',()=>{
  for(const phone of [true,false]){
    assert.equal(routes(phone).length,10)
    for(const i of routes(phone).keys())for(let j=0;j<=100;j++){
      const {d,u}=trail(phone,i,j/100)
      assert.ok(open(d,u))
    }
  }
})
test('payback uses both ends of the range',()=>{
  assert.deepEqual(examples.map(decision),['Ship','Keep the old map','Open'])
  assert.deepEqual([...examples,tiny].map(r=>[r.low,r.high]),[[3.6,10.4],[-.8,1.4],[.5,7.5],[.3,.7]])
  assert.equal(decision(tiny),'Keep the old map')
  assert.equal(Math.round(teenagers.value),21)
  assert.equal(Math.round(100*atLeastOne),64)
  assert.deepEqual([0,.5,.7,.9].map(release),[0,1,5,10])
})
