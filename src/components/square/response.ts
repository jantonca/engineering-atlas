import { wet } from './counts.ts';
import { ease } from './motion.ts';
import { rng } from './art/brush.js';
import { rain, mix, type Stamp } from './trace.ts';

// The phone has room for pairs and a wider gap around the wheelchair.
// These are feet, in depth order, not copies of the desktop positions.
const mobile = [
  [54,191],[116,168],[213,188],[267,154],[335,172],
  [83,263],[145,248],[236,268],[307,240],
  [37,340],[111,343],[175,303],[262,350],[349,324],
  [68,413],[149,409],[214,367],[298,413],[359,408],
  [45,490],[118,486],[201,483],[272,502],[337,483],
];
export function group(small:boolean) {
  const r=rng(822);
  const people=Array.from({length:wet},(_,i)=>{
    const row=Math.floor(i/6),j=i%6;
    const x=small?mobile[i][0]:[480,681,813,796][row]+j*[158,143,121,123][row]+r(-12,12)
      +[12,-18,-20,30,-14,0,-13,-39,-46,-15,-35,-9,0,-9,-9,8,6,-5,-14,-24,-16,14,7,-12][i];
    const y=small?mobile[i][1]:186+row*151-j*7+r(-12,16)
      +[33,9,41,27,3,34,30,3,10,39,17,14,27,-10,29,3,22,-7,11,-12,19,-2,35,-8][i];
    const k=small?.564+y*.00047+r(-.035,.026):1.27+row*.074+r(-.07,.06);
    const distance=Math.hypot(x-(small?190:520),y-(small?680:546));
    return {x,y,i,k,distance,rank:0};
  });
  people.sort((a,b)=>a.distance-b.distance).forEach((a,i)=>a.rank=i);
  return people.sort((a,b)=>a.y-b.y);
}

const opening = (rank:number)=>.175+.369*rank/(wet-1);
export function wave(t:number,rank:number) {
  const at=opening(rank);
  return ease(t,at,at+.134);
}

export function response(small:boolean,heights:number[]) {
  const people=group(small);
  const team=small?[[46,604,.74],[169,609,.86]]:[[96,280,1.36],[282,256,1.43]];
  const rack=small?{x:186,y:719,k:.416}:{x:369,y:588,k:.85};
  const woman=small?.296:.59;
  // Three rows of nine. Each track feeds the next umbrella forward
  // when the one in front leaves. Three spares stay evenly spaced.
  const ranked=people.slice().sort((a,b)=>a.rank-b.rank);
  const stock=Array.from({length:27},(_,rank)=>{
    const column=[0,2,3,5,6,8,1,4,7][rank%9];
    const scale=1.68*rack.k, u=(14+column*27)*scale;
    return {x:rack.x+u,y:rack.y-.28*u,scale,person:ranked[rank]};
  });
  const take=(rank:number)=>opening(rank)-.093;
  return (draw:Stamp,staff:number,t:number,progress:number,lights=1,reverse=false)=>{
    draw('plaza',0,0);
    const {x,y,k}=rack;
    for(const p of people){
      const opened=wave(t,p.rank);
      draw('shadow',p.x,p.y,p.k);
      draw('shadow',p.x,p.y+17*p.k,p.k,.36,1,3);
      if(opened)draw('echo'+p.i%5,p.x,p.y,p.k,opened*.6);
    }
    for(const row of [2,1])draw('rail9',x-row*19*k,y-row*31*k,1.68*k);
    draw('cabinet',x,y,k);
    for(let i=stock.length-1;i>=0;i--){
      const slot=stock[i];
      if(slot.person && t>take(i))continue;
      let depth=0;
      for(let ahead=i-9;ahead>=0;ahead-=9)depth+=1-ease(t,take(ahead),take(ahead)+.05);
      draw('folded',slot.x-19*k*depth,slot.y-31*k*depth,slot.scale);
    }
    const door=ease(t,.05,.233);
    const theta=door*1.36;
    // The free end swings out into the square around the far hinge.
    const run=Math.cos(theta), depth=Math.sin(theta);
    draw('gate',x+406*k,y-113*k,run*k,1,1,1/run,0,1,-depth*.122/run);
    draw('gatePost',x+406*k*(1-run),y+depth*49.53*k,k);
    for(const p of people){
      const {i,x,y,k,rank}=p;
      const opened=wave(t,rank);
      const u=k*heights[i];
      draw(opened>.35?'guest'+i:'holding'+i,x,y,k);
      if(opened===0)draw('phoneLight'+i,x,y,k,lights*(1-ease(staff,.48,.88)));
      if(opened>0) {
        const canopy=opened===1?'open'+i%12:'unfold'+i%12+'-'+Math.floor(opened*10);
        draw(canopy,x+k*(3+12*(1-opened)),y-u*((i===15?51:62)-9*(1-opened)),k);
      }
    }
    // Lift each umbrella clear of the gate, then pass it to the exact
    // hand where the first frame of the opening canopy will be drawn.
    for(const slot of stock){
      const p=slot.person;
      if(!p)continue;
      const at=opening(p.rank);
      if(t<=take(p.rank)||t>at)continue;
      const travel=ease(t,take(p.rank),at);
      const u=p.x+15*p.k, v=p.y-(p.i===15?42:53)*p.k*heights[p.i]+46*p.k;
      draw('folded',mix(slot.x,u,travel),mix(slot.y,v,travel)-Math.sin(travel*Math.PI)*94*k,
        mix(slot.scale,p.k,travel));
    }
    const facing=reverse?-1:1;
    team.forEach(([u,v,s],i)=>{
      const walk=1-ease(staff,i*.082,.447+i*.09);
      const dx=-walk*(u+105*s);
      draw('shadow',u+dx,v,s*1.65);
      if(walk){
        draw('legs0-'+Math.round((1+dx/(74*s)%1)*20)%20,u+dx,v,1.39*s,1,facing);
        draw(i?'walkingRepair':'walkingLead',u+dx,v,s,1,facing);
      }else draw(i?'repairer':'lead',u,v,s);
    });
    const toKey=ease(t,0,.079);
    const dx=(1-ease(staff,.14,.606))*(x+200*woman);
    const ax=x-277*woman-dx-19*woman*(1-toKey),ay=y-98*k+197*woman;
    if(dx){
      draw('legs0-'+Math.round((1-dx/(246*woman)%1)*20)%20,ax,ay,5*woman,1,facing);
      draw('walkingInform',ax,ay,woman,1,facing);
    }else{
      draw('inform',ax,ay,woman);
      if(toKey<1)draw('gesture',ax,ay,woman,1-toKey);
    }
    if(toKey)draw('key',ax,ay,woman,toKey);
    rain(draw,small,progress);
  };
}
