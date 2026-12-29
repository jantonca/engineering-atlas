import test from 'node:test';
import assert from 'node:assert/strict';
import {bill,prefix,input,output,thinking,limit,request,total,reservation,reasoningReservation} from './budget.ts';
test('Only the uncorrected ninth load is too big',()=>{
  const loads=Array.from({length:9},(_,i)=>total(request(i+1)));
  assert.deepEqual([loads[0],loads[7],loads[8],total(request(9,'omit')),total(request(9,'short'))],[4000,7850,8400,6900,5600]);
  assert.deepEqual(loads.filter(n=>n>limit),[8400]);
});

test('The eighth request fills the window exactly with reasoning',()=>{
  assert.deepEqual([reservation,reasoningReservation],[900,1050]);
  assert.equal(reasoningReservation,thinking+output);
  assert.equal(input+reasoningReservation,limit);
  assert.deepEqual([input,prefix,input+output+thinking],[6950,6400,limit]);
  assert.deepEqual([bill(0),bill(prefix),bill(0),bill(prefix,thinking)].map(b=>b.sum),[18.4,6.88,18.4,12.88]);
  assert.equal(bill(prefix,thinking).write,10.5);
});
