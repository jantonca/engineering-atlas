import {phone,tablet,family,record,before,batched} from './network.ts';
import {jobs,pattern} from './morning.ts';
import {landscape,type Shot} from './views.ts';
import {meadow} from './crews.ts';
import {thread,type Point} from './threads.ts';
import {ease} from './stage.ts';

function part(s:Shot,i:number,[x,y]:Point,k:number){
  if(i===0)s.draw('silk60',x,y-122*k,.49*k);
  if(i===1)s.draw('jets',x,y,k);
  if(i===2)s.draw('tub',x,y-775*k,k);
  if(i===3)s.draw('cord',x,y,k);
}
function contents(s:Shot,which:number,all:boolean,at:Point,k:number){
  const [x,y]=at;
  if(all){
    const scale=which?.31:.378;
    for(const [i,off] of [-63,-1,35,62].entries())part(s,i,[x,y+off*k*(which?.91:1.12)],k*scale);
  }else if(which===2){
    s.draw('snapshot',x,y,k);
    part(s,0,[x,y-13*k],k*.474);
  }else if(which===1){
    part(s,1,[x,y-52*k],k*.85);
    part(s,2,[x,y+29*k],k*.7);
  }else part(s,0,[x,y-15*k],k*.55);
}
function packages(s:Shot,t:number){
  const {draw,label,small,w,h}=s;
  meadow(s);
  const k=Math.min(h/896,small?.86:1.03);
  const x=w/2,y=h*(small?.477:.519);
  draw('lodge',x,y,k*2.82);
  label(x,h*.075,'REST · Server chooses','sky',small?41:49);
  for(const [i,fields] of [phone,tablet].entries()){
    const p=ease(t,i*.07,.53+i*.07);
    const tx=w*(i?.733:.267),ty=h*(small?.749:.682);
    const a=x+(tx-x)*(.27+.73*p),b=y+(ty-y)*p;
    const zoom=k*(.38+.62*p);
    thread(s,[x+68*k,y-120*k],[a,b],h*.034,1);
    draw('monitor',tx,ty,k);
    if(p<1)draw('monitor',a,b,zoom);
    draw('pin',a-92*zoom,b-105*zoom,.72*zoom);
    contents(s,i,false,[a,b],zoom);
    if(p===1)label(tx,ty+166*k,'/'+(i?'crew':'flight')+' · '+fields.length+' fields','ground',small?34:43);
  }
}
function pilots(s:Shot,t:number){
  const {draw,label,w,h,small}=s;
  const cols=small?4:6,rows=Math.ceil(jobs.length/cols);
  const batchedNow=t>=.415;
  const end:Point=[w*.5,h*.86];
  const k=Math.min(w/cols/555,h*.59/rows/850);
  const left:Point=[w*.125,h*.71];
  const centres=jobs.map((_,i):Point=>[w*(i%cols+.5)/cols,h*(.14+.55*(Math.floor(i/cols)+1)/rows)]);
  const p=batchedNow?t-.415:t;
  thread(s,left,end,h*.045,p/.096);
  if(!batchedNow){
    for(const [i,pos] of centres.entries())thread(s,pos,end,h*.043,(p-.09-.011*i)/.131);
  }else{
    for(const [x,y] of centres)s.line(`M${x} ${y}L${w*.79} ${h*.72}`,'#ffedac',2,.59);
    thread(s,[w*.79,h*.72],end,h*.06,(p-.096)/.135);
  }
  for(const [i,[x,y]] of centres.entries()){
    const n=pattern(i);
    if(n===-1){
      draw('silk60',x,y-822*k,k);draw('aboard',x,y-822*k,k);draw('burner',x,y-822*k,k);
    }else draw('flight'+n,x,y-834*k,k);
  }
  draw('book',end[0],end[1]-h*.103,small?.37:.54,1,h*.000453);
  const page=small?.37:.54;
  label(end[0]-249*page,end[1],jobs.length+'\npilots','entry',small?34:41);
  const columns=small?4:6;
  for(const i of jobs.keys()){
    const row=Math.floor(i/columns)-(jobs.length/columns-1)/2;
    draw('pilotHead',end[0]+(55+(i%columns+.5)*407/columns)*page,end[1]+row*.047*h,small?.54:.69);
  }
  label(w/2,h*.07,batchedNow?(p<.231?'Batch the pilots':before+' reads → '+batched+' reads'):
    (p<.36?'List + one read per pilot':before+' reads'),'sky',small?42:54);
}
export function contract(s:Shot,beat:number,t:number){
  const {w,h,small,draw,label}=s;
  if(beat===2)return packages(s,t);
  landscape(s,h);
  if(beat===4)return pilots(s,t);
  const all=beat===1,ask=beat===3;
  const face=Math.min(small?.8:1.21,h/(small?1260:705));
  for(const side of [1,-1]){
    draw(side>0?'customer':'technician',side>0?0:w,h*(small?.154:.02),side*face,1,face);
  }
  const scale=Math.min(h/(small?1260:700),small?.94:1.2);
  const size=Math.min(h*(small?.00077:.0012),small?1.02:1.22);
  const spread=beat?1:ease(t,0,.48);
  const top=ask?.12:.04;
  const parts=[.21,.50,.68,.83].map((y,i):Point=>[w*.5,
    h*(top+(small?.66:.98)*([.21,.40,.51,.54][i]+spread*(y-[.21,.40,.51,.54][i])))]);
  const screens:Point[]=[[w*(small?.213:.237),h*(small?.804:.652)],[w*(small?.723:.77),h*(small?.815:.67)]];
  if(ask)screens.push([w*(small?.781:.705),h*(small?.133:.22)]);
  const devices=[phone,tablet,family];
  if(ask)label(w*(small?.28:.33),h*.071,'GraphQL','sky',small?41:49);
  for(const [j,[x,y]] of screens.entries()){
    const visible=all?[0,1,2,3]:j===1?[1,2,3]:[0];
    const start=j*.055;
    const p=ease(t,start,.5+start);
    const k=j===2?scale*.64:scale*(j===0?1.15:1);
    const tip:Point=[x+(j===0?66:j===2?-92:-118)*k,y-(j===2?33:95)*k];
    for(const i of visible){
      const pos=parts[i];
      const a:Point=[pos[0]+(j===0?-1:1)*size*(i?69:112),pos[1]];
      const b:Point=[tip[0],tip[1]+i*k*25];
      thread(s,a,b,h*(small?-.018:.035),1,true);
      if(p>0&&p<1){
        const dest=thread(s,a,b,h*(small?-.018:.035),p);
        part(s,i,dest,k*.27);
      }
    }
    draw(['mobile','slate','monitor'][j],x,y,k);
    if(!beat||p>.75)contents(s,j,all,[x,y],k);
    const count=(all?record:devices[j]).length;
    if((!beat||p>.75)&&j!==2)label(x,y+(j===0?116:94)*k,count+' fields','ink',32);
    if(j===2)label(x,y+166*k,'Family · '+count+' fields','sky',small?31:35);
    if(ask){
      const direction=j===0?1:-1;
      const kf=k*(j===2?.88:1.02);
      const xx=tip[0]+direction*kf*(j===2?4:27);
      const yy=tip[1]+14*kf*(1-ease(t,start,start+.15));
      if(j===2)draw('tap',xx,yy,kf);
      else draw('finger',xx,yy,kf*direction,1,kf,j===0?-.95:.96);
      draw('glow',xx,tip[1],.64);
    }
  }
  for(const [i,pos] of parts.entries())part(s,i,pos,size*(i===0?1:.93));
}
