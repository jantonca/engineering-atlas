import test from 'node:test';
import assert from 'node:assert/strict';
import {answers,advance,phone,press,replay} from './phone.ts';

const lines=[
  'The hot springs are 40 minutes up this path.',
  'The hot springs are 25 minutes past the church.',
  'The village has an outdoor pool.',
];
test('The eleven pieces and both alternatives preserve punctuation and spaces',()=>{
  assert.equal(answers[0].pieces.length,11);
  assert.deepEqual(answers.map(a=>a.pieces.join('')),lines);
  assert.deepEqual(answers.map(a=>a.direction),['hollow','church','village']);
});

test('Ask again cycles through the three destinations, with or without motion',()=>{
  for(const still of [false,true]){
    let play=replay(true);
    assert.equal(phone(play).look,'reader');
    for(const index of [1,2,0]){
      assert.equal(phone(play).action,'Ask again');
      play=press(play,still);
      if(!still){
        assert.equal(phone(play).state,'asking');
        const partial=phone(advance(play,1));
        assert.equal(partial.state,'writing');
        assert.equal(partial.announcement,'');
        assert.ok(lines[index].startsWith(partial.text));
        play=advance(play,5);
      }
      const frame=phone(play);
      assert.equal(frame.look,answers[index].direction);
      assert.equal(frame.announcement,lines[index]);
      assert.equal(frame.text,lines[index]);
    }
  }
});

test('Early presses finish only the current play. Replay clears the answer and clock',()=>{
  const skip=press(advance(replay(),1));
  assert.deepEqual(skip,replay(true));
  const writing=advance(press(skip),1.3);
  assert.equal(phone(writing).action,'Finish answer');
  assert.equal(phone(press(writing)).text,lines[1]);
  assert.equal(phone(writing).announcement,'');
  assert.deepEqual(replay(),{index:0,time:0,opening:true,from:'hollow'});
  assert.equal(phone(replay()).text,'');
});
