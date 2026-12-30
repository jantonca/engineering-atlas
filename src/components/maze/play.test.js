import test from 'node:test'
import assert from 'node:assert/strict'
import {open,width} from './maze.js'
import {groups,walls,frame,collapse,cue,replay,advance} from './play.js'
import {pose} from './walkers.js'
import tiles from './plates/tiles.json' with {type:'json'}

test('each group carries one phone and one flag, half get the new map',()=>{
  assert.equal(groups.filter(g=>g.map==='new').length,groups.length/2)
  for(const {members} of groups){
    assert.equal(members.filter(p=>p.flag).length,1)
    assert.equal(members.filter(p=>p.phone).length,1)
  }
})
test('only the first family can be in standing corn',()=>{
  // Include a complete circuit after the title, through both gates.
  for(const tall of [false,true])for(let i=0;i<=60*68;i++){
    const {actors,cut}=frame(i/60,0,tall)
    for(const p of actors){
      assert.ok(tiles[pose(p)],pose(p))
      for(const [x,y] of [[0,0],[14,0],[-14,0],[0,14],[0,-14]]){
        const d=p.d+x,u=p.u+y
        if(open(d,u))continue
        assert.equal(p.map,'new')
        assert.ok(Math.abs(u)<=width(d,u))
        if(p.id)assert.equal(collapse(cut-d-20).land,1)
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
      const {land}=collapse(cut-end-13)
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
