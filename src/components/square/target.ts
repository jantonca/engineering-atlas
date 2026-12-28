import { target, tester } from './counts.ts';
import { ease } from './motion.ts';
import { camera, closeView, stride } from './gather.ts';
import { wide, stand, finish, type Draw, type Plan } from './paint.ts';
import { testSlot } from './routes.ts';
import { slotAt } from './pickup.ts';
import { frame } from './paving.ts';
import { budgetTime, wait } from './sequence.ts';
import { dry, enter, guest, places } from './visitors.ts';

export type Paint = (draw: Draw, project: (view: typeof wide) => void, progress: number, reverse: boolean) => void;

function example(draw: Draw, rail: number[], beat: number, t: number, phone: boolean, reverse: boolean, exit = 0) {
  const height = phone ? 1 : 1.16;
  const { start, end } = wait(beat,t);
  const slot = slotAt(rail, beat ? 6 : 2, 1);
  const pull = ease(t,end-.045,end);
  const spread = ease(t,end,end+.042);
  const leave = beat ? exit : ease(t,.46,.65);
  const approach = 1-ease(t,beat?0:.035,start-.012);
  const dx = (beat ? 274 : -212)*approach - leave*(beat ? 274 : 67);
  const x = slot.x+16+dx, y = slot.y+25+Math.abs(dx)*.36;
  const id = beat ? tester : 1;
  const s = beat ? .63 : .72;
  const k = s*(beat?1.12:.94);
  const dir = beat || leave ? -1 : 1;
  const phase = dir*dx*1.063/(48*k);
  draw('shadow',x,y,k);
  draw('reflection'+id,x,y,s,.54);
  if (spread) draw('echo'+(beat?4:2),x,y,k,.64*spread);
  if (dx) {
    const facing = stride(draw,{x,y,w:80*k,dx:dir,dy:Math.sign(dx)*.36*dir,moving:!!approach||leave<1,phase},reverse,height);
    draw('coat'+id,x,y-k*Math.cos(phase*4*Math.PI),s,1,facing,height);
  } else {
    const tap = Math.sin(ease(t,start-.01,start+.04)*Math.PI);
    draw((beat && t > .32 ? 'soaked':'guest')+id,x,y,s,1,1,height-.075*tap);
    if (beat) draw('soak',x,y,s,ease(t,.15,.46),1,height);
  }
  if (pull && !spread) draw('folded',slot.x+7*pull,slot.y+10*pull-13*Math.sin(Math.PI*pull),slot.s);
  if (spread) {
    const key = beat ? 4 : 2;
    const name = spread === 1 ? 'open'+key : 'unfold'+key+'-'+Math.floor(spread*10);
    draw(name,x-12+spread*10,y-(34+7*spread)*height,k,1,1,height);
  }
}

function hundred(phone: boolean) {
  return Array.from({length:target}, (_,i)=>{
    const columns = phone ? 11 : 13;
    const row = Math.floor(i/columns), col = i%columns;
    return {
      x: (phone ? 44 : 364) + col*(phone?55:60) + 14*(row%2)+Math.sin(i*89)*7,
      y: (phone ? 216 : 273) + row*(phone?35:61) - col*(phone?1.4:4) + 8*Math.sin(col*.64+row*.35) + Math.cos(i*57)*8,
      s: (phone?.49:.62) + row*.009 + .055*Math.sin(i*38),
    };
  }).sort((a,b)=>a.y-b.y);
}

export function promiseScene(plan: Plan, phone: boolean): Paint {
  const close = closeView(phone);
  const rise = phone ? {x:0,y:0,w:670,h:1130} : wide;
  const view = frame(phone);
  const height = phone ? 1 : 1.16;
  const rail = plan.racks[1];
  const last = slotAt(rail,testSlot,1);
  const crowd = hundred(phone);
  const {tour} = places(phone);
  return (draw,project,p,reverse) => {
    const {beat,t} = budgetTime(p);
    if (beat < 4 && (beat !== 3 || t < .64)) {
      const zoom = beat === 2 ? ease(t,.17,.61) : beat > 2 ? 1 : 0;
      const lens = camera(close,rise,zoom);
      project(lens);
      if (phone && zoom) draw('square',0,-740);
      draw('wet',0,0);
      for (let y=lens.y;y<lens.y+lens.h;y+=256)
        for (let x=lens.x;x<lens.x+lens.w;x+=512) draw('rings',x,y,1,.55);
      const released = beat > 0 || t > wait(0,0).end-.045;
      const second = beat > 1 || (beat === 1 && t > wait(1,0).end-.045);
      stand(draw,rail,1,1,1,finish,[testSlot, released ? 2 : -1, second ? 6 : -1]);
      // The visitor from the two-browser test leaves before the next tap.
      if (!beat && t < .19) {
        const d = ease(t,0,.19)*290;
        const x = last.x+20+d,y = last.y+23+d*.18;
        draw('shadow',x,y,.68);
        draw('echo2',x,y,55/80,.69);
        if (!d) draw('soaked'+tester,x,y,55/89.6,1,1,height);
        else {
          const flip = stride(draw,{x,y,dx:1,dy:.18,w:55,moving:true,phase:d/33},reverse,height);
          draw('tester',x,y,55/89.6,1,-flip,height);
        }
        draw('open2',x-2,y-40*height,55/80,1,1,height);
      }
      if (beat === 1 && t < .13) {
        const start = slotAt(rail,2,1);
        const d = 172*ease(t,0,.13);
        dry(draw,2,start.x-51-d,start.y+49+d*.36,.68,-d,d*.36,reverse,height);
      }
      const exit = beat < 3 ? 0 : ease(t,0,.48);
      // The late tap is a miss, even under a canopy. Clear the rack
      // before pulling back to a separate sample of a hundred taps.
      if (beat < 2) example(draw,rail,beat,t,phone,reverse);
      if (beat === 2 && t < .145) example(draw,rail,1,1,phone,reverse,ease(t,0,.145));
      if (zoom && exit < 1) {
        for (const [i,a] of crowd.entries()) {
          const away = (1-zoom)*(phone ? -900+a.y*.35 : 1030+a.x*.32);
          const dx = phone ? 0 : away+exit*1200;
          const dy = phone ? away-exit*840 : -exit*65;
          dry(draw,i,a.x+dx,a.y+dy,a.s,(exit?1:-1)*dx,(exit?1:-1)*dy,reverse,height,!exit);
        }
        const x = phone ? 523 : 809, y = phone ? 818 : 880;
        const offset = (1-zoom)*420 + exit*650;
        guest(draw,plan,21,{x,y,col:0,row:0,scale:1.06},0,offset,exit? !reverse : reverse);
      }
      for (let y=lens.y;y<lens.y+lens.h;y+=512)
        for (let x=lens.x;x<lens.x+lens.w;x+=512) draw('rain',x,y,1,.73);
      if (beat < 3) return;
    }
    project(view);
    draw('court',0,0,1,beat === 3 ? ease(t,.35,.64):1);
    if (beat === 4) enter(draw,plan,tour,t,reverse);
  };
}
