import {phone,tablet,family,record,before,batched} from './network.ts';
import {jobs,pattern} from './morning.ts';
import {landscape,type Shot} from './views.ts';
import {meadow} from './crews.ts';
import {thread,type Point} from './threads.ts';
import {ease,clamp} from './stage.ts';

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
  const batchedNow=t>=.415;
  const end:Point=[w*.5,h*.86];
  // Stagger the heights and sizes. Leave a clear gap beneath every basket.
  const sky=small?[
    [.10,.314],[.336,.376],[.57,.309],[.876,.34],
    [.154,.531],[.435,.554],[.679,.496],[.91,.563],
    [.109,.712],[.351,.745],[.577,.697],[.837,.742],
  ]:[
    [.074,.419],[.232,.326],[.364,.454],[.551,.361],[.704,.459],[.887,.331],
    [.132,.711],[.253,.591],[.429,.718],[.589,.634],[.783,.748],[.923,.594],
  ];
  const centres=sky.map(([a,b]):Point=>[w*a,h*b]);
  const size=Math.min(small?.274:.397,h*(small?.000197:.000286));
  const p=batchedNow?t-.415:t;
  for(const [i,[x,y]] of centres.entries()){
    const n=pattern(i),k=size*(small?.91+.09*Math.cos(2.7*i):[1,.78,.91,.84,.96,.76,1,.85,1.05,.93,1.06,.84][i]);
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
  // Only the moving lights are visible. No leftover paths to cross
  // the next pilot or stop at an empty point in the sky.
  function spark([a,b]:Point,[x,y]:Point,u:number,k=1){
    if(u<=0||u>=1)return;
    draw('glow',a+(x-a)*u,b+(y-b)*u-h*.034*Math.sin(u*Math.PI),k);
  }
  const gather:Point=[w*.5,h*.704];
  spark([w*.15,h*.84],end,p/.076);
  for(const [i,pos] of centres.entries()){
    if(!batchedNow)spark(pos,end,(p-.071-i*.018)/.082,1.24);
    else spark(pos,gather,clamp((p-.06)/.102),.86);
  }
  if(batchedNow)spark(gather,end,(p-.161)/.07,2.13);
  draw('glow',...end,.83);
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
  if(ask)screens.push([w*(small?.77:.689),h*(small?.153:.264)]);
  const devices=[phone,tablet,family];
  if(ask)label(w*(small?.28:.33),h*.071,'GraphQL','sky',small?41:49);
  for(const [j,[x,y]] of screens.entries()){
    const visible=all?[0,1,2,3]:j===1?[1,2,3]:[0];
    const start=j*.055;
    const p=ease(t,start,.5+start);
    const k=j===2?Math.min(h*(small?.000396:.000776),small?.584:.7):scale*(j===0?1.15:1);
    const tip:Point=ask?[x+[-37,113,-91][j]*k,y+[9,-2,-32][j]*k]:
      [x+(j===0?66:-118)*k,y-95*k];
    for(const i of visible){
      const pos=parts[i];
      const a:Point=[pos[0]+(j===0?-1:1)*size*(i?69:112),pos[1]];
      const b:Point=[tip[0],tip[1]+(ask?0:i*k*25)];
      thread(s,a,b,h*(small?-.018:.035),1,true);
      if(p>0&&p<1){
        const dest=thread(s,a,b,h*(small?-.018:.035),p);
        part(s,i,dest,k*.27);
      }
    }
    draw((ask?['askingPhone','askingSlate','familyWindow']:['mobile','slate'])[j],x,y,k);
    if(!beat||p>.75)contents(s,j,all,[x,y],k);
    const count=(all?record:devices[j]).length;
    if((!beat||p>.75)&&j!==2)label(x,y+(j===0?116:94)*k,count+' fields','ink',32);
    if(j===2)label(x,y+212*k,'Family · '+count+' fields','sky',small?31:35);
    if(ask){
      if(j===2)draw('tap',...tip,k*.87);
      draw('glow',...tip,.56+.25*(1-p));
    }
  }
  for(const [i,pos] of parts.entries())part(s,i,pos,size*(i===0?1:.93));
}
