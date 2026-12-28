import type {Stamp,Stroke} from './stage.ts';
import {ease,clamp} from './stage.ts';
import tiles from './plates/tiles.json' with {type:'json'};
import {outfit} from './morning.ts';
import {drape} from './art/drape.js';

export type Label={text:string;kind:string;size:number;x:number;y:number};
export type Shot={
  w:number;h:number;small:boolean;draw:Stamp;line:Stroke;
  label:(x:number,y:number,text:string,kind?:string,size?:number)=>void;
};
export function view(small:boolean,height?:number){
  return {small,w:small?780:1800,h:height??(small?1240:860)};
}

export function landscape(s:Shot,edge:number,light=1){
  const {draw,w,small}=s;
  const sx=(w+12)/(small?1160:2200),sy=edge/(small?1650:1280);
  if(light<1)draw('dawn',-6,edge,sx,1,sy);
  draw('valley',-6,edge,sx,light,sy);
  draw('sun',w*(small?.5:.231),edge-573*sy,.84*sy,light);
  draw('mist',w*.56,edge-449*sy,1.25,.54);
}

// Follow the same meridians as the opening. For the smaller patterns the
// painted poses are farther apart, so pin the throat between samples too.
export function balloon(s:Shot,x:number,foot:number,k:number,lift=1,fabric=-1,boarded=false,release=0){
  const {draw,line}=s;
  if(!lift)return;
  const p=.2+.8*clamp(lift);
  const hero=fabric<0;
  const steps=hero?tiles.frames:10;
  const n=Math.round(p*steps);
  const pose=drape(p),sample=drape(n/steps);
  const sx=k*pose.width/sample.width;
  const sy=k*(pose.y-pose.cy)/(sample.y-sample.cy);
  const shear=(k*(pose.x-pose.cx)-sx*(sample.x-sample.cx))/(sample.y-sample.cy);
  const y=foot-834*k;
  draw('shadow',x,foot,k,1-release);
  draw(!boarded?'empty':hero?'aboard':'pair'+outfit(fabric),x,y,k);
  if(p>.63){
    const rise=ease(p,.63,.84);
    draw('burner',x,y+740*k*(1-rise),k,1,k*rise);
    for(const side of [-1,1]){
      const a=x+(pose.x+side*52)*k,b=y+pose.y*k;
      line(`M${a} ${b}L${x+side*59*k} ${y+640*k}`,'#311c28',3*k,rise);
      line(`M${a+side*24*k} ${b-50*k}L${x+side*187*k} ${foot}`,'#311c28',3*k,rise*(1-release));
    }
  }
  draw(hero?'silk'+n:'air'+fabric+'-'+n,x+pose.x*k-sample.x*sx-sample.y*shear,
    y+pose.cy*k-sample.cy*sy,sx,1,sy,0,shear);
  if(p>.8)draw('flame',x,y+625*k,1.35*k,ease(p,.8,.91));
}
export function swatch(s:Shot,x:number,y:number,k:number,pinned=true,angle=-.09){
  s.draw('sample',x,y,k,1,k,angle);
  if(pinned)s.draw('pin',x-12*k,y-55*k,k);
}
export function arc(s:Shot,x:number,y:number,toX:number,toY:number,height:number,p:number,fade=false){
  if(p<=0||p>=1)return;
  const a=fade?1-ease(p,.4,.89):1-ease(p,.86,1);
  const u=x+(toX-x)*p,v=y+(toY-y)*p-height*4*p*(1-p);
  s.line(`M${x} ${y} Q${x+(toX-x)*p/2} ${y+(toY-y-4*height)*p/2} ${u} ${v}`,'#fffbbe',4,a);
  s.draw('glow',u,v,1.52,a);
}
