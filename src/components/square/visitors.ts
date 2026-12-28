import type { Draw, Plan } from './paint.ts';
import { ease } from './motion.ts';
import { stride } from './gather.ts';
import { paving } from './paving.ts';
import { slow, wet } from './counts.ts';

// The tour and the three-day example occupy different parts of the
// courtyard so that the comparison can show both months at once.
export function places(phone: boolean, rowStep = 3) {
  const {stones,cols} = paving(phone);
  const slowPlaces = Array.from({length:slow.misses},(_,i)=>{
    const col = phone ? 1 + (i%5)*2 : 2 + (i%10);
    const row = phone ? 5 + 2*Math.floor(i/5) : 4 + 2*Math.floor(i/10);
    return stones[col+row*cols];
  });
  const tour = Array.from({length:wet},(_,i)=>{
    const col = (phone ? 12 : 17) + (i%6)*(phone?1:2);
    const row = (phone ? 9 : 6) + Math.floor(i/6)*rowStep;
    return stones[col+row*cols];
  });
  return {slowPlaces,tour,solo: stones[Math.floor(stones.length/2)+Math.floor(cols/2)]};
}

type Stone = ReturnType<typeof places>['solo'];

// Plant each shoe using the same distance cycle as the opening. A
// wheelchair stays on its wheels throughout the crossing.
export function guest(draw: Draw, plan: Plan, id: number, stone: Stone, dx: number, dy: number, reverse: boolean) {
  const index = id % wet;
  const {x,y} = stone;
  const scale = stone.scale * 1.23;
  const k = scale * plan.group[index][2];
  const step = {x:x+dx,y:y+dy,dx:-dx,dy:-dy,w:80*k};
  const u = step.x, v = step.y;
  draw('shadow',u,v,k);
  draw('reflection'+index,u,v,scale,.48);
  if ((dx || dy) && index !== 15) {
    const phase = Math.hypot(dx,dy)/(48*k);
    const flip = stride(draw,{ ...step,phase:-phase,moving:true },reverse,1);
    draw('coat'+index,u,v-Math.cos(phase*4*Math.PI)*k,scale,1,flip);
  } else draw('soaked'+index,u,v,scale);
}

export function dry(draw: Draw, id: number, x: number, y: number, s: number,
  dx: number, dy: number, reverse: boolean, height = 1, arriving = false, opening?: number) {
  const spread = opening ?? 1;
  const distance = Math.hypot(dx,dy);
  const phase = (arriving ? -distance : distance) / (48*s);
  const bob = Math.cos(phase * 4*Math.PI)*s;
  draw('shadow',x,y,s);
  if (spread) draw('echo'+id%5,x,y,s,.65*spread);
  const facing = stride(draw,{x,y,w:s*80,phase,dx,dy,moving:distance>0},reverse,height,opening===undefined ? 5 : 0);
  draw('cross'+id%11,x,y-bob,s,1,distance ? facing : id%2 ? 1 : -1,height);
  const canopy = spread === 1 ? 'open'+id%12 : 'unfold'+id%12+'-'+Math.floor(10*spread);
  draw(canopy,x+s*((id%3-1)*4+14*(1-spread)),y-bob-(55+5*spread)*s*height,s,1,1,height);
}

export function enter(draw: Draw, plan: Plan, stones: Stone[], t: number, reverse: boolean) {
  stones.forEach((stone,i)=>{
    const delay = i%6*.036 + i*.002;
    const out = 1-ease(t,delay,.43+delay);
    guest(draw,plan,i,stone,0,(1420-stone.y)*out,reverse);
  });
}
