import test from 'node:test';
import assert from 'node:assert/strict';
import {picture} from './picture.ts';
import {cast} from './figures.ts';
import {hours,summer,notice,uphill} from './story.ts';

test('The split keeps all eleven tokens, including the neutral full stop',()=>{
  for(const mobile of [true,false]){
    const {labels}=picture.predict(2,1,mobile);
    const pieces=labels.filter(word=>word.kind.startsWith('token'));
    assert.deepEqual(pieces.map(word=>word.text),uphill.map(piece=>piece.trim()));
    assert.ok(!labels.some(word=>word.kind.includes('fresh')));
  }
});

test('The date filter removes the summer hours. Today comes from a separate slip',()=>{
  for(const mobile of [true,false]){
    const begin=picture.ground(1,0,mobile).labels;
    assert.ok(begin.some(l=>l.text.includes(hours(summer))));
    const end=picture.ground(1,1,mobile).labels;
    assert.ok(!end.some(l=>l.text.includes(hours(summer))));
    assert.ok(end.some(l=>l.text.includes(hours(notice))));
    for(const beat of [2,4]){
      const {labels}=picture.ground(beat,1,mobile);
      assert.deepEqual(labels.filter(l=>l.text.includes('Wednesday')).map(l=>l.text),['Today: Wednesday']);
    }
  }
});

test('The pool is there from the start. Every arrival leaves the right robe',()=>{
  for(const mobile of [true,false]){
    for(let n=0;n<=70;n++){
      const names=picture.ground(2,n/100,mobile).art.flatMap(item=>'name' in item?[item.name]:[]);
      assert.ok(names.includes('spa'));
      for(const person of cast){
        const here=names.includes('swim-'+person)||(person==='child'&&names.includes('jump'));
        assert.equal(names.includes('hang-'+person),here);
        if(n===70)assert.ok(here);
      }
    }
  }
});
