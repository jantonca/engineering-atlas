import test from 'node:test';
import assert from 'node:assert/strict';
import {input,bill,prefix,num,money} from './budget.ts';
import {picture} from './picture.ts';
import {moving} from './snowcrew.ts';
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
