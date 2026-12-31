import test from 'node:test'
import assert from 'node:assert/strict'
import {season,sound,first} from './game.ts'
import {noon,final} from './waiting.ts'
import {assigned,reported,absent} from './season.ts'

test('all 24 seasons have a reproducible report, and only one supports a range',()=>{
  const gains=[26.7,26.7,19.8,19.7,4.3,4.3,1.5,1.5,16.3,15.9,5,4]
  let fair=0,played=0
  for(const gate of [0,1,2] as const)
    for(const tower of [0,1] as const)
      for(const exit of [0,1] as const)
        for(const board of [0,1] as const){
          const plan={gate,tower,exit,board}
          const a=season(plan)
          assert.deepEqual(a,season(plan))
          assert.equal(a.steps.at(-1),'end')
          assert.equal(a.steps.includes('count'),!!board)
          assert.equal(a.gain,board?gains[gate*4+tower*2+exit]:noon.value)
          assert.equal(a.fresh.lost,board&&!exit?absent:0)
          assert.equal(a.old.total,board?assigned+1-exit:noon.n)
          assert.equal(a.fresh.total,board?exit?assigned:reported:noon.n)
          assert.equal(a.issue,gate!==2?'gate':!tower?'wall':!board?'noon':!exit?'count':null)
          if(!board)assert.deepEqual([a.old.out,a.fresh.out],[noon.old,noon.fresh])
          if(a.estimate){fair++;assert.deepEqual(plan,sound);assert.deepEqual(a.estimate,final)}
          played++
        }
  assert.deepEqual([played,fair],[24,1])
})
test('the opening and the repaired season use different groups and stopping rules',()=>{
  const start=season(first),end=season(sound)
  assert.ok(start.fresh.fast>start.old.fast)
  assert.equal(end.old.fast,end.fresh.fast)
  assert.deepEqual([end.old.out,end.fresh.out],[900,960])
  assert.equal(end.uncertainty,'Range +0.5 to +7.5')
})
