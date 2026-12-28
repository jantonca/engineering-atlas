import { ease } from './motion.ts';
import { alertTime, arrival } from './sequence.ts';
import { camera } from './gather.ts';
import { frame } from './paving.ts';
import { dry, guest, places } from './visitors.ts';
import type { Plan } from './paint.ts';
import type { Paint } from './target.ts';

export function onCall(plan: Plan, phone: boolean): Paint {
  const view = frame(phone);
  const {w,h} = view;
  const {slowPlaces,tour,solo} = places(phone);
  const repaired = places(phone,2).tour;
  const shower = phone ? {x:350,y:352,w:365,h:606} : {x:450,y:135,w:820,h:477};
  const repair = phone ? {x:343,y:354,w:372,h:646} : {x:402,y:115,w:865,h:544};
  solo.scale *= 1.44;
  return (draw,project,p,reverse)=>{
    const {beat,t} = alertTime(p);
    const {progress,ringing,vibration} = arrival(beat,t);
    const pull = beat === 0 ? ease(t,0,.14) : 1;
    const top = h - (phone ? 341 : 207)*pull;
    // Project only the courtyard. The glass, sill and phone never travel
    // with the lens. Retrace the descent when comparing the two months.
    const close = beat === 2 ? 1-ease(t,0,.35)
      : beat === 1 || beat === 4 ? ease(t,.025,.31) : 0;
    const lens = camera({...view,h:h*h/top},beat===4?repair:shower,close);
    project(lens);
    draw('court',0,0);
    if (close) draw('detailCourt',0,0,1,close);
    if (beat === 0) {
      // A moving shaft of light crosses the same paving on each day.
      const sun = progress*3 % 1;
      draw('cloud',0,0,1,.035+.42*Math.sin(Math.PI*sun)**2,1,h/670);
      draw('sun',sun*(w+940)-470,0,1,.8,1,h/670);
    }
    const clearing = beat === 4 ? ease(t,.43,.68) : 0;
    const cloud = beat === 1 ? .035+.42*ease(t,0,.16)
      : beat === 2 ? .455*(1-ease(t,0,.32))
      : beat === 3 ? .51*ease(t,0,.16)
      : beat === 4 ? .51-.43*clearing : 0;
    if (cloud) draw('cloud',0,0,1,cloud,1,h/670);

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
    if (beat === 1) enter(tour,progress*tour.length);
    if (beat === 4) enter(repaired,progress*repaired.length);
    if (beat === 2) {
      enter(tour,tour.length);
      enter(slowPlaces,progress*slowPlaces.length);
    }
    if (beat === 3) enter([solo],progress);
    if (beat === 4 && t > .35) {
      for (let i=0;i<6;i++) {
        const start = .35+i*.016;
        if (t <= start) continue;
        const x = (phone ? 398:475)+i*(phone?52:84);
        const y = (phone ? 796:466)-i*6+(i%2)*15;
        const dy = (1-ease(t,start,start+.126))*172;
        const spread = ease(t,start+.09,start+.213);
        dry(draw,12+i,x,y+dy,phone?.65:.95,0,-dy,reverse,phone?1:1.12,true,spread);
      }
    }

    project(view);
    if (pull === 0) return;
    // Two depths of wind-driven rain, behind the stationary window.
    const rain = beat === 1 ? ease(t,0,.12)*(1-ease(t,.968,1))
      : beat === 4 ? ease(t,0,.12)*(1-.85*clearing) : 0;
    if (rain) {
      for (const k of [1,1.68]) {
        const tile = 512*k;
        const fall = t*tile*4.5;
        for (let x=-fall*.34%tile;x<w;x+=tile)
          for (let y=fall%tile-tile;y<top;y+=tile)
            draw('rain',x,y,k,rain*(k===1?.92:.72));
      }
    }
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
