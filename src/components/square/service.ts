import { ease } from './motion.ts';
import type { Stamp } from './trace.ts';

// The same three rails and hinged gate appear at the handout, the refill
// and the return. Coordinates are relative to the lock end of the cabinet.
export const railScale=1.68;
export const spares=[1,4,7];
export const returnSlots=[2,6];

export function cabinet(draw:Stamp,x:number,y:number,k:number){
  for(const row of [2,1])draw('rail9',x-row*19*k,y-row*31*k,railScale*k);
  draw('cabinet',x,y,k);
}

export function gate(draw:Stamp,x:number,y:number,k:number,open:number){
  const run=Math.cos(open*1.36),depth=Math.sin(open*1.36);
  draw('gate',x+406*k,y-113*k,run*k,1,1,1/run,0,1,-depth*.122/run);
  draw('gatePost',x+406*k*(1-run),y+depth*49.53*k,k);
}

// Refill from back to front. The two vacant front slots are filled by
// visitors returning their umbrellas when the rain stops.
const deliveries=[[0,1],[2,1],[4,1],[6,1],[8,1],[0,0],[3,0],[5,0],[8,0]];
export const testSlot=4;
export function stock(draw:Stamp,x:number,y:number,k:number,t=1,testing=false){
  const s=railScale*k;
  for(const slot of spares){
    if(testing && slot===testSlot)continue;
    const u=(14+27*slot)*s;
    draw('folded',x+u,y-.28*u,s);
  }
  for(const [i,[slot,row]] of deliveries.entries()){
    const u=(14+27*slot)*railScale;
    const start=.035+.008*i;
    const f=ease(t,start,start+.055);
    const a=(-119+23+45*i)*(1-f)+(u-row*19)*f;
    const b=167*(1-f)-(.28*u+row*31)*f-Math.sin(f*Math.PI)*118;
    draw('folded',x+a*k,y+b*k,s);
  }
}

export function refill(draw:Stamp,small:boolean,t:number){
  const [x,y,k]=small?[151,487,.59]:[678,436,1.36];
  const woman=k*.69;
  const turn=ease(t,.202,.232);
  draw('plaza',0,0);
  cabinet(draw,x,y,k);
  draw('trolley',x-k*119,y+k*179,k);
  stock(draw,x,y,k,t);
  gate(draw,x,y,k,1-ease(t,.154,.202));
  draw('inform',x-277*woman,y-98*k+197*woman,woman);
  // The bow turns edge-on about the shaft, which stays in her hand.
  draw('turnKey',x,y-98*k,woman,1,1,1-.78*turn);
}
