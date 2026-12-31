import {printAt} from './chapters.ts'
import {lateSigns} from './lateSigns.ts'
import {layout} from './rope.ts'
import test from 'node:test'
import assert from 'node:assert/strict'
import {amount,critical,dates,lit,range,readings,sampleSize,readingAt,signed} from './waiting.ts'

test('a fixed scale for cumulative readings and the two planned sizes',()=>{
  assert.deepEqual(readings.map(r=>[r.low,r.value,r.high]),[
    [2.4,22.5,42.6],[-1.3,8.4,18.1],[-5.4,1.6,8.6],[-1.6,3.3,8.3],[-.3,3.7,7.7],[.5,4,7.5]
  ])
  assert.equal(sampleSize(5),1468)
  assert.equal(sampleSize(2),9333)
  assert.equal(readingAt(.95).value,4)
})
test('first crossing in either direction, eight equal normal increments',()=>{
  // Integrate only paths still between the boundaries. Simpson quadrature
  // of the surviving density avoids rounding a Monte Carlo estimate.
  let survivors=[{x:0,mass:1}]
  const percentages=lit.map((_,i)=>{
    const bound=critical*Math.sqrt(i+1),dx=2*bound/256
    survivors=Array.from({length:257},(_,j)=>{
      const x=j*dx-bound,weight=j===0||j===256?1:j%2?4:2
      const density=survivors.reduce((s,p)=>s+p.mass*Math.exp(-.5*(x-p.x)**2),0)/Math.sqrt(2*Math.PI)
      return {x,mass:dx*weight*density/3}
    })
    return 100*(1-survivors.reduce((s,p)=>s+p.mass,0))
  })
  assert.deepEqual(percentages.map(p=>Number(p.toFixed(2))),[5,8.31,10.73,12.62,14.17,15.48,16.62,17.63])
  assert.deepEqual(percentages.map(Math.round),lit)
})
test('the pegs approach each other on a fixed ruler before the close view',()=>{
  for(const m of [true,false]){
    const start=layout('wait',0,1,m)
    for(let j=0;j<=70;j++){
      const r=layout('wait',1,j/100,m)
      assert.equal(r.zero,start.zero)
      assert.equal(r.pole,start.pole)
      if(j>=64)assert.ok(Math.abs((r.b-r.a)/(start.b-start.a)-7/40.2)<1e-8)
    }
    assert.equal(layout('wait',1,1,m).a,layout('decide',0,0,m).a)
  }
})

test('each date keeps its whole reading until the next stop, in either direction',()=>{
  for(const phone of [true,false]){
    const seen:string[]=[]
    for(let step=0;step<=2000;step++){
      const t=1-Math.abs(1000-step)/1000
      const labels=lateSigns('wait',1,t,phone).map(l=>l.text)
      if(seen.at(-1)!==labels[0])seen.push(labels[0])
      const index=dates.indexOf(labels[0])
      assert.equal(index,readingAt(t).index)
      const r=readings[index]
      assert.ok(labels.includes(amount(r.n)+' per map'))
      const figures=t<=.89?[signed(r.value)+' points',range(r)]:[signed(r.value),signed(r.low),signed(r.high)]
      for(const figure of figures)assert.ok(labels.includes(figure))
    }
    assert.deepEqual(seen,[...dates,...dates.slice(0,-1).reverse()])
  }
})

test('the two rope stills show the full change on one scale with both readings',()=>{
  for(const phone of [true,false]){
    const [noon,end]=printAt.wait.slice(0,2).map((t,i)=>layout('wait',i,t,phone))
    assert.equal(end.zero,noon.zero)
    assert.equal(end.pole,noon.pole)
    assert.ok(Math.abs((end.b-end.a)/(noon.b-noon.a)-7/40.2)<1e-8)
    const labels=lateSigns('wait',1,printAt.wait[1],phone,{print:true}).map(l=>l.text)
    assert.ok(labels.includes('+0.5 to +7.5'))
    assert.ok(labels.includes('+4.0 points'))
  }
})
