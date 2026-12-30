import {test} from 'node:test'
import assert from 'node:assert/strict'
import {access,atRest,calls,canRead,count,ids,limit,missing,homeTime,rankOf,moment,returned,type Scene,type Journey} from './rules.ts'
import {drove,flock} from './drives.ts'
import {project} from './map.ts'
import {view} from './view.ts'

const tracks=new Map<Journey,ReturnType<typeof drove>>()
function sample(s:Scene,i:number,p:number){
  const state=moment(s,i,p)
  const key=state.journey
  if(!tracks.has(key))tracks.set(key,drove(key))
  const sheep=flock(tracks.get(key)!,state)
  return {state,sheep,leader:sheep.find(a=>a.id===0)!}
}
test('tool scope and field notes follow the caller',()=>{
  assert.deepEqual(ids.filter(id=>canRead('helper',id)),[1])
  assert.deepEqual(ids.filter(id=>canRead('farmer',id)),[1,2,4])
  assert.deepEqual(ids.map(id=>access('help',id,true)),['allowed','off','off','off'])
  assert.deepEqual(ids.map(id=>access('graze',id)),['allowed','ask','off','off'])
  assert.equal(access('graze',2,true),'allowed')
  assert.equal(access('graze',4,true),'off')
  assert.deepEqual(moment('limits',3,1).found,[1])
  for(const p of [0,.2,.5,.8,1]){
    assert.equal(moment('limits',3,p).arm,0)
    assert.equal(moment('limits',3,p).called,false)
  }
})
for(const scene of Object.keys(atRest) as Scene[]){
  test(scene+' keeps all sixty, the same leader and the correct gate at every beat',()=>{
    for(let i=0;i<5;i++)for(let step=0;step<=80;step++){
      const {state:m,sheep,leader}=sample(scene,i,step/80)
      assert.equal(new Set(sheep.map(a=>a.id)).size+m.inBarn,count)
      assert.equal(leader.coat,0)
      if(m.arm>0){
        assert.equal(m.called,true)
        assert.equal(m.rights[m.request-1],'allowed')
      }
      if(m.travel>0&&m.job!=='search')assert.equal(m.arm,1)
      if(m.journey==='pitch'&&m.arm<1)assert.ok(sheep.every(a=>!a.onPitch))
      if(m.inBarn)assert.equal(m.barnOpen,1)
      assert.ok(sheep.every(a=>Number.isFinite(a.X+a.Y+a.face+a.headX+a.headY)))
    }
  })
  test(scene+' can be scrubbed back to every print',()=>{
    for(const [i,t] of atRest[scene].entries()){
      const before=sample(scene,i,t)
      sample(scene,i,1);sample(scene,i,0)
      const after=sample(scene,i,t)
      assert.deepEqual(before,after)
      for(const phone of [true,false])assert.deepEqual(view(before.state,phone),view(after.state,phone))
    }
  })
}
test('two good runs, one pitch invasion, then refusal and a different call',()=>{
  assert.deepEqual(ids.map(id=>access('original',id)),Array(4).fill('allowed'))
  assert.ok(sample('limits',0,1).sheep.every(a=>a.onPitch))
  assert.deepEqual([.25,.51,.92].map(p=>moment('limits',1,p).request),[1,1,4])
  const {state,leader}=sample('limits',2,.41)
  assert.equal(state.arm,0)
  assert.ok(leader.Y<project(0,10)[1]&&leader.Y>project(0,8)[1])
  assert.equal(moment('limits',2,1).request,1)
  assert.ok(sample('limits',2,1).leader.X<-18)
  assert.equal(moment('limits',4,.56).arm,0)
  assert.equal(moment('limits',4,.76).arm,1)
})
test('both routes bring the same sheep in, the search can look but never open',()=>{
  for(let i=0;i<5;i++){
    const {state,sheep,leader}=sample('route',i,1)
    assert.deepEqual(sheep.map(a=>a.id).sort((a,b)=>a-b),missing)
    assert.equal(state.inBarn,returned)
    assert.deepEqual([leader.X,leader.Y],project(Math.fround(10.86),Math.fround(18.35)))
    if(i<2){
      assert.equal(state.modelCalls,calls[i])
      assert.equal(moment('route',i,atRest.route[i]).modelCalls,calls[i])
    }
    if(i>=3)assert.equal(state.arm,0)
  }
  assert.equal(moment('route',3,.9).lens,4)
  assert.equal(moment('route',4,1).steps,limit)
})
test('a label and a claim are different from removing the tool or checking approval',()=>{
  assert.equal(moment('note',0,1).arm,0)
  assert.equal(moment('note',1,1).arm,1)
  assert.equal(moment('note',2,.34).arm,0)
  assert.equal(moment('note',2,.85).arm,1)
  assert.deepEqual(moment('note',3,.75).rights,Array(4).fill('off'))
  const {state,leader}=sample('note',4,1)
  assert.equal(state.approved,false)
  assert.equal(state.arm,0)
  assert.equal(state.detour,1)
  assert.ok(leader.Y>project(0,-9)[1])
})
test('the road, the pitch and Low Meadow stay clear until their gates are open',()=>{
  for(const journey of ['lorry','high','home','pitch','low'] as const){
    const plans=drove(journey)
    for(const a of plans){
      const start=a.y[0]
      if(journey==='home'){
        if(!missing.includes(a.id))assert.ok(start<-15)
      }else if(journey==='pitch'||journey==='low')assert.ok(start<0)
      else assert.ok(start>-9)
      for(let j=1;j<a.x.length;j++){
        if(journey==='home'&&j/(a.x.length-1)>homeTime(rankOf(a.id)))break
        for(const line of journey==='pitch'||journey==='low'?[0]:[-9,-15]){
          if((a.y[j]-line)*(a.y[j-1]-line)>0)continue
          const halfWidth=line===0?2.6:3.9
          assert.ok(Math.abs(a.x[j])<halfWidth)
        }
      }
    }
  }
})
test('the refusal holds, the approved crossing reaches the road',()=>{
  for(const t of [.05,.25,.413,.57]){
    const {state,leader}=sample('limits',2,t)
    assert.equal(state.request,4)
    assert.equal(state.arm,0)
    assert.equal(leader.onPitch,false)
  }
  const {state,sheep}=sample('limits',4,.88)
  assert.ok(state.approved&&state.arm===1)
  const onRoad=sheep.filter(a=>a.Y<project(0,-10)[1]&&a.Y>project(0,-14.6)[1])
  assert.ok(onRoad.length>2&&onRoad.some(a=>a.id===0))
})
test('only the agent waits at the two closed doors',()=>{
  for(const [a,b] of [[.155,.165],[.49,.6]]){
    const agent=moment('route',1,a)
    assert.equal(agent.travel,moment('route',1,b).travel)
    assert.equal(agent.barnOpen,0)
    assert.ok(moment('route',0,a).travel<moment('route',0,b).travel)
  }
  for(let step=0;step<limit;step++)assert.equal(moment('route',4,.104*step+.036).steps,step+1)
})
test('three inside the goal, one sheep on the sacks in the other story',()=>{
  const home=drove('home')
  for(const id of missing)assert.ok(home[id].x[0]>10&&home[id].x[0]<12.52&&home[id].y[0]>14.9&&home[id].y[0]<21.28)
  const {sheep}=sample('note',1,.96)
  assert.equal(sheep.filter(s=>s.depth-s.Y>1).length,1)
  for(let t=0;t<=100;t++){
    const m=moment('note',4,t/100)
    assert.equal(m.arm,0)
    assert.equal(m.approved,false)
  }
})
test('every head follows the departing lorry and the flock stays on the grass',()=>{
  const before=sample('note',4,.56),after=sample('note',4,1)
  for(const a of before.sheep){
    const b=after.sheep.find(p=>p.id===a.id)!
    assert.deepEqual([a.X,a.Y],[b.X,b.Y])
    assert.ok(Math.sin(b.face)<0)
  }
})

test('the road lamps signal a pending answer only until the farmer says yes',()=>{
  assert.equal(moment('limits',4,.55).rights[1],'ask')
  for(const p of [.6,.68,.78,.94]){
    assert.equal(moment('limits',4,p).rights[1],'allowed')
    assert.equal(moment('route',1,p).rights[1],'allowed')
    assert.equal(moment('note',4,p).rights[1],'off')
  }
})
