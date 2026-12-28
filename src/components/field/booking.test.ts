import test from 'node:test';
import assert from 'node:assert/strict';
import {advance, start, scene, press, end, title, couples, others, pay, again} from './booking.ts';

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
  const second = advance(press(first),4);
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

test('Replay and Pay yourself clear both places. An early press takes control.',()=>{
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
