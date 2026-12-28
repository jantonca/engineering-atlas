import assert from 'node:assert/strict';
import test from 'node:test';
import {outfit} from './morning.ts';
import {announceCounts,choices,fabrics,goal,pay,report,totals,type Morning,type Trouble} from './launch-state.ts';

const settings=[false,true].flatMap(key=>[false,true].map(crews=>({key,crews})));
test('Two different booking numbers survive a crew check. Only a repeated number can be dropped.',()=>{
  assert.equal(new Set(fabrics).size,6);
  assert.deepEqual(fabrics.map(outfit),[0,1,2,3,4,5]);
  for(const rules of settings)for(const id of choices){
    const turn=pay([],rules,id);
    const charged=id==='reply'&&!rules.key;
    const twice=charged||(id==='radio'&&!rules.crews);
    const {couples,balloons,payments,extra}=totals([turn]);
    assert.deepEqual([couples,balloons,payments,extra],[1,twice?2:1,charged?2:1,charged?240:0]);
    assert.equal(new Set(turn.launches).size,payments);
    assert.equal(report([],turn).cause,'');
    assert.equal(report([],turn).balloons,0);
    assert.ok(report([],turn,true).cause);
    if(twice)assert.match(report([],turn,true).cause,charged?/B-01 and B-02/:/two crews/);
  }
});
test('The counters distinguish a repeated job from a second charge',()=>{
  const first=pay([],settings[0],'radio');
  assert.equal(announceCounts(totals([first])),'1 couple ready, 2 balloons and €0 charged by mistake');
  const next=pay([first],settings[1],'reply');
  assert.equal(announceCounts(totals([first,next])),'2 couples ready, 4 balloons and €240 charged by mistake');
});

test('All trouble orders for six couples, including a quiet morning and repeats',()=>{
  for(const rules of settings){
    function tryNext(morning:Morning,events:Trouble[]){
      if(morning.length<goal){
        for(const id of choices){
          const next=pay(morning,rules,id);
          assert.deepEqual(report(morning,next,false),report(morning));
          tryNext([...morning,next],[...events,id]);
        }
        return;
      }
      const {couples,balloons,extra,missing,won}=totals(morning);
      const doubles=rules.key?0:events.filter(e=>e==='reply').length;
      const repeats=rules.crews?0:events.filter(e=>e==='radio').length;
      assert.equal(new Set(morning.flatMap(t=>t.bookings)).size,6+doubles);
      assert.deepEqual([couples,balloons,extra],[6,6+doubles+repeats,doubles*240]);
      assert.deepEqual(missing,['request','reply','radio'].filter(t=>!events.includes(t as Trouble)));
      assert.equal(won,!missing.length&&!doubles&&!repeats);
    }
    tryNext([],[]);
  }
});

test('The same six couples can pay in any order, even across rule changes',()=>{
  const scenarios:Trouble[]=['request','reply','radio','radio','reply','clear'];
  const protections=[0,1,2,3,3,0];
  let permutations=0;
  function visit(order:Morning,remaining:number[]){
    if(!remaining.length){
      permutations++;
      const {couples,balloons,payments,extra,won}=totals(order);
      assert.deepEqual([couples,balloons,payments,extra,won],[6,8,7,240,false]);
      assert.equal(new Set(order.flatMap(t=>t.bookings)).size,payments);
    }
    for(const id of remaining){
      const turn=pay(order,settings[protections[id]],scenarios[id]);
      visit([...order,turn],remaining.filter(other=>other!==id));
    }
  }
  visit([],[...scenarios.keys()]);
  assert.equal(permutations,720);
});
