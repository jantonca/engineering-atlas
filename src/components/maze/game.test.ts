import test from 'node:test'
import assert from 'node:assert/strict'
import {season,sound,first} from './game.ts'
import {noon,final} from './waiting.ts'
import {lateSigns} from './lateSigns.ts'
import {assigned,reported,absent,choice,draw,rows,waiting} from './season.ts'

function* plans(){
  for(const gate of [0,1,2] as const)
    for(const tower of [0,1] as const)
      for(const exit of [0,1] as const)
        for(const board of [0,1] as const)yield {gate,tower,exit,board}
}

test('all 24 seasons have a reproducible report, and only one supports a planned final range',()=>{
  const gains=[26.7,26.7,19.8,19.7,4.3,4.3,1.5,1.5,16.3,15.9,5,4]
  let fair=0,played=0
  for(const plan of plans()){
    const {gate,tower,exit,board}=plan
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
  assert.equal(end.uncertainty,'Range +0.5 to +7.5.')
})

test('returning visitors keep their gate flags at the wall, noon, the rail and the end',()=>{
  for(const gate of [0,1,2] as const){
    const expected=gate===0?choice:draw
    const {tickets}=season({...first,gate})
    const {maps,breaker,mother,parade,ledger}=tickets
    assert.equal(breaker,gate===0?'Runners':'Family')
    assert.equal(maps[breaker],'new')
    assert.equal(maps.Grandparents,'old')
    assert.equal(mother,gate===1?'old':undefined)
    assert.deepEqual(Object.fromEntries(parade),{
      runner:expected.Runners,mate:undefined,teen:expected.Teenagers,student:expected['Father and child']
    })
    assert.equal(rows[0][0].flag,maps['Father and child'])
    for(const {name,flag} of ledger){
      assert.equal(flag,expected[name])
      assert.equal(maps[name],flag)
    }
    for(const tower of [0,1] as const){
      const restart=season({...sound,gate,tower})
      assert.deepEqual(restart.tickets,tickets)
      assert.equal(tickets.gate.shot,['choice','together','lottery'][gate])
      assert.equal(tickets.gate.booth,gate===0?'basket':'draw')
      assert.match(restart.messages.count,[/pick from the baskets/,/Each phone draws/,/drum draws/][gate])
      if(gate===0)assert.doesNotMatch(restart.messages.wall+restart.messages.count,/draw|drum/)
    }
  }
  assert.ok(waiting.every(group=>group.flag==='new'&&!group.back))
})

test('stopping on good news alone spoils the noon range, even with a fair draw',()=>{
  const early=season({...sound,board:0})
  assert.equal(early.issue,'noon')
  assert.equal(early.showNoonRange,true)
  assert.equal(early.estimate,null)
  assert.match(early.why,/stopped because the gain looked good/)
  assert.match(early.uncertainty,/fair.*\+2\.4 to \+42\.6.*chose when to stop before it saw the results/)
  assert.doesNotMatch(early.uncertainty,/unfair|No range/)
})

test('the noon display and the first fault agree with the report for all plans',()=>{
  for(const plan of plans()){
    const {gate,tower,exit,board}=plan
    const a=season(plan)
    const fair=gate===2&&tower===1&&exit===1
    const reason=gate===0?/picked/:gate===1?/phones/:!tower?/hole/:!board?/stopped/:!exit?/Clicks/:/open/
    assert.match(a.why,reason)
    assert.equal(a.showNoonRange,fair)
    for(const m of [true,false]){
      const labels=lateSigns('wait',0,.81,m,{showRange:a.showNoonRange}).map(l=>l.text)
      assert.ok(labels.includes('+22.5'))
      assert.equal(labels.includes('+2.4'),fair)
      assert.equal(labels.includes('+42.6'),fair)
    }
    if(fair)continue
    assert.match(a.uncertainty,/^No range.*chance/)
    if(a.issue==='noon'){
      assert.equal(exit,0)
      assert.match(a.uncertainty,/clicks can count/)
      assert.doesNotMatch(a.why,/counted one twice/)
    }else assert.match(a.uncertainty,/unfair/)
  }
})
