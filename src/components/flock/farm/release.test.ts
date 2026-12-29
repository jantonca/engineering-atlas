import {test} from 'node:test'
import assert from 'node:assert/strict'
import {farms,firstFarm,valley} from './valley.ts'
import {releaseView} from './releaseView.ts'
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

test('the rising shot keeps the first flock and stays inside the valley',()=>{
  for(const small of [false,true]){
    for(let n=0;n<=100;n++){
      const m=release(1,n/100)
      const v=releaseView(m,small)
      assert.equal(m.trials[firstFarm].travel,1)
      assert.ok(v.left>=-valley.w/2&&v.left+v.width<=valley.w/2)
      assert.ok(v.top>=-valley.h/2&&v.top+v.height<=valley.h/2)
    }
  }
  const finished=release(3,.93)
  assert.equal(finished.trials.filter(t=>t.shine>0&&!t.ask).length,3)
})
