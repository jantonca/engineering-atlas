import assert from 'node:assert/strict';
import test from 'node:test';
import {before,batched,confirmation,far,family,phone,record,routes,tablet,duration} from './network.ts';
import {picture} from './decisions.ts';
import {chevron,pattern,outfit,jobs,starts,type Decision} from './morning.ts';
import {view} from './views.ts';

function frame(name:Decision,beat:number,t=1,small=false){
  const tiles:string[]=[];
  const labels=picture(name,beat,t,view(small),id=>tiles.push(id)).map(l=>l.text);
  return {tiles,labels};
}

test('Only a keyed request has a cloth sample',()=>{
  for(const beat of [0,1,2]){
    const {tiles}=frame('retry',beat);
    assert.ok(tiles.includes('inkBalloon'));
    assert.ok(!tiles.includes('sample'));
  }
  assert.ok(frame('retry',3).tiles.includes('sample'));
});

test('The couple waits through No reply and boards only the first balloon after retrying',()=>{
  for(const small of [false,true]){
    const comparison=frame('retry',1,1,small);
    assert.equal(comparison.tiles.filter(id=>id==='inkBalloon').length,1);
    assert.ok(comparison.labels.includes('No booking'));
    for(const beat of [0,1,2,3,4,3,2,1,0]){
      const {tiles}=frame('retry',beat,1,small);
      const boarded=beat===2||beat===3;
      const baskets=tiles.filter(id=>id==='empty'||id==='aboard');
      const expected=[['empty'],['empty'],['aboard','empty'],['aboard'],[]];
      assert.deepEqual(baskets,expected[beat]);
      assert.equal(tiles.includes('woman4'),!boarded);
      assert.equal(tiles.includes('man'),!boarded);
      if(boarded)assert.ok(!frame('retry',beat,.3,small).tiles.includes('aboard'));
    }
  }
});

test('Every ready balloon has passengers. Only the chevron gets the green hat.',()=>{
  const ready=frame('queue',2).tiles.filter(id=>id==='aboard'||id.startsWith('pair'));
  assert.equal(ready[chevron],'aboard');
  jobs.forEach((_,i)=>assert.equal(outfit(pattern(i))===0,i===chevron));
  for(const shot of [frame('queue',2),frame('queue',3,0),frame('queue',3)]){
    const baskets=shot.tiles.filter(id=>id==='aboard'||id.startsWith('pair'));
    assert.equal(baskets.length,jobs.length);
    assert.equal(baskets.filter(id=>id==='aboard').length,1);
    assert.equal(new Set(baskets).size,6);
    assert.ok(!shot.tiles.includes('empty'));
  }
});

test('The repair crew uses striped cloth, never the booking key',()=>{
  for(const t of [0,.25,.48,1]){
    const {tiles}=frame('queue',4,t);
    assert.ok(!tiles.includes('bigRoll')&&!tiles.includes('sample'));
    assert.ok(tiles.includes(t===1?'patch':'bundle3'));
  }
});

test('Each screen has its own projection of the booking',()=>{
  assert.deepEqual([record,phone,tablet,family].map(a=>a.length),[28,4,7,3]);
  for(const fields of [phone,tablet,family])assert.ok(fields.every(field=>record.includes(field)));
  assert.deepEqual(frame('contract',1).labels,['28 fields','28 fields']);
  assert.deepEqual([before,batched],[13,2]);
  assert.equal(frame('contract',4).tiles.filter(id=>id==='pilotHead').length,jobs.length);
});

test('The three parallel calls share one clock until the last reply',()=>{
  for(const small of [false,true]){
    for(const [t,time,returned] of [[0,0,0],[.255,200,0],[.4,313,1],[.46,360,2],[.51,400,3],[1,400,3]]){
      const camera=view(small);
      let arrivals=0;
      const labels=picture('composition',0,t,camera,(id,_x,y)=>{
        // Parcels drop below the phone's connection only after arrival.
        if(id==='parcel'&&y>=camera.h*(small?.682:.628))arrivals++;
      }).map(l=>l.text);
      assert.deepEqual(labels.filter(text=>text.endsWith(' ms')),[time+' ms']);
      assert.equal(arrivals,returned);
      assert.equal(labels.includes('Booked ✓'),returned===3);
    }
  }
});

test('Optional wind can time out. Missing payment confirmation stays unknown.',()=>{
  assert.deepEqual(confirmation(2).slice(1),['Wind: not available','Booked ✓']);
  const text=frame('composition',3).labels.join(' ').replaceAll('\n',' ');
  assert.match(text,/Checking payment/);
  assert.doesNotMatch(text,/booked|failed/i);
});

test('Sequential trips produce the displayed network times. A combined read still does local work.',()=>{
  for(const small of [true,false]){
    assert.deepEqual(frame('placement',0,1,small).labels,[
      ...(small?['Flight?','Album?','Photos?']:['Which flight?','Which album?','Which photos?']),
      'That evening, back home.',
    ]);
    assert.deepEqual(frame('placement',4,1,small).labels,['12 patterns · 10 ms','Refund status · 290 ms']);
  }
  assert.deepEqual(routes.map(duration),[850,850,310,320,10]);
  assert.deepEqual(routes.map(r=>r.filter(n=>n===far).length),[3,3,1,1,0]);
  for(const beat of [1,2,3])assert.ok(frame('placement',beat).labels.some(l=>l.endsWith(duration(routes[beat])+' ms')));
});

test('Each key picture holds by 70% and survives a reverse pass',()=>{
  for(const small of [false,true]){
    for(const name of Object.keys(starts) as Decision[])for(const beat of starts[name].keys()){
      const middle=frame(name,beat,.5,small);
      const early=frame(name,beat,.425,small);
      const finish=frame(name,beat,1,small);
      assert.deepEqual(frame(name,beat,.7,small),finish,name+' '+beat);
      assert.deepEqual(frame(name,beat,.5,small),middle);
      assert.deepEqual(frame(name,beat,.425,small),early);
    }
  }
});
