import {test} from 'node:test'
import assert from 'node:assert/strict'
import {stop,through} from './stop.ts'
import {hold,passage} from './passage.ts'
import {sample} from '../gait.ts'

test('the exit stays open until every sheep has cleared the road',()=>{
  const tracks=passage(2)
  for(const track of tracks){
    for(const [t,y] of [[0,-9],[hold,-9],[1,-15]]){
      if(t===hold&&track.id<through)continue
      const f=t*(track.x.length-1)
      const hinge=3.9-Math.abs(sample(track.x,f))
      assert.ok(Math.hypot(hinge,sample(track.y,f)-y)>4.28)
    }
  }
  for(let j=0;j<=250;j++){
    const m=stop(1,j/250)
    const y=tracks.map(a=>sample(a.y,(a.y.length-1)*(a.id<through?m.travel:Math.min(hold,m.travel))))
    if(m.arm<1){
      assert.equal(y.filter(d=>d<-9).length,through)
      assert.ok(y.every(d=>Math.abs(d+9)>.54))
    }
    if(m.farArm<1)assert.ok(y.every(d=>d<-15.6||d>-8.4))
    if(m.showCount)assert.equal(y.filter(d=>d<-15).length,24)
  }
})
test('client stop, late call, lost reply and manual fallback',()=>{
  assert.equal(stop(0,1).arm,1)
  assert.equal(stop(0,1).message,stop(0,.4).message)
  assert.equal(stop(2,.65).arm,0)
  assert.equal(stop(2,.65).blocked,true)
  assert.equal(stop(3,.422).jammed,true)
  assert.equal(stop(3,.92).arm,1)
  assert.equal(stop(4,1).travel,1)
})
