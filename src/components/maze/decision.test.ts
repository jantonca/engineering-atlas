import test from 'node:test'
import assert from 'node:assert/strict'
import {examples,decision,tiny,teenagers,atLeastOne,release} from './decision.ts'
test('payback uses both ends of the range',()=>{
  assert.deepEqual(examples.map(decision),['Ship','Keep the old map','Open'])
  assert.deepEqual([...examples,tiny].map(r=>[r.low,r.high]),[[3.6,10.4],[-.8,1.4],[.5,7.5],[.3,.7]])
  assert.equal(decision(tiny),'Keep the old map')
  assert.equal(Math.round(teenagers.value),21)
  assert.equal(Math.round(100*atLeastOne),64)
  assert.deepEqual([0,.5,.7,.9].map(release),[0,1,4,8])
})
