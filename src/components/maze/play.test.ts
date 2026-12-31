import test from 'node:test'
import assert from 'node:assert/strict'
import {camera} from './insert.ts'
import {open,width,projection} from './maze.ts'
import {groups,walls,frame,contact,collapse,cue,replay,advance} from './play.ts'
import {pose} from './walkers.ts'
import tiles from './plates/tiles.json' with {type:'json'}

test('each group carries one phone and one flag, half get the new map',()=>{
  assert.equal(groups.filter(g=>g.map==='new').length,groups.length/2)
  for(const {members} of groups){
    assert.equal(members.filter(p=>p.flag).length,1)
    assert.equal(members.filter(p=>p.phone).length,1)
  }
})
test('no visitor appears under both flags',()=>{
  const cast=groups.flatMap(g=>g.members.map(p=>p.kind))
  assert.equal(new Set(cast).size,cast.length)
})
test('only the first family can be in standing corn',()=>{
  // Include a complete circuit after the title, through both gates.
  for(const tall of [false,true])for(let i=0;i<=60*68;i++){
    const {actors,cut}=frame(i/60,0,tall)
    for(const p of actors){
      assert.ok(Object.hasOwn(tiles,pose(p)),pose(p))
      for(const [x,y] of [[0,0],[14,0],[-14,0],[0,14],[0,-14]]){
        const d=p.d+x,u=p.u+y
        if(open(d,u))continue
        assert.equal(p.map,'new')
        assert.ok(Math.abs(u)<=width(d,u))
        if(p.id)assert.equal(collapse(contact(cut,d,20)).land,1)
      }
    }
  }
})
test('the cut is invisible until contact and fallen walls stay down',()=>{
  assert.equal(walls.length,5)
  for(const [,end] of walls){
    let previous=0
    for(let i=0;i<=60*18;i++){
      const t=i/60,{cut}=frame(t)
      if(t<cue.go)assert.equal(cut,0)
      const {land}=collapse(contact(cut,end,20))
      assert.ok(land>=previous)
      previous=land
    }
    assert.equal(previous,1)
  }
})
test('the same frame is drawn going forwards and backwards',()=>{
  const frames=Array.from({length:901},(_,i)=>frame(i/60))
  for(let i=900;i>=0;i--)assert.deepEqual(frame(i/60),frames[i])
})
test('turn changes only the woman',()=>{
  const {woman,...before}=frame(cue.end)
  for(const t of [.7,1.5,3]){
    const {woman:pose,...rest}=frame(cue.end,t)
    assert.notDeepEqual(woman,pose)
    assert.deepEqual(before,rest)
  }
})
test('a replay clears the turn, pause and broken walls',()=>{
  const start=replay(),state=advance(start,cue.end)
  Object.assign(state,{turned:true,paused:true})
  assert.equal(advance(state,cue.turn).turn,cue.turn)
  assert.deepEqual(replay(),{time:0,turn:0,paused:false,turned:false})
  assert.deepEqual(frame(replay().time),frame(0))
})

test('the first wall continues past both sides of the cut, beside a real cross path',()=>{
  for(let u=-155;u<=155;u++){
    assert.ok(open(137,u))
    assert.ok(!open(222,u))
  }
  const pairAt=(t:number)=>frame(t).actors.find(p=>p.map==='old'&&p.kind==='guide')!
  assert.ok(pairAt(1).u<0)
  assert.ok(pairAt(3).u>0)
})

test('one continuous camera keeps every edge inside the field',()=>{
  for(const tall of [false,true]){
    const view=projection(tall)
    for(const span of tall?[718,878,view.w]:[1610,1882,view.w]){
      const at=(time:number,turn=0)=>camera(view,span,{...replay(),time,turn})
      let prev=at(0)
      for(let i=1;i<=60*(cue.end+cue.turn);i++){
        const cur=at(i/60,Math.max(0,i/60-cue.end))
        assert.ok(cur.left>=0&&cur.top>=0)
        assert.ok(cur.left+cur.width<=view.w+.001)
        assert.ok(cur.top+cur.height<=view.h+.001)
        assert.ok(Math.abs(cur.zoom/prev.zoom-1)<.05)
        assert.ok(Math.abs(cur.top-prev.top)<.06*prev.height)
        assert.ok(Math.abs(cur.left-prev.left)<.06*prev.width)
        prev=cur
      }
      const wide=at(cue.end)
      const hole=view.project(walls.at(-1)![1],0)
      assert.equal(wide.zoom,1)
      assert.ok(hole.x>prev.left&&hole.y>prev.top)
      assert.ok(hole.x<prev.keeperX&&prev.keeperX<prev.left+prev.width)
      if(!tall)assert.equal(prev.zoom,1.8)
    }
  }
})

test('the exit clears for the turn, stays clear, then the queue resumes',()=>{
  // Try pressing at different points in a complete circuit of the queue.
  for(let i=140;i<710;i++){
    const start={...replay(),time:i/10,turned:true}
    const turned=advance(start,cue.turn)
    const held=advance(turned,5)
    assert.equal(held.clock,turned.clock)
    assert.ok(held.time>turned.time)
    for(const tall of [false,true]){
      const {actors}=frame(held.time,held.turn,tall,held.clock,true)
      for(const p of actors.filter(p=>p.map==='new')){
        assert.ok(p.d<1190||p.d>1490)
        assert.ok(Object.hasOwn(tiles,pose(p)))
      }
    }
    const back=advance({...held,turned:false},1)
    assert.equal(back.clock,held.clock!+1)
    assert.equal(back.turn,0)
  }
})
