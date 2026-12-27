import { ease } from './motion.ts';
import { alertTime, arrival } from './sequence.ts';
import { frame } from './paving.ts';
import { dry, guest, places } from './visitors.ts';
import type { Plan } from './paint.ts';
import type { Paint } from './target.ts';

export function onCall(plan: Plan, phone: boolean): Paint {
  const view = frame(phone);
  const {w,h} = view;
  const {slowPlaces,tour,solo} = places(phone);
  solo.scale *= 1.44;
  return (draw,project,p,reverse)=>{
    const {beat,t} = alertTime(p);
    const {progress,ringing,vibration} = arrival(beat,t);
    const pull = beat === 0 ? ease(t,0,.14) : 1;
    const top = h - (phone ? 341 : 207)*pull;
    project({...view,h:h*h/top});
    draw('court',0,0);
    if (beat === 0) {
      // A moving shaft of light crosses the same paving on each day.
      const sun = progress*3 % 1;
      draw('cloud',0,0,1,.035+.42*Math.sin(Math.PI*sun)**2,1,h/670);
      draw('sun',sun*(w+940)-470,0,1,.8,1,h/670);
    }
    if (beat === 3) draw('cloud',0,0,1,.51,1,h/670);

    const leave = ease(t,0,.132);
    const depart = (stones: typeof tour) => {
      if (leave < 1) stones.forEach((s,i)=>guest(draw,plan,i,s,0,(h+110-s.y)*leave,!reverse));
    };
    if (beat === 0 || beat === 3) depart(tour);
    if (beat === 1 || beat === 3) depart(slowPlaces);
    if (beat === 4) depart([solo]);

    const enter = (stones: typeof tour, step: number) => {
      stones.forEach((s,i)=>{
        if (step <= i) return;
        const remaining = 1-ease(step-i,0,1);
        guest(draw,plan,i,s,-27*remaining,12*remaining,reverse);
      });
    };
    if (!beat) enter(slowPlaces,progress*slowPlaces.length);
    if (beat === 1 || beat === 4) enter(tour,progress*tour.length);
    if (beat === 2) {
      enter(tour,tour.length);
      enter(slowPlaces,progress*slowPlaces.length);
    }
    if (beat === 3) enter([solo],progress);
    if (beat === 4 && t > .43) {
      for (let i=0;i<6;i++) {
        const u = ease(t,.43+i*.011,.585+i*.011);
        const x = (phone ? 140:210)+(i%3)*(phone?68:76);
        const y = h*(.43+.112*Math.floor(i/3));
        dry(draw,12+i,x-w*(1-u),y,.66,w*(u-1),0,reverse,1.24,true);
      }
    }

    project(view);
    if (pull === 0) return;
    // Only the strips beside the two drains carry running water.
    draw('glass',0,0,1,pull);
    for (let j=0;j<12;j++) {
      const drop = (p*(2.3+j*.17)+j*.27)%1;
      draw('stream',j%2?w-19-j%7:19+j%7,drop*top,1,pull);
    }
    draw('ledge',0,top);
    const y = top+(phone?177:108);
    const scale = phone?.8:1;
    const tray = w*(phone?.731:.65);
    draw('tray',tray,y,scale);
    if ((!beat && t>.55) || (beat === 1 && t < .12)) {
      const out = beat ? ease(t,0,.12) : 1-ease(t,.55,.66);
      draw('ticket',tray+.15*w*out,y+out*357,scale);
    }
    draw('lip',tray,y,scale);
    draw(ringing?'call':'silent',w*(phone?.25:.34)+vibration,y,scale);
  };
}
