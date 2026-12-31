import test from 'node:test'
import assert from 'node:assert/strict'
import {leftEnd,checkIns,lateVisitors,oldRate,targetRate,groups,register,returnVisit,shortcut,choice,draw,rows,checkout,waiting,assigned,reported,absent,
  probability,outcome,returned,places,clickCount,beats,printAt,type Lesson} from './season.ts'

test('the old map baseline and the smallest worthwhile gain are in percentage points',()=>{
  assert.equal(oldRate,60)
  assert.equal(targetRate,62)
})
test('the gate records exactly one flag per group and keeps it for the return visit',()=>{
  assert.equal(new Set(register.map(r=>r.id)).size,groups.length)
  assert.deepEqual(register.map(r=>r.name),groups)
  for(const {flag,name} of register){
    assert.ok(['old','new'].includes(flag))
    assert.equal(flag,draw[name])
  }
  assert.equal(choice.Family,'old')
  assert.equal(returnVisit.flag,'new')
  assert.equal(returnVisit,register.find(row=>row.id===returnVisit.id))
  assert.equal(shortcut.name,'Grandparents')
  assert.equal(shortcut.flag,'old')
})
test('the child returns twice and has one entry on the same rail',()=>{
  assert.deepEqual([.08,.2,.5,.71,1].map(clickCount),[0,1,1,2,2])
  assert.equal(checkout.filter(r=>r===rows[0][0]).length,1)
  assert.equal(new Set(rows.flat().map(r=>r.id)).size,50)
})
test('visitors fill the visible end of the rail once, before we see the gaps',()=>{
  const seen=leftEnd.map(row=>row.slice())
  for(const {row,index} of checkIns){
    assert.equal(seen[row][index],false)
    seen[row][index]=true
  }
  for(const [i,slots] of seen.entries()){
    assert.ok(slots.every(Boolean))
    assert.deepEqual(slots,rows[i].slice(0,slots.length).map(place=>place.back))
  }
})
test('the rail and the full report have the same loss on the same side',()=>{
  assert.deepEqual(rows.map(row=>row.length),[25,25])
  assert.deepEqual(rows.map(row=>row.filter(r=>r.back).length),[25,22])
  assert.equal(waiting.length,3)
  assert.ok(waiting.every(r=>r.flag==='new'&&!r.back))
  assert.deepEqual([assigned,reported,absent],[1500,1320,180])
  assert.equal(returned/places,reported/assigned)
})
test('the two-sided chance of this imbalance under a fresh fair draw is below one in a thousand',()=>{
  assert.ok(probability()<.001)
  assert.ok(Math.abs(probability()-.000746790221)<1e-11)
})
test('the horn stops the first map and next October starts with intact corn',()=>{
  assert.equal(outcome('success',3,.1).broken,false)
  assert.equal(outcome('success',3,.45).stopped,true)
  assert.equal(outcome('success',3,1).broken,true)
  assert.equal(outcome('success',4,0).broken,false)
  assert.equal(outcome('assignment',2,1).splitPhones,false)
  assert.equal(outcome('assignment',4,.6).maps[shortcut.name],'old')
})
test('the three groups keep their flags until a new draw, even when read backwards',()=>{
  assert.deepEqual(outcome('counting',3,.8).lateFlags,['new','new','new'])
  assert.deepEqual(outcome('counting',4,.8).lateFlags,['old','new','old'])
  assert.deepEqual(outcome('counting',4,0).lateFlags,outcome('counting',3,.8).lateFlags)
  for(const kind of Object.keys(beats) as Lesson[]){
    const read=(i:number)=>outcome(kind,Math.floor(i/10),i%10/10)
    const order=Array.from({length:50},(_,i)=>i)
    assert.deepEqual(order.map(read),order.toReversed().map(read).reverse())
  }
})
test('each beat has a still before the final tenth',()=>{
  for(const kind of Object.keys(beats) as Lesson[]){
    assert.equal(printAt[kind].length,beats[kind].length)
    assert.ok(printAt[kind].every(t=>t>0&&t<=.9))
  }
})

test('the three pairs waiting for the map never appeared at the draw or the rail',()=>{
  const seen=new Set(['dad','mum','runner','mate','teen','kid','elder','friend','jog','teacher',
    'aunt','uncle','student','boy',...checkIns.flatMap(({role,other})=>[role,other])])
  assert.equal(lateVisitors.length,waiting.length)
  for(const {leader,other} of lateVisitors){
    for(const person of [leader,other]){
      assert.ok(!seen.has(person),person)
      seen.add(person)
    }
  }
})
