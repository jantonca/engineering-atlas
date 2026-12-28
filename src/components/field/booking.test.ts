import test from 'node:test';
import assert from 'node:assert/strict';
import {advance, start, scene, press, end, title, couples, others, pay, again, trip, delivery} from './booking.ts';
import {drawField} from './drawing.ts';

test('One tap pays once. The phone can wait indefinitely at No reply.',()=>{
  const wait = press(start(false));
  assert.equal(scene(wait).state,'waiting');
  assert.equal(press(wait),wait);
  const one = advance(wait,10);
  assert.deepEqual(advance(one,600),one);
  assert.equal(scene(one).result,'No reply');
  assert.equal(scene(one).balloons-others,1);
  assert.equal(scene(one).total,240);
  assert.deepEqual(press(start(false),true),one);
});

test('A second tap adds the twin. Both ways through the scene agree.',()=>{
  const first = advance(press(start(false)),4);
  const second = advance(press(first),end);
  const done = scene(second);
  assert.equal(done.result,'Booked ✓');
  assert.equal(done.payments,2);
  assert.equal(done.balloons,13);
  assert.equal(done.balloons,couples+1);
  assert.equal(done.total,480);
  assert.deepEqual(title,['Twelve couples.','Thirteen balloons.']);
  assert.deepEqual(press(first,true),second);
  assert.deepEqual(scene(advance(start(true),end)),done);
  assert.deepEqual(scene(start(true,true)),done);
});

test('Replay and Try it yourself clear both places. An early press takes control.',()=>{
  const auto = start(true);
  const manual = press(advance(auto,end));
  for(const play of [auto,manual]){
    const initial=scene(play);
    assert.equal(initial.state,'ready');
    assert.equal(initial.balloons,11);
    assert.equal(initial.total,0);
    assert.equal(initial.requests,0);
  }
  assert.deepEqual(advance(manual,60),manual);
  assert.deepEqual(press(advance(auto,pay-.1)),press(manual));
  assert.deepEqual(press(advance(auto,again-.1)),{time:again,auto:false});
});

test('Only the second payment sends the cart, even if the first reply never arrives',()=>{
  const view={w:2016,h:970,small:false,bottom:48,copy:420};
  function field(time:number){
    const keys:string[]=[];
    drawField(key=>keys.push(key),()=>{},view,scene({time,auto:true}),0);
    return keys;
  }
  const first=advance(press(start(false)),Infinity);
  for(const t of [0,first.time,again,again+trip-.001]){
    const keys=field(t);
    assert.equal(keys.includes('trolley'),false);
    assert.equal(keys.includes('empty'),false);
    assert.equal(keys.filter(key=>key==='roll').length,Number(t===0));
    assert.equal(keys.some(key=>key==='crew'||key.startsWith('push')),false);
  }
  const arrived=advance(press(first),trip);
  assert.equal(scene(arrived).total,480);
  assert.equal(scene(arrived).state,'waiting');
  const moving=field(arrived.time+delivery/2);
  assert.ok(moving.includes('roll')&&moving.includes('trolley')&&moving.includes('push0'));
  assert.ok(field(end).includes('crew'));
  assert.equal(scene(start(true,true)).action,'Try it yourself');
});

import {retry,booking,shift,jobs,crews,rounds,finish,moment} from './morning.ts';

test('Every mix of failed deliveries converges on the same saved payment',()=>{
  for(let n=0;n<3**6;n++){
    const outcomes=['request lost','reply lost','delivered'] as const;
    const sequence=Array.from({length:6},(_,i)=>outcomes[Math.floor(n/3**i)%3]);
    const before=retry(sequence);
    assert.equal(before.entries.length,Number(sequence.some(s=>s!=='request lost')));
    const after=retry([...sequence,'delivered']);
    assert.deepEqual(after,{entries:[booking],reply:'Booked ✓',total:240});
  }
  assert.equal(retry(['reply lost','delivered'],false).total,480);
});

test('Three crews finish twelve different jobs at 06:30. Reports follow the work.',()=>{
  assert.deepEqual([crews,rounds,jobs.length],[3,4,12]);
  for(const [i,time] of ['05:50','06:00','06:10','06:20','06:30'].entries()){
    const {ready,clock,line}=shift(i/4);
    assert.equal(clock,time);
    assert.equal(ready.size,i*3);
    assert.equal(line.filter(job=>job.lift===1).length,ready.size);
    if(i)assert.equal(shift(i/4-.001).ready.size,(i-1)*3);
  }
});

test('A repeated job closes without adding a balloon',()=>{
  const ready=shift(1).ready;
  assert.deepEqual(finish(ready,booking),ready);
  assert.deepEqual(moment('queue',3,1).standing,ready);
  assert.deepEqual(moment('retry',3,1).saved.entries,moment('queue',0,1).saved.entries);
});

import {picture} from './decisions.ts';
import {view} from './views.ts';

test('The pictures and labels follow the same payments, tickets and crews in either direction',()=>{
  for(const small of [false,true]){
    function frame(kind:'retry'|'queue',beat:number,t:number){
      const items:string[]=[];
      const labels=picture(kind,beat,t,view(small),key=>items.push(key)).map(l=>l.text);
      const baskets=items.filter(k=>k==='empty'||k==='aboard'||k.startsWith('pair')).length;
      const rolls=items.filter(k=>k==='bigRoll'||k.startsWith('bundle')).length;
      return {baskets,rolls,items,labels};
    }
    assert.equal(frame('retry',2,1).baskets,2);
    const single=frame('retry',3,1);
    assert.equal(single.baskets,1);
    assert.ok(single.labels.includes(booking+'\n€240'));
    const phones=frame('retry',1,1).labels.filter(s=>s==='€240\nNo reply');
    assert.equal(phones.length,2);
    for(const t of [0,.18,.19,.35,1,.15]){
      const {items,labels}=frame('queue',0,t);
      assert.equal(items.includes('chit'),t>=.19);
      assert.equal(labels.includes(booking+'\n€240'),items.includes('chit'));
    }
    for(const i of [0,1,2,3,4,3,2,1,0]){
      const {baskets,rolls,labels}=frame('queue',2,.64*i/rounds);
      assert.equal(baskets,i*crews);
      assert.equal(rolls,jobs.length-baskets);
      assert.ok(labels.includes(shift(i/rounds).clock));
    }
    for(const t of [0,.25,.65,1])assert.equal(frame('queue',3,t).baskets,jobs.length);
  }
});
