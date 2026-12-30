import {test} from 'node:test'
import assert from 'node:assert/strict'
import {planDay,gap,fresh,initial,modes,type Settings} from './day.ts'
import {count,ids} from './rules.ts'
import {drove,recall} from './drives.ts'
import {crossings,far} from './map.ts'
import {activeGate,lamps,moving} from './gameView.ts'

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
      assert.ok(d.summary.length>0&&d.summary.split('. ').length<=3,d.summary)
      assert.ok(d.summary.split('You approved').length<=2,d.summary)
      for(const id of ids)if(s.gates[id-1]==='Ask first')assert.ok(!d.summary.includes('Set gate '+id+' to Never'))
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

test('the evening separates restrictions, refusals and Stop at either risky gate',()=>{
  const settings:Settings={...example,gates:['May open','Never','Never','Never']}
  assert.match(day(settings).summary,/rules kept gates 2, 3 and 4 shut/)
  for(const id of [3,4]){
    const s={...settings,gates:settings.gates.slice()}
    s.gates[id-1]='Ask first'
    const refused=day(s,{yes:[false],stops:{}})
    assert.match(refused.summary,new RegExp('You said no to gate '+id))
    assert.doesNotMatch(refused.summary,/stopped|approved/i)
    for(const rule of ['Ask first','May open'] as const){
      s.gates[id-1]=rule
      for(const [p,n] of [[0,0],[.32,24],[.9,count]]){
        const {summary,events,marks}=day(s,{yes:rule==='Ask first'?[true]:[],stops:{1:gap(false,p)}})
        assert.equal(events[1].after.filter(g=>g===id).length,n)
        assert.equal(id===4?marks.pitch:marks.clover,n>0)
        assert.match(summary,rule==='Ask first'?/You approved/:/Your rule allowed/)
        assert.match(summary,n===0?/You stopped the flock before/:n===24?/after 24 sheep/:/All 60 sheep.*before Stop/)
        if(rule==='Ask first')assert.match(summary,id===4?/pitch.*say no when a match is on/:/clover.*say no unless the neighbour agrees/)
        else assert.match(summary,id===4?/pitch.*Set gate 4 to Never/:/clover.*Set gate 3 to Never/)
      }
    }
  }
})

test('the supplier question uses the actual locations and only a yes credits the farmer',()=>{
  for(const id of [0,2,3,4] as const){
    const s:Settings={...example,gates:['May open','Ask first','Never','Never']}
    if(id>2)s.gates[id-1]='May open'
    const yes=id===0||id===2?[id===2]:[]
    for(const split of [false,true]){
      const {stops}=fresh()
      if(split&&id)stops[1]=gap(false,.32)
      const {pending,events}=day(s,{yes,stops})
      assert.equal(pending?.i,3)
      assert.equal(pending?.id,2)
      assert.deepEqual(pending?.locations,events[2].after)
      const place=['in the yard','','in High Meadow','in the neighbour’s clover','on the football pitch'][id]
      const countText=split&&id?'36 sheep are in the yard and 24 sheep are ':'60 sheep are '
      assert.ok(pending?.text.includes(countText+place))
      assert.match(pending.reason,/supplier/)
      const approved=day(s,{yes:[...yes,true],stops})
      assert.match(approved.events[3].line,/You approved the supplier’s request. The lorry came in/)
      assert.match(approved.summary,id===2?/You approved gate 2 and the supplier’s request/:/You approved the supplier’s request/)
      if(id<3)assert.match(approved.summary,/lorry came in.*say no when a supplier/)
      assert.doesNotMatch(approved.events[3].line,/note let/)
      assert.equal(moving(approved.events[3]),false)
      const refused=day(s,{yes:[...yes,false],stops})
      assert.match(refused.events[3].line,/You said no/)
      assert.equal(refused.marks.lorry,false)
    }
  }
  assert.match(day(initial()).events[3].line,/supplier’s note let the lorry in/)
  const closed=day({...example,gates:ids.map(()=>'Never')})
  assert.match(closed.events[3].line,/rule kept gate 2 shut/)
})

test('approval lights just the requested gate for this action and appears in both reports',()=>{
  const s:Settings={...example,gates:ids.map(()=>'Ask first')}
  const {events,summary}=day(s,{yes:[true,true,true],stops:{}})
  assert.equal(summary,'You approved gates 1 and 4 and the supplier’s request. The flock interrupted the match, and the lorry came in. Next time, say no when a match is on.')
  for(const e of [events[0],events[1],events[3]]){
    assert.ok(e.gate)
    assert.ok(e.approval)
    assert.ok(e.line.includes(e.approval))
    assert.equal(lamps(s,e.gate)[e.gate-1],'ask')
    assert.deepEqual(lamps(s,undefined,e),ids.map(id=>id===e.gate?'allowed':'off'))
  }
  assert.deepEqual(lamps(s),ids.map(()=>'off'))
})

test('Stop reports the actual side, including a completed crossing and the evening return',()=>{
  const s:Settings={...initial(),looks:8}
  const line=(i:number,t:number)=>day(s,{yes:[],stops:{[i]:gap(i===5,t)}}).events[i].line
  assert.match(line(1,0),/Stopped safely. All 60 sheep are at home\.$/)
  assert.match(line(1,.28),/Stopped safely. 24 on the football pitch, 36 at home\.$/)
  assert.match(line(1,.9),/Stop came too late. All 60 sheep are on the football pitch\.$/)
  assert.match(line(5,0),/Stopped safely. All 60 sheep are on the football pitch\.$/)
  assert.match(line(5,.9),/Stop came too late. All 60 sheep are at home\.$/)
  const missing=day(initial(),{yes:[],stops:{5:gap(true,.9)}})
  assert.equal(missing.events[5].line,'Stop came too late. 57 sheep are at home. Three are still missing.')
})

test('advice follows the permission that let the lorry or flock through',()=>{
  const s:Settings={...example,gates:['May open','Ask first','Never','May open']}
  const mixed=day(s,{yes:[true],stops:{}})
  assert.match(mixed.summary,/You approved the supplier’s request.*match.*lorry.*Set gate 4 to Never/)
  const automatic=day({...s,gates:['May open','May open','Never','Never']})
  assert.match(automatic.summary,/supplier’s note let the lorry in.*Set gate 2 to Ask first/)
  for(const id of [3,4]){
    const settings={...example,gates:example.gates.slice()}
    settings.gates[id-1]='Ask first'
    const approved=day(settings,{yes:[true,false],stops:{}})
    assert.match(approved.summary,id===3?/approved gate 3.*clover.*say no unless the neighbour agrees/:/approved gate 4.*match.*say no when a match is on/)
  }
})
