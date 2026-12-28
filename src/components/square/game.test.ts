import { test } from 'node:test';
import assert from 'node:assert/strict';
import {act,audience,causes,checkMessage,deal,groups,probe,start,testTap,used,type Round} from './game.ts';

test('a fresh draw uses all three showers before repeating',()=>{
  for(const previous of causes)for(const seed of [0,.4,.9999]){
    const next=deal([],seed,previous);
    assert.notEqual(next.cause,previous);
    assert.ok(next.remaining.includes(previous));
  }
  for(const seed of [0,.4,.9999]){
    let pool:typeof causes[number][]=[];
    for(let loop=0;loop<3;loop++){
      const played=new Set();
      for(let i=0;i<3;i++){
        const draw=deal(pool,seed);
        played.add(draw.cause);
        pool=draw.remaining;
      }
      assert.equal(played.size,3);
    }
  }
});
for(const cause of causes){
  const locks=cause==='locks', lost=cause==='reports';
  const missing=locks?4:6;
  test(cause+' has the specified reports and six test outcomes',()=>{
    assert.equal(audience(cause).length,60);
    assert.deepEqual(groups(cause,'rack').map(p=>[p.total,p.missing]),
      locks?[[24,0],[24,0],[12,12]]:[[20,4],[20,4],[20,4]]);
    assert.deepEqual(groups(cause,'browser').map(p=>[p.total,p.missing]),
      locks?[[10,2],[50,10]]:[[12,12],[48,0]]);
    for(const browser of [0,1])for(const rack of [0,1,2]){
      const affected=locks?rack===2:browser===0;
      for(const key of [false,true]){
        const before=key?act(start(cause),'key'):start(cause);
        const {round,result}=probe(before,{browser,rack});
        assert.equal(round.revealed,affected);
        assert.equal(round.spent,before.spent);
        assert.deepEqual(result,{umbrella:lost||!affected,report:!affected});
        assert.deepEqual(result,testTap(cause,{rack,browser}));
      }
    }
  });
  for(const key of [false,true])test(cause+' repairs with key '+key,()=>{
    const initial=start(cause);
    assert.equal(used(initial),'? of 600');
    const before=key?act(initial,'key'):initial;
    assert.equal(before.spent,lost?0:12);
    assert.equal(before.done,false);
    assert.equal(before.checked.length,0);
    assert.deepEqual(act(act(before,'key'),'key'),act(before,'key'));
    const harm=lost||key?0:missing;
    for(const action of causes){
      const next=act(before,action);
      assert.equal(next.checked.length,12);
      assert.equal(next.checked.filter(p=>!p.report).length,action===cause?0:missing);
      assert.equal(next.checked.filter(p=>!p.umbrella).length,action===cause?0:harm);
      assert.equal(next.spent,before.spent+(action===cause?0:harm));
      assert.equal(next.done,action===cause);
    }
    let state=before;
    for(const action of causes.filter(a=>a!==cause))state=act(state,action);
    const end=act(state,cause);
    assert.equal(end.done,true);
    assert.equal(end.spent,before.spent+2*harm);
    assert.deepEqual(act(end,'key'),end);
  });
}
test('page failures and lost reports give identical groupings',()=>{
  for(const by of ['rack','browser'] as const)assert.deepEqual(groups('page',by),groups('reports',by));
});

import {layout,paintGame} from './gathering.ts';

test('the first picture conceals the outcome until a staff test explains the group',()=>{
  for(const view of ['start','rack','browser'] as const){
    const visible=(cause:typeof causes[number])=>{
      const people=layout(start(cause),view);
      const marks:unknown[][]=[];
      paintGame((...args)=>marks.push(args),people,people,1);
      assert.equal(people.filter(p=>p.hidden).length,12);
      const patches=view==='start'?1:view==='rack'?(cause==='locks'?1:3):cause==='locks'?2:1;
      assert.equal(marks.filter(([key])=>key==='mist').length,patches);
      assert.equal(marks.filter(([key])=>String(key).startsWith('open')).length,48);
      return marks;
    };
    assert.deepEqual(visible('page'),visible('reports'));
    if(view==='start')assert.deepEqual(visible('page'),visible('locks'));
    for(const cause of causes){
      const test=probe(start(cause),{browser:0,rack:2});
      const people=layout(test.round,view);
      assert.equal(people.filter(p=>p.hidden).length,0);
      assert.equal(people.filter(p=>p.dry).length,cause==='reports'?60:48);
      assert.equal(layout(act(test.round,'key'),view).filter(p=>p.dry).length,60);
    }
  }
});

test('only evidence or the final explanation reveals the budget in any first three moves',()=>{
  const taps=[0,1,2].flatMap(rack=>[0,1].map(browser=>({rack,browser})));
  function check(before:Round,depth:number,known:boolean){
    if(!depth||before.done)return;
    function verify(next:Round,evidence:boolean){
      assert.equal(next.revealed,evidence);
      assert.equal(used(next),(evidence||next.done?next.spent:'?')+' of 600');
      check(next,depth-1,evidence);
    }
    for(const action of [...causes,'key'] as const){
      const next=act(before,action);
      verify(next,known||next.checked.some(p=>!p.umbrella));
    }
    for(const tap of taps){
      const {round,result}=probe(before,tap);
      verify(round,known||!result.report);
    }
  }
  for(const cause of causes)check(start(cause),3,false);
});

test('the key and a lock repair cannot distinguish the two browser faults',()=>{
  function visible(round:Round){
    const frames:unknown[][]=[];
    for(const view of ['start','rack','browser','check'] as const){
      const people=layout(round,view);
      const from=view==='check'?people.map(p=>({...p,y:p.y-490})):people;
      for(const t of [0,.5,1])paintGame((...args)=>frames.push(args),from,people,t,undefined,round.key);
    }
    return {frames,checked:round.checked,message:checkMessage(round),budget:used(round)};
  }
  for(const third of ['key','locks',null] as const){
    const views=(['page','reports'] as const).map(cause=>{
      const checked=act(act(start(cause),'key'),'locks');
      const state=third?act(checked,third):checked;
      assert.equal(used(state),'? of 600');
      assert.equal(state.checked.filter(p=>p.umbrella).length,12);
      assert.equal(state.checked.filter(p=>!p.report).length,6);
      return visible(state);
    });
    assert.deepEqual(views[0],views[1]);
  }
});
