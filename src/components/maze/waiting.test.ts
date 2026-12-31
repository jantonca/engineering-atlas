import test from 'node:test'
import assert from 'node:assert/strict'
import {critical,lit,readings,sampleSize,readingAt} from './waiting.ts'

test('a fixed scale for cumulative readings and the two planned sizes',()=>{
  assert.deepEqual(readings.map(r=>[r.low,r.value,r.high]),[
    [2.4,22.5,42.6],[-1.3,8.4,18.1],[-5.4,1.6,8.6],[-1.6,3.3,8.3],[-.3,3.7,7.7],[.5,4,7.5]
  ])
  assert.equal(sampleSize(5),1468)
  assert.equal(sampleSize(2),9333)
  assert.equal(readingAt(.95).value,4)
})
test('first crossing in either direction, eight equal increments of information',()=>{
  let seed=17
  const uniform=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)+.5)/2**32
  const hits=lit.map(()=>0),runs=100000
  for(let trial=0;trial<runs;trial++){
    let sum=0
    for(let i=0;i<hits.length;i++){
      // Independent normal increments. Each look includes all previous days.
      sum+=Math.sqrt(-2*Math.log(uniform()))*Math.cos(2*Math.PI*uniform())
      if(Math.abs(sum)>critical*Math.sqrt(i+1)){hits[i]++;break}
    }
  }
  let total=0
  assert.deepEqual(hits.map(n=>Math.round(100*(total+=n)/runs)),lit)
})
