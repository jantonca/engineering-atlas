import {test} from 'node:test'
import assert from 'node:assert/strict'
import {farms} from './valley.ts'
import {release,old,next,total,unclear,streak} from './release.ts'
test('the total improves while the unclear group regresses',()=>{
  assert.equal(total,200)
  assert.equal(unclear,20)
  assert.equal(streak,59)
  assert.deepEqual(old,{ask:20,other:166,passed:186,percent:93})
  assert.deepEqual(next,{ask:17,other:175,passed:192,percent:96})
  const runs=release(1,.937).trials
  assert.equal(runs.length,farms.length)
  assert.equal(runs.filter(t=>t.pitch).length,1)
  assert.equal(release(2,.735).trials[0].travel,0)
  assert.equal(release(3,.4).trials.filter(t=>t.ask).length,old.ask)
  assert.equal(release(3,.92).trials.filter(t=>t.ask).length,next.ask)
  assert.equal(release(3,.92).trials.filter(t=>t.travel===1).length,3)
  assert.equal(release(4,.21).trials.filter(t=>t.ask).length,20)
  assert.ok(release(4,1).real)
})
