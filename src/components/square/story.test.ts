import {test} from 'node:test';
import assert from 'node:assert/strict';
import {checkedTaps,quick,spans,wet} from './counts.ts';
import {departures,signal,tap,type Stamp,traceStarts,incidentStarts} from './trace.ts';
import {story,type Story} from './storyboard.ts';
import {returningTour} from './clearing.ts';
import {group,wave} from './response.ts';
import plan from './plates/plan.json' with {type:'json'};

test('the four sequential spans explain the good tap',()=>{
  assert.deepEqual(spans.map(s=>s.name),['Page','Server','Rack','Lock']);
  assert.deepEqual(spans.map(s=>s.seconds),[.1,.3,3.4,.2]);
  assert.equal(spans.reduce((sum,s)=>sum+s.seconds,0),quick);
  assert.equal(quick,4);
  assert.equal(checkedTaps,12);
  for(const [i,t] of departures.entries()){
    assert.equal(signal(t-.0001).left.filter(Boolean).length,i);
    assert.equal(signal(t).left.filter(Boolean).length,i+1);
  }
});

const heights=plan.group.map(a=>a[2]);
for(const small of [false,true]){
  const mode=small?'phone':'desktop';
  const record=(kind:Story,p:number,reverse=false)=>{
    const marks:Parameters<Stamp>[]=[];
    story(kind,small,heights)((...args)=>{if((args[4]??1)>0)marks.push(args)},p,reverse);
    return marks;
  };
  const count=(kind:Story,p:number,re:RegExp)=>record(kind,p).filter(([key])=>re.test(key)).length;
  test(mode+' keeps a failed tap on the page',()=>{
    for(let i=0;i<=100;i++){
      const names:string[]=[];
      tap(key=>names.push(key),small,i/100,true,true);
      assert.ok(names.includes('chat'));
      assert.equal(names.includes('stopped'),i>=11);
      assert.ok(!names.some(name=>['litWindow','glimmer','spark','beam','unlocked'].includes(name)));
      assert.deepEqual(signal(i/100,true).lit.slice(1),[false,false,false]);
    }
    assert.equal(count('trace',.31,/^unlocked$/),1);
    assert.equal(count('trace',.51,/^stopped$/),1);
    assert.equal(count('incident',.654,/^unlocked$/),1);
  });
  test(mode+' hands over the same 24 lights, then opens 24 umbrellas from the rack outwards',()=>{
    const handoff=record('trace',1);
    assert.deepEqual(handoff,record('incident',0));
    const lights=handoff.filter(([key])=>key.startsWith('phoneLight'));
    assert.equal(new Set(lights.map(([key])=>key)).size,wet);
    assert.equal(new Set(lights.map(([,x,y])=>x+','+y)).size,wet);
    const people=group(small).sort((a,b)=>a.rank-b.rank);
    assert.equal(people.length,24);
    for(let i=1;i<people.length;i++){
      assert.ok(people[i-1].distance<=people[i].distance);
      assert.ok(wave(.43,i-1)>=wave(.43,i));
    }
    assert.equal(count('incident',.16,/^open/),0);
    const half=count('incident',.25,/^open/);
    assert.ok(half>0&&half<wet);
    assert.equal(count('incident',.345,/^open/),24);
    assert.equal(count('incident',.74,/^open/),12);
    assert.equal(count('incident',.99,/^open|^rain/),0);
  });
  test(mode+' hands out one folded umbrella per person and never runs out',()=>{
    for(let i=0;i<=100;i++){
      const frame=record('incident',incidentStarts[1]+(incidentStarts[2]-incidentStarts[1])*i/100);
      const stock=frame.filter(([name])=>name==='folded');
      const issued=frame.filter(([name])=>/^(unfold|open)/.test(name));
      assert.equal(stock.length+issued.length,27);
      assert.ok(stock.length>=3);
      assert.equal(issued.length,group(small).filter(p=>wave(i/100,p.rank)>0).length);
    }
  });
  test(mode+' refills and secures the same rack before the automatic test',()=>{
    const start=incidentStarts[3],duration=incidentStarts[4]-start;
    const frame=(t:number)=>record('incident',start+duration*t);
    const rack=(t:number)=>{
      const marks=frame(t);
      const cabinet=marks.findIndex(([key])=>key==='cabinet');
      assert.ok(cabinet>=0);
      const [,x,y,k=1]=marks[cabinet];
      const slots=marks.slice(cabinet+1).filter(([key,,v])=>
        (key==='folded'||key==='borrow')&&v<y);
      return slots.map(([,u,v])=>[Math.round((u-x)/k),Math.round((v-y)/k)].join(',')).sort();
    };
    const stocked=rack(.23);
    assert.equal(rack(.02).length,3);
    assert.equal(new Set(stocked).size,12);
    assert.deepEqual(rack(.30),stocked);
    assert.deepEqual(rack(.76),stocked);
    for(let i=0;i<=25;i++){
      assert.equal(frame(i/100).filter(([key])=>key==='folded').length,12);
      assert.ok(!frame(i/100).some(([key])=>['touch','spark','unlocked'].includes(key)));
    }
    const gate=(t:number)=>frame(t).find(([key])=>key==='gate')!;
    assert.ok(gate(.04)[9]!<0);
    assert.equal(Math.abs(gate(.23)[9]!),0);
    const keyHeight=(t:number)=>frame(t).find(([key])=>key==='turnKey')![6]!;
    assert.ok(keyHeight(.235)<keyHeight(.19));
    assert.ok(frame(.36).some(([key])=>key==='spark'));
  });
  test(mode+' keeps each visitor on their feet until the umbrellas are back',()=>{
    for(let i=0;i<=60;i++){
      const marks=record('incident',.7+.3*i/60);
      const bodies=marks.filter(([key])=>/^(turn|stroll)\d/.test(key));
      const returning=marks.filter(([key])=>key.startsWith('home')&&key!=='home15');
      const legs=marks.filter(([key])=>/^(legs|step)/.test(key));
      assert.equal(bodies.length,checkedTaps);
      bodies.push(...returning);
      assert.deepEqual(bodies.map(m=>m.slice(1,3)),legs.map(m=>m.slice(1,3)));
      legs.forEach((m,j)=>assert.ok(Math.abs(m[3]!-bodies[j][3]!)<1e-10));
    }
  });
  test(mode+' separates the two phones and brings the tour back after the check',()=>{
    const report=record('trace',.73).map(([key])=>key);
    assert.ok(report.includes('onCall')&&report.includes('cuff')&&!report.includes('chat'));
    assert.ok(report.includes('uniform')&&!report.includes('sleeve')&&!report.includes('thumb'));
    for(let i=0;i<100;i++){
      const frame=record('incident',.39+.11*i/100).map(([key])=>key);
      assert.ok(!(frame.includes('plaza')&&frame.includes('street')));
    }
    assert.equal(count('incident',.48,/^chat$/),1);
    assert.ok(incidentStarts[4]-incidentStarts[3]>=.3);
    const end=record('incident',1).map(([key])=>key);
    assert.equal(new Set(returningTour).size,8);
    for(const id of [15,22,21,11,16,18,...returningTour])assert.ok(end.includes('home'+id));
    const check=record('incident',.76).map(([key])=>key);
    assert.ok(check.findLastIndex(key=>key.startsWith('echo'))<check.findIndex(key=>key.startsWith('rail')));
  });
  for(const kind of ['trace','incident'] as const){
    test(mode+' '+kind+' retraces the same picture on reverse scroll',()=>{
      // Only gait and facing change when walking in the opposite direction.
      const positions=(p:number,reverse:boolean)=>record(kind,p,reverse).map(([key,x,y,k,a,,h,angle,clip,shear])=>
        [key.replace(/^(legs|step).*/, 'stride'),x,y,k,a,h,angle,clip,shear]);
      for(let i=0;i<=160;i++)assert.deepEqual(positions(i/160,false),positions(i/160,true));
      const starts=kind==='trace'?traceStarts:incidentStarts;
      starts.forEach((s,i)=>{
        const p=s+((starts[i+1]??1)-s)*.85;
        assert.deepEqual(record(kind,p),record(kind,p,true));
      });
    });
  }
}
