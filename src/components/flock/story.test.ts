import {test} from 'node:test'
import assert from 'node:assert/strict'
import {advance,count,cue,finish,openAngle,replay} from './story.ts'
import {field} from './field.ts'
import {frames} from './cast.ts'
import {match} from './pitch.ts'
import {frame} from './scene.ts'

for(const phone of [false,true]){
  const scene=field(phone),cast=match(scene)
  const at=(time:number)=>frame(scene,cast,{...replay(),time})
  const view=phone?'portrait':'wide'
  test(view+' keeps the whole flock and respects the gate',()=>{
    for(let i=0;i<16*60;i++){
      const {sheep,people,angle}=at(i/60)
      assert.equal(sheep.length,count)
      assert.equal(new Set(sheep.map(p=>p.id)).size,count)
      if(angle<openAngle)assert.ok(sheep.every(p=>!p.onPitch))
      if(i>=cue.done*60)assert.ok(sheep.every(p=>p.onPitch))
      const players=people.filter(p=>p.role!=='ball')
      const ground=[...sheep,...players].map(p=>scene.local(p.X,p.Y))
      for(let j=0;j<ground.length;j++){
        const [x,y]=ground[j]
        if(j<count){
          if(angle<openAngle)assert.ok(y<0)
          if(Math.abs(y)<.16)assert.ok(Math.abs(x)<scene.gap)
        }
        for(let k=0;k<j;k++){
          const [u,v]=ground[k]
          const clearance=j<count ? .6 : .7
          assert.ok((x-u)**2+(y-v)**2>clearance**2)
        }
      }
    }
  })
  test(view+' farmer comes to rest beside the gate before the card',()=>{
    const farmer=(time:number)=>at(time).people.find(p=>p.role==='farmer')!
    const running=farmer(cue.arrive-.25)
    const stopped=farmer(cue.blow)
    assert.match(running.key,/^dash/)
    assert.ok(running.X>stopped.X)
    assert.equal(stopped.key,'halt'+frames.halt)
    assert.deepEqual(farmer(cue.done+6),stopped)
    const [x,y]=scene.local(stopped.X,stopped.Y)
    assert.ok(y<0&&x>scene.gap)
  })
  test(view+' samples the same drawing in either direction',()=>{
    const times=[0,2.8,5.3,6.52,7.78,8.12,10.44,12,13.91,15,19]
    const forward=times.map(at)
    assert.deepEqual(times.reverse().map(at).reverse(),forward)
    assert.deepEqual(at(cue.done),at(cue.done+.5))
  })
  test(view+' whistle holds every animal in place, then releases them',()=>{
    for(const time of [0,5.3,8.74,11,17]){
      const {sheep}=at(time)
      const state=advance({time,whistle:0,paused:false},1)
      const raised=frame(scene,cast,state).sheep
      assert.equal(raised.filter(p=>p.up===1&&p.down===0&&Math.cos(p.face)>.999).length,count)
      const positions=(list:typeof sheep)=>list.map(({id,X,Y,onPitch})=>[id,X,Y,onPitch])
      assert.deepEqual(positions(raised),positions(sheep))
      assert.deepEqual(frame(scene,cast,advance(state,2)).sheep,sheep)
    }
  })
  test(view+' replay starts clean',()=>{
    const initial=at(0)
    const stopped=finish()
    stopped.whistle=1
    frame(scene,cast,stopped)
    assert.deepEqual(frame(scene,cast,replay()),initial)
    assert.deepEqual(replay(),{time:0,paused:false,whistle:null})
  })
}

test('the same gate can pass one sheep or a small group',()=>{
  const scene=field(false)
  for(const n of [1,3,14,41]){
    const {sheep}=frame(scene,match(scene,n),finish())
    assert.equal(sheep.length,n)
    assert.ok(sheep.every(p=>Number.isFinite(p.X+p.Y)))
  }
})
