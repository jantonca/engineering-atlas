import test from 'node:test';
import assert from 'node:assert/strict';
import {input,bill,prefix,num,money} from './budget.ts';
import {picture} from './picture.ts';
import {moving} from './snowcrew.ts';
import {cast} from './figures.ts';
import {guests,solutions,send} from './game.ts';
import {journey} from './journey.ts';
import type {Picture} from './view.ts';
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
      assert.ok(labels.some(l=>l.text.includes('Left side shallow, right side deep.')));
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

test('The man in white enters on the shallow left and stays there',()=>{
  function check(scene:Picture){
    const pool=scene.art.find(item=>'name' in item&&item.name==='spa');
    const man=scene.art.find(item=>'name' in item&&item.name==='swim-white');
    assert.ok(pool&&'w' in pool&&man&&'w' in man);
    assert.ok(man.x>=pool.x-pool.w/2);
    assert.ok(man.x+man.w/2<pool.x);
  }
  const i=guests.findIndex(visitor=>visitor.id==='white');
  const load=solutions[i],result=send(i,load);
  for(const small of [true,false]){
    for(let tick=0;tick<=100;tick++){
      const t=tick/100;
      if(t>=.09)check(picture.ground(2,t,small));
      if(t>.83)check(journey(i,load,result,t,false,small,result.answer,860));
    }
    const last=guests.length-1;
    check(journey(last,solutions[last],undefined,0,false,small,'',860));
    check(journey(last,solutions[last],send(last,solutions[last]),1,true,small,'',860));
  }
});

test('The new scenes reach their loads and bills before the last third, in either direction',()=>{
  for(const small of [true,false]){
    const cabin=['4,000','7,850','6,900','hot springs','5,600'];
    const costs=['$18.40','$6.88','$6.88','$12.88',notice.opens];
    for(const [i,amount] of cabin.entries()){
      for(const time of [.69,1]){
        assert.ok(picture.context(i,time,small).labels.some(l=>l.text.includes(amount)));
        assert.ok(picture.cost(i,time,small).labels.some(l=>l.text===costs[i]));
      }
    }
    assert.ok(picture.context(2,.24,small).labels.some(l=>l.text.includes('400 too many')));
    assert.ok(picture.cost(2,.34,small).labels.some(l=>l.text==='$18.40'));
    for(const scene of [picture.context,picture.cost]){
      const stages=Array.from({length:5},(_,i)=>[0,.12,.29,.48,.65,1].map(t=>({i,t}))).flat();
      const film=stages.map(({i,t})=>JSON.stringify(scene(i,t,small)));
      for(const {i,t} of stages.reverse())assert.equal(JSON.stringify(scene(i,t,small)),film.pop());
    }
  }
});

test('Each group stays on its own route from the first fork to the destination',()=>{
  for(const small of [true,false]){
    const scene=(beat:number,t:number)=>picture.predict(beat,t,small).art;
    const walkers=(beat:number,t:number)=>scene(beat,t).flatMap(layer=>
      'parts' in layer?cast.filter(id=>layer.parts.some(p=>p.key===id)):[]);
    const swimming=scene(4,1).flatMap(layer=>'name' in layer&&layer.name.startsWith('swim-')?[layer.name.slice(5)]:[]);
    const hollow=['child','ring','white'];
    assert.deepEqual(walkers(4,1),hollow);
    assert.deepEqual([...swimming,...hollow].sort(),[...cast].sort());
    for(const t of [0,.12,.4,.58,.7,1]){
      assert.deepEqual(walkers(0,t),hollow);
      assert.deepEqual(walkers(1,t),hollow);
      assert.deepEqual(walkers(3,t),swimming);
    }
  }
});

test('Swimmers break the surface at their full size',()=>{
  for(const small of [true,false]){
    const sizes=new Map<string,number>();
    for(let n=65;n>=0;n--){
      for(const layer of picture.predict(4,n/100,small).art){
        if(!('name' in layer)||!layer.name.startsWith('swim-'))continue;
        if(!sizes.has(layer.name))sizes.set(layer.name,layer.w);
        assert.equal(layer.w,sizes.get(layer.name));
        assert.ok(layer.aboveWater!>0&&layer.aboveWater!<=1);
      }
    }
    assert.equal(sizes.size,4);
  }
});

test('Both road layouts preload every moving sprite, including the return direction',()=>{
  for(const small of [true,false]){
    const names=new Set(moving);
    for(let i=0;i<5;i++){
      for(const layer of picture.cost(i,1,small).art)if('name' in layer)names.add(layer.name);
    }
    for(let i=0;i<5;i++)for(let n=0;n<70;n++){
      for(const layer of picture.cost(i,n/100,small).art){
        if('name' in layer)assert.ok(names.has(layer.name),layer.name);
      }
    }
  }
});

test('The running window and output charge include only tokens already generated',()=>{
  for(const small of [true,false]){
    let previous=0;
    for(let n=0;n<=400;n++){
      const labels=picture.cost(3,n/400,small).labels.map(l=>l.text);
      const equation=labels.find(l=>l.includes(' + '))!;
      const generated=Number(equation.split(' ')[2].replace(',',''));
      const thinking=Number(labels.find(l=>l.endsWith(' thinking'))!.split(' ')[0]);
      assert.ok(generated>=previous);
      if(thinking<600)assert.equal(generated,thinking);
      assert.equal(equation,num(input)+' + '+num(generated)+' = '+num(input+generated));
      const charge=bill(prefix,thinking,input,generated-thinking);
      assert.ok(labels.includes('Write\n'+money(charge.write)));
      assert.ok(labels.includes(money(charge.sum)));
      previous=generated;
    }
    assert.equal(previous,1050);
  }
});

test('The phone bill keeps the same coin face and a proportional stack for every price',()=>{
  let scale=0;
  for(const beat of [0,1,3]){
    const {art,labels}=picture.cost(beat,1,true);
    const stacks=new Map<number,number[]>();
    for(const coin of art){
      if(!('name' in coin)||coin.name!=='fare')continue;
      const ratio=coin.w*780/(coin.h*1040);
      assert.ok(ratio>2&&ratio<3);
      if(!stacks.has(coin.x))stacks.set(coin.x,[]);
      stacks.get(coin.x)!.push(coin.y);
    }
    const amounts=labels.filter(l=>l.kind==='fare-line').map(l=>Number(l.text.split('$')[1]));
    assert.equal(stacks.size,amounts.length);
    for(const [i,ys] of [...stacks.values()].entries()){
      const height=Math.max(...ys)-Math.min(...ys);
      if(!scale)scale=height/amounts[i];
      assert.ok(scale>0&&Math.abs(height-scale*amounts[i])<.001);
    }
  }
});

test('The phone plough passes in front of the bill, clear of its total',()=>{
  for(const beat of [0,1,2]){
    for(let tick=0;tick<=120;tick++){
      const {art,labels}=picture.cost(beat,tick/200,true);
      const receipt=art.findIndex(item=>'name' in item&&item.name==='receipt');
      const truck=art.findIndex(item=>'name' in item&&['truck','turn','west'].includes(item.name));
      const light=art.find(item=>'name' in item&&item.name==='lantern');
      const total=labels.find(label=>label.kind.includes('fare-total'));
      assert.ok(receipt>=0&&truck>receipt);
      assert.ok(light&&'h' in light&&total&&light.y-light.h/2>total.y);
    }
  }
});
