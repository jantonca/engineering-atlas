import test from 'node:test';
import assert from 'node:assert/strict';
import {guests,send,pack,solutions,empty} from './game.ts';
import {total,limit} from './budget.ts';
import {journey} from './journey.ts';
import {gameTop} from './game-view.ts';

test('Only restore a visible game after a width change or large height change',()=>{
  const view={width:390,height:844,top:68,bottom:824};
  const wide={width:844,height:390,top:-500,bottom:-250};
  assert.equal(gameTop(view,wide,52),68);
  assert.equal(gameTop({...view,top:140},wide,52),140);
  assert.equal(gameTop({...view,top:-20},wide,52),52);
  assert.equal(gameTop(view,{...wide,bottom:-164},52),54);
  assert.equal(gameTop(view,{...view,height:664,bottom:651},52),68);
  assert.equal(gameTop(view,{...view,height:784},52),undefined);
  assert.equal(gameTop({...view,top:844,bottom:1600},wide,52),undefined);
  assert.equal(gameTop({...view,top:-704,bottom:52},wide,52),undefined);
});

test('Every legal load has one repeatable destination and every visitor can arrive',()=>{
  let cases=0;
  for(const [i,g] of guests.entries()){
    const chats=g.history?['none','summary','all'] as const:['none'] as const;
    let wins=0;
    for(const chat of chats)for(const space of [200,900])for(let mask=0;mask<16;mask++){
      const c={chat,space,winter:!!(mask&1),summer:!!(mask&2),bus:!!(mask&4),rule:!!(mask&8)};
      const r=send(i,c);
      assert.deepEqual(r,send(i,c));
      assert.ok(['station','door','bench','pool','snow','lift','hollow'].includes(r.place));
      assert.ok(r.answer&&(r.right||r.why));
      const fits=total(pack(i,c))<=limit;
      const success=[c.winter&&!c.summer,c.winter&&!c.summer,c.bus&&chat!=='none',
        c.winter&&!c.summer&&chat==='summary'&&space===900,c.rule][i];
      assert.equal(r.place==='station',!fits);
      assert.equal(r.right,fits&&success);
      if(r.right)wins++;
      cases++;
    }
    assert.ok(wins>0);
    assert.ok(send(i,solutions[i]).right);
  }
  assert.equal(cases,288);
});
test('The fourth visitor needs both history and answer room',()=>{
  const long={...empty,winter:true,chat:'all',space:900} as const;
  assert.equal(total(pack(3,long)),8100);
  assert.match(send(3,long).why,/100\u00a0tokens/);
  const short=send(3,{...long,space:200});
  assert.equal(short.answer,'… Stay on the left. Never go to the right side, because');
  assert.match(short.excerpt!,/End of a long answer · 200\u00a0tokens reserved/);
  const full=send(3,solutions[3]);
  assert.match(full.excerpt!,/900\u00a0tokens reserved/);
  assert.equal(full.answer,short.answer+' the water is deep there.');
  assert.equal(total(pack(3,solutions[3])),4200);
  assert.equal(send(3,solutions[3]).place,'pool');
});
test('The walked excerpt keeps the warning and labels the chosen limit',()=>{
  for(const space of [200,900]){
    const choice={...solutions[3],space};
    const result=send(3,choice);
    const {labels}=journey(3,choice,result,1,false,false,result.answer,860);
    assert.equal(labels.find(l=>l.kind==='excerpt')?.text.replace('\n',' · '),result.excerpt);
    const message=labels.find(l=>l.kind==='walked')!.text;
    assert.ok(message.startsWith('… '));
    if(space===200)assert.match(message,/Never go to the\s+right side, because$/);
  }
});
test('Wrong season, conflicting dates, missing destination and honest uncertainty',()=>{
  assert.equal(send(1,{...empty,summer:true}).place,'door');
  assert.match(send(1,{...empty,summer:true,winter:true}).why,/In this game/);
  assert.equal(send(2,{...empty,rule:true,bus:true}).answer,'Where do you want to go?');
  assert.equal(send(2,{...empty,bus:true}).place,'lift');
  assert.equal(send(4,solutions[4]).place,'bench');
  assert.equal(send(4,empty).place,'hollow');
});
