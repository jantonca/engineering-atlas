import test from 'node:test';
import assert from 'node:assert/strict';
import {answers,advance,phone,press,replay} from './phone.ts';
import {predict} from './predict.ts';
import {forks,villageForks,uphill,downhill,search,question,skating,notice,summer} from './story.ts';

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

test('Every fresh fork totals 100 and offers the next piece on the phone',()=>{
  for(const [path,pieces] of [[forks,uphill],[villageForks,downhill]] as const){
    path.forEach((branches,i)=>{
      assert.equal(branches.reduce((n,b)=>n+b.share,0),100);
      assert.ok(branches.some(b=>b.word===pieces[i+1].trim()));
    });
  }
  assert.equal(uphill.length,11);
  assert.equal(uphill.join(''),lines[0]);
  assert.equal(downhill.join(''),lines[2]);
  assert.deepEqual(forks[0],villageForks[0]);
  assert.deepEqual(forks[0].map(b=>b.share),[31,27,22,20]);
  assert.deepEqual(forks[6].map(b=>b.share),[58,24,11,7]);
});

test('Filter the two matching notices by season. Skating has no match.',()=>{
  assert.deepEqual(search(question,null),[notice,summer]);
  assert.deepEqual(search(question),[notice]);
  assert.deepEqual(search(question,'2025-07-16'),[summer]);
  assert.deepEqual(search(skating),[]);
});

test('Each new prefix gets a fresh set of choices even without the caption',()=>{
  for(const small of [false,true]){
    for(const [i,t] of [0,.18,.32,.44,.54,.62,.9].entries()){
      const {labels}=predict(1,t,small);
      const visible=labels.filter(l=>l.kind==='choice'&&l.alpha>.9);
      assert.deepEqual(visible.map(l=>l.text),forks[i].map(b=>b.word+'\n'+b.share+'%'));
      assert.equal(labels.find(l=>l.kind.includes('fresh'))?.text,uphill[i].trim());
    }
    assert.equal(predict(3,.24,small).labels.find(l=>l.kind.includes('fresh'))?.text,'village');
  }
});
