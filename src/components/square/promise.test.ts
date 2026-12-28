import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allowed, budget, call, days, evenRate, onTime, quiet, seconds, shower, slow, target, threshold, volume } from './counts.ts';
import { frame, paving } from './paving.ts';
import { arrival, wait } from './sequence.ts';
import { onCall } from './oncall.ts';
import { promiseScene, type Paint } from './target.ts';
import plan from './plates/plan.json' with {type:'json'};
import { gather } from './gather.ts';
import { places } from './visitors.ts';

test('the rolling objective, example traffic and burn rates agree', () => {
  assert.deepEqual([volume,days,target,allowed,budget],[60000,30,99,1,600]);
  assert.deepEqual([shower.misses,shower.attempts,shower.percent,shower.rate,shower.spent,shower.remaining],[24,240,10,10,4,576]);
  assert.deepEqual([slow.misses,slow.attempts,slow.percent,slow.rate,slow.spent],[60,6000,1,1,10]);
  assert.deepEqual([quiet.misses,quiet.attempts,quiet.percent,quiet.rate],[1,1,100,100]);
  assert.equal(evenRate,14.4);
  assert.equal(threshold,12);
  assert.ok(Math.abs(evenRate - threshold/(volume/(days*24))/(allowed/100)) < 1e-10);
});

test('getting an umbrella by the deadline counts, waiting past it does not',()=>{
  assert.equal(onTime(seconds),true);
  assert.equal(onTime(seconds+.001),false);
  assert.equal(wait(0,.64).elapsed,4);
  assert.equal(wait(0,.64).result,'Good tap');
  assert.equal(wait(1,.418).result,'Waiting');
  assert.equal(wait(1,.428).elapsed,10);
  assert.equal(wait(1,.428).result,'Miss');
  assert.equal(wait(1,.64).elapsed,14);
  assert.equal(wait(1,.64).result,'Miss');
});

test('the twelfth arrival calls, and no new misses stops the call',()=>{
  const before=arrival(1,.349);
  const at=arrival(1,.35);
  assert.deepEqual([before.count,before.ringing,at.count,at.ringing],[11,false,12,true]);
  assert.equal(call(quiet.misses,quiet.misses),false);
  assert.equal(arrival(0,1).ringing,false);
  assert.equal(arrival(4,.56).ringing,true);
  assert.equal(arrival(4,.66).ringing,false);
  assert.equal(arrival(4,.66).count,24);
});

function inspect(paint: Paint, p: number, reverse=false) {
  const marks: {key:string;x:number;y:number}[]=[];
  paint((key,x,y)=>marks.push({key,x,y}),()=>{},p,reverse);
  return (pattern:RegExp)=>marks.filter(m=>pattern.test(m.key));
}

for (const mobile of [true,false]) {
  const mode=mobile?'phone':'desktop';
  const {stones,cols,rows,point}=paving(mobile);
  const {w,h}=frame(mobile);
  const {tour,slowPlaces}=places(mobile);
  const targetScene=promiseScene(plan,mobile);
  const alert=onCall(plan,mobile);
  test(mode+' projects 600 unique stones inside the frame',()=>{
    assert.deepEqual([cols,rows].sort(),[20,30]);
    assert.equal(stones.length,600);
    assert.equal(new Set(stones.map(s=>s.x+','+s.y)).size,600);
    for(let i=0;i<=cols;i++)for(let j=0;j<=rows;j++){
      const {x,y}=point(i,j);
      assert.ok(x>30 && x<w-30 && y>0 && y<h);
    }
    assert.equal(new Set([...tour,...slowPlaces].map(s=>s.col+s.row*cols)).size,84);
  });
  test(mode+' leaves the tour at the near rack while staff test both browsers',()=>{
    const first=gather(plan,mobile);
    const tour=inspect(first,.7)(/^soaked/);
    assert.equal(tour.length,24);
    for(const p of [.75,.85,.94,1])assert.deepEqual(inspect(first,p)(/^soaked/),tour);
    const end=inspect(first,1)(/^staff$/);
    assert.equal(end.length,1);
    assert.deepEqual(inspect(targetScene,0)(/^staff$/),end);
    assert.equal(inspect(targetScene,.012)(/^staffWalk$/).length,1);
    assert.equal(inspect(targetScene,.10)(/^staff/).length,0);
    assert.equal(inspect(targetScene,.4)(/^soaked/).length,0);
  });
  test(mode+' draws the right people in both directions',()=>{
    const hundred=inspect(targetScene,.61);
    assert.equal(inspect(targetScene,.429)(/^lateWet$/).length,1);
    assert.equal(inspect(targetScene,.462)(/^shadow/).length,0);
    assert.equal(hundred(/^late/).length,0);
    assert.equal(hundred(/^cross/).length,99);
    assert.equal(hundred(/^soaked/).length,1);
    assert.equal(hundred(/^open/).length,99);
    assert.equal(hundred(/^shadow/).length,100);
    const budgetEnd=inspect(targetScene,.98)(/^soaked/);
    assert.equal(budgetEnd.length,24);
    assert.deepEqual(budgetEnd.map(({x,y})=>[x,y]),tour.map(({x,y})=>[x,y]));
    for(const [i,p] of [.23,.47,.64,.79,.99].entries()){
      const visible=inspect(alert,p);
      assert.equal(visible(/^soaked/).length,[60,24,84,1,24][i]);
      assert.equal(visible(/^call$/).length,i===1?1:0);
      assert.equal(visible(/^ticket$/).length,i===0?1:0);
      assert.deepEqual(visible(/./),inspect(alert,p,true)(/./));
    }
  });
}

for (const phone of [false,true]) {
  test((phone?'phone':'desktop')+' keeps the sill still while the storm moves closer',()=>{
    const scene=onCall(plan,phone);
    const read=(p:number,reverse=false)=>{
      const lenses:ReturnType<typeof frame>[]=[];
      const objects:{key:string;x:number;y:number;scale:number;opacity:number}[]=[];
      scene((key,x,y,scale=1,opacity=1)=>objects.push({key,x,y,scale,opacity}),
        view=>lenses.push(view),p,reverse);
      return {
        lens:lenses[0],sill:lenses[1],
        ledge:objects.find(a=>a.key==='ledge'),
        phone:objects.find(a=>a.key==='call'||a.key==='silent')?.y,
        rain:objects.find(a=>a.key==='rain')?.opacity??0,
        unfurling:objects.some(a=>a.key.startsWith('unfold')),
        dry:objects.filter(a=>a.key.startsWith('open')).length,
      };
    };
    const wide=read(.62), storm=read(.45), repair=read(.97);
    assert.ok(wide.lens.h >= 2*storm.lens.h);
    assert.ok(repair.lens.h<wide.lens.h);
    for (const p of [.2,.62,.78]) assert.equal(read(p).rain,0);
    assert.ok(storm.rain>0 && read(.88).rain>repair.rain);
    assert.ok(read(.91).unfurling);
    assert.equal(repair.dry,6);
    for(let i=20;i<100;i++){
      const shot=read(i/100);
      assert.deepEqual(shot,read(i/100,true));
      assert.deepEqual(shot.sill,wide.sill);
      assert.deepEqual(shot.ledge,wide.ledge);
      assert.equal(shot.phone,wide.phone);
    }
  });
}
