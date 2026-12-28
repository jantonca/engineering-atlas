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
