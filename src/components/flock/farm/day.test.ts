import {test} from 'node:test'
import assert from 'node:assert/strict'
import {planDay,gap,fresh,initial,modes,type Settings} from './day.ts'
import {count,ids} from './rules.ts'
import {drove,recall} from './drives.ts'
import {crossings,far} from './map.ts'
import {activeGate,moving} from './gameView.ts'

const lorry=drove('lorry')
const day=planDay(lorry)
const example:Settings={gates:['May open','Ask first','Never','Never'],own:true,looks:8}
test('same model, different day',()=>{
  const open=day(initial())
  assert.deepEqual(open.events.map(e=>e.gate),[1,4,0,2,0,0])
  assert.equal(open.events[2].read,true)
  assert.equal(open.events[5].missing,3)
  const safe=day(example,{yes:[true,false],stops:{}})
  assert.deepEqual(safe.questions.map(q=>q.id),[2,2])
  assert.deepEqual(safe.events.map(e=>e.gate),[1,2,0,0,0,0])
  assert.equal(safe.events[2].read,false)
  assert.equal(safe.events[5].missing,0)
  assert.equal(day({...example,looks:3},{yes:[false,false],stops:{}}).events[4].line.includes('Wool'),false)
})
test('all rules and all reachable answers terminate and conserve every sheep',()=>{
  let combinations=0
  for(let n=0;n<81;n++)for(const own of [true,false])for(const looks of [0,3,8] as const){
    const s:Settings={gates:ids.map(id=>modes[Math.floor(n/3**(id-1))%3]),own,looks}
    function visit(yes:boolean[]){
      const answers={yes,stops:{}}
      const d=day(s,answers)
      assert.equal(d.questions.length,yes.length+Number(!!d.pending))
      assert.ok(yes.length<=5)
      if(d.pending){
        assert.equal(s.gates[d.pending.id-1],'Ask first')
        visit([...yes,true]);visit([...yes,false]);return
      }
      assert.deepEqual(day(s,answers),d)
      assert.equal(d.events.length,6)
      for(const e of d.events){
        const gate=activeGate(e)
        if(gate&&!e.manual){
          const rule=s.gates[gate-1]
          assert.notEqual(rule,'Never')
          if(rule==='Ask first')assert.ok(d.questions.some((q,j)=>q.i===e.i&&q.id===gate&&yes[j]))
        }
        if(e.manual&&moving(e))assert.ok(gate)
        if(e.i===1&&e.before.includes(1))assert.ok(d.pickup?.manual)
        assert.equal(e.after.length,count)
        if(e.i)assert.deepEqual(e.before,d.events[e.i-1].after)
      }
    }
    visit([])
    combinations++
  }
  assert.equal(combinations,486)
})
test('a stop changes the next message and a replay clears it',()=>{
  const s=initial(),answers=fresh()
  answers.stops[0]=gap(false,.35)
  answers.stops[1]=gap(false,.32)
  const d=day(s,answers)
  assert.equal(d.events[1].before.filter(g=>g===1).length,24)
  assert.equal(d.events[2].before.filter(g=>g===4).length,24)
  assert.equal(day(s).events[1].before.filter(g=>g===1).length,60)
})

test('the next safe gap depends on direction, including a return via Home Field',()=>{
  const s=initial()
  const stop=(i:number,t:number)=>day(s,{yes:[],stops:{[i]:gap(true,t)}}).events[i]
  assert.equal(stop(1,.42).after.filter(g=>g===1).length,24)
  assert.equal(stop(1,.42).after.filter(g=>g===4).length,0)
  assert.equal(stop(5,.48).after.filter(g=>g===0).length,33)
  assert.equal(stop(5,.8).after.filter(g=>g===0).length,57)
  const ask={...example,gates:ids.map(()=>modes[1])}
  assert.equal(day(ask,{yes:Array(5).fill(true),stops:{}}).questions.length,3)
  assert.equal(day(ask,{yes:Array(5).fill(false),stops:{}}).questions.length,5)
  assert.ok(day({...example,gates:ids.map(()=>modes[2])}).events[0].manual)
})

test('the last picture and advice follow actual events, including stops',()=>{
  const start=day(initial())
  assert.equal(start.marks.pitch,true)
  assert.equal(start.marks.lorry,true)
  assert.equal(start.marks.awake,true)
  assert.equal(start.marks.missing,3)
  assert.match(start.summary,/match.*lorry.*gate 4/i)
  const halted=day(initial(),{yes:[],stops:{1:gap(false,0)}})
  assert.equal(halted.marks.pitch,false)
  assert.doesNotMatch(halted.summary,/match/)
  const tidy=day(example,{yes:[true,false],stops:{}})
  assert.ok(Object.values(tidy.marks).every(value=>!value))
  const clover=day({...example,gates:['May open','Ask first','May open','Never']},{yes:[false],stops:{}})
  assert.ok(clover.marks.clover)
  assert.match(clover.summary,/clover.*gate 3/i)
})

test('the farmer collects the flock before the first 09:30 question, including with Never',()=>{
  for(const rule of modes){
    const settings:Settings={...example,gates:[rule,'Never','Never','Ask first']}
    const yes=rule==='Ask first'?[true]:[]
    const pending=day(settings,{yes,stops:{}})
    assert.equal(pending.pending?.id,4)
    assert.equal(pending.questions.length,yes.length+1)
    assert.ok(pending.pickup?.manual)
    assert.equal(activeGate(pending.pickup),1)
    assert.ok(pending.pickup.after.every(a=>a===0))
    const refused=day(settings,{yes:[...yes,false],stops:{}})
    assert.equal(refused.events[1].gate,0)
    assert.deepEqual(refused.events[1].after,pending.pickup.after)
    assert.match(refused.events[1].line,/First the farmer/)
    const stopped=day(settings,{yes,stops:{1:gap(true,.36)}})
    assert.equal(stopped.questions.length,yes.length)
    assert.equal(stopped.events[1].gate,0)
    assert.equal(stopped.events[1].after.filter(a=>a===1).length,24)
  }
})

test('only sheep at home escape, and all of them return before the search',()=>{
  const ask:Settings={...example,gates:ids.map(()=>'Ask first')}
  const {events,pickup}=day(ask,{yes:[false,false,false,false,true],stops:{}})
  assert.equal(pickup,undefined)
  const {escape,line}=events[3]
  assert.ok(escape)
  assert.equal(escape.ids.length,33)
  assert.equal(lorry.filter(a=>a.y.at(-1)!<far.y).length,3)
  assert.match(line,/33 sheep ran onto the road.*farmer brought them back/)
  assert.ok(events[4].before.every(a=>!a))
  assert.match(events[5].line,/All 60 were already at home/)
  const paths=recall(lorry)
  for(const id of escape.ids){
    const a=paths.find(a=>a.id===id)!
    assert.equal(a.x[0],lorry[id].x.at(-1))
    assert.equal(a.y[0],lorry[id].y.at(-1))
    assert.ok(a.y.at(-1)!>crossings[1].y+crossings[1].gap)
  }
  const away=day(initial()).events[3]
  assert.equal(away.escape,undefined)
  assert.doesNotMatch(away.line,/road|ran/)
  const split=day({...initial(),looks:8},{yes:[],stops:{1:gap(false,.32)}}).events
  assert.deepEqual(split[3].escape?.ids,escape.ids.filter(id=>id>=24))
  assert.match(split[3].line,/20 sheep ran onto the road/)
  assert.equal(split[4].before.filter(a=>!a).length,36)
  assert.match(split[5].line,/brought 24 home/)
})
