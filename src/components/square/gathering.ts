import { audience,groups,type Grouping,type Round } from './game.ts';
import { rng } from './art/brush.js';
import { ease } from './motion.ts';
import { stride } from './gather.ts';
import type { Draw } from './paint.ts';

export type View = Grouping|'start'|'check';
export type Person = {id:number;cluster:number;x:number;y:number;k:number;hidden:boolean;dry:boolean};
export type Trial = {umbrella:boolean;report:boolean;rack:number;browser:number};

// The first camera sees the same 48 umbrellas and twelve blurred silhouettes
// in every shower. Stable indices follow the people as the reader sorts them.
export function layout(round:Round,view:View):Person[]{
  const random=rng(9742);
  const list=audience(round.cause).sort((a,b)=>Number(b.report)-Number(a.report));
  const group=view==='rack'||view==='browser'?groups(round.cause,view):[];
  const counts=[0,0,0];
  if(view==='check')return round.checked.map((p,id)=>({
    id,cluster:0,x:150+300*Math.floor(id/4)+(id%4<2?-63:63)+random(-9,9),
    y:278+145*(id%2)+random(-13,13),k:1.38,hidden:false,dry:p.umbrella,
  }));
  return list.map((p,id)=>{
    const start=view==='start';
    const g=start?Math.floor(id/24):p[view];
    const i=counts[g]++;
    const center=start?[157,743,450][g]:view==='rack'?150+300*g:g?608:150;
    const cols=start&&g===2?3:view==='browser'&&g?8:4;
    const length=start?(g===2?12:24):group[g].total;
    const rows=Math.ceil(length/cols);
    const row=Math.floor(i/cols);
    const tail=(cols-Math.min(cols,length-row*cols))/2;
    const x=center+(i%cols+tail-(cols-1)/2)*(cols===3?79:68)+random(-9,9)+11*Math.sin(row*3+g);
    const y=318+(row-(rows-1)/2)*(rows===7?48:55)+random(-10,10)+7*Math.sin(i);
    return {id,cluster:g,x,y,k:.57+y*.00044+random(-.045,.04),hidden:!p.report&&!round.revealed&&!round.key,
      dry:p.umbrella||round.key};
  });
}

export function paintGame(draw:Draw,from:Person[],to:Person[],t:number,trial?:Trial,key=false) {
  draw('ground',0,0);
  const progress=ease(t,0,1);
  const people=to.map(p=>{
    const a=from[p.id];
    const dx=p.x-a.x,dy=p.y-a.y;
    const distance=Math.hypot(dx,dy);
    const moving=distance>0&&progress<1;
    const x=a.x+dx*progress,y=a.y+dy*progress;
    return {...p,x,y,dx,dy,moving,phase:distance*progress/(48*p.k)};
  });
  const ordered=people.slice().sort((a,b)=>a.y-b.y);
  for(const p of people){
    draw('shadow',p.x,p.y,p.k);
    if(p.dry&&!p.hidden)draw('echo',p.x,p.y+6,p.k,.68);
  }
  for(const p of ordered){
    const {x,y,k,id}=p;
    if(p.hidden){
      if(p.moving)stride(draw,{...p,w:k*80},false,1);
      draw('figure',x,y,k);continue;
    }
    const flip=p.moving?stride(draw,{...p,w:k*80},false,1):id%2?1:-1;
    if(!p.moving)draw('legs0-2',x,y,k,1,flip);
    draw('cross'+id%6,x,y,k,1,flip);
    if(p.dry){
      const opening=(from[id].hidden||!from[id].dry||to.length===12)&&t<1?Math.floor(10*ease(t,0,.84)):10;
      draw(opening===10?'open'+id%6:'unfold'+opening,x,y-60*k,k);
    }
  }
  // Fit the glass to each cluster. While people cross, interpolate the
  // old and new patches so that no edge jumps to a different group.
  const fog=(layout:Person[],alpha:number)=>{
    if(!alpha)return;
    const groups=Map.groupBy(layout.filter(p=>p.hidden),p=>p.cluster);
    for(const group of groups.values()){
      const x=group.map(p=>people[p.id].x),y=group.map(p=>people[p.id].y-32);
      const l=Math.min(...x)-52,r=Math.max(...x)+52;
      const top=Math.min(...y)-62,bottom=Math.max(...y)+60;
      draw('mist',(l+r)/2,(top+bottom)/2,(r-l)/280,alpha,1,(bottom-top)/(r-l));
    }
  };
  fog(from,1-progress);
  fog(to,progress);
  draw(key?'opened':'rack',603,587,1.02);
  if(trial){
    draw('staff',533,594,1.25);
    if(trial.umbrella){
      const open=Math.floor(ease(t,.15,.85)*10);
      draw(open===10?'open1':'unfold'+open,533,491,1.58);
    }
  }
  draw('glass',0,0);
  return people;
}
