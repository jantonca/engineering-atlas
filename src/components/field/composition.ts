import {services,slowest,confirmation} from './network.ts';
import {clamp,ease} from './stage.ts';
import type {Shot} from './views.ts';
import {meadow} from './crews.ts';
import {thread,type Point} from './threads.ts';

function office(s:Shot,[x,y]:Point,k:number){
  s.draw('lodge',x,y,k);
  s.draw('shutters',x,y,k);
}
function upkeep(s:Shot,t:number){
  const {small,w,h,label,draw}=s;
  const dusk=ease(t,.08,.62);
  meadow(s,1-dusk);
  const places:Point[]=small?[[.226,.356],[.707,.564],[.254,.841]]:[[.179,.502],[.479,.671],[.762,.826]];
  const scale=small?Math.min(1.51,h*.00127):Math.min(2.66,h*.00273);
  for(const [i,[a,b]] of places.entries()){
    const p=i===0?1:ease(t,.05*i,.14+.115*i);
    const x=w*a,y=h*b,k=scale*[.77,.93,1.13][i];
    if(!p)continue;
    office(s,[x,y],k);
    draw('glow',x+19*k,y-43*k,1.26,dusk*(.62+.16*i));
    if(i===0)draw('roofer',x+92*k,y+6*k,k*.68);
    if(i===1)draw('lighter',x+62*k,y+10*k,k*.55);
    label(x,y+41*k,['Phone','Tablet','Website'][i],'ground',small?36:44);
  }
  if(t>.22){
    const u=ease(t,.22,.649);
    const x=w*(small?.57-.17*u:.576+.103*u);
    const y=h*(small?.67+.22*u:.732+.121*u);
    draw('shadow',x,y,scale*.25);
    draw('runner'+(Math.floor(22*u)%8),x,y,scale*(small?.68:-.68),1,scale*.68);
  }
  label(w*.5,h*.083,'Who’s on call?','sky',small?43:55);
}

export function composition(s:Shot,beat:number,t:number){
  if(beat===4)return upkeep(s,t);
  const {w,h,small,draw,label,line}=s;
  // Reverse the field so the two wheel tracks lead out from behind the
  // foreground phone, past the counter and up towards the windsock.
  draw('morning',w+3,-h*.132,-(w+6)/1800,1,h*.001135);
  draw('sun',w*.769,h*.146,.57);
  const direct=beat===0;
  const k=Math.min(h/(small?1120:820),small?1:1.2);
  const hut:Point=[w*(small?.296:.444),h*(small?.578:.806)];
  const phoneX=small?1.93:2.76;
  const phoneY=small?Math.min(h*.00123,2.07):Math.min(h*.00249,2.64);
  const mobile:Point=[w*(small?.292:.176),h-174*phoneY];
  const spots:Point[]=small?[[.218,.352],[.624,.256],[.762,.505]]:[[.53,.386],[.723,.251],[.799,.701]];
  const hill=spots[1];
  draw('hill',hill[0]*w,hill[1]*h,k*.49,1,k*.56);
  const nodes=spots.map(([a,b],i):Point=>{
    const x=a*w,y=b*h,sc=k*(small?[.81,.54,1.09]:[1.02,.57,1.53])[i];
    draw('shadow',x,y,sc*(i===1?.28:.68),.83);
    draw(['counter','mast','trailer'][i],x,y,sc);
    label(x,y+(i===2?41:28)*sc,i===0&&beat===3?'Payment':services[i].name,'sky',small?35:39);
    return [x,y-sc*[91,205,89][i]];
  });
  if(!direct)office(s,hut,k*(small?1.61:2.39));
  // A broken bank of low mist across the near end of the track.
  for(let i=0;i<10;i++){
    const x=w*(i*.111),y=h*((small?.661:.783)+.037*Math.sin(i*1.47));
    draw('mist',x,y,(small?.42:.72)+.21*Math.cos(i),.4+.22*Math.sin(i*1.2),1.74+.62*Math.cos(i),-.048);
  }
  // The lights leave the side of the phone at the height of the fog.
  for(let i=0;i<4;i++){
    const x=w*((small?.44:.313)+.043*i+.016*Math.sin(5*t+i));
    const y=h*((small?.616:.54)+.048*Math.sin(i*1.67));
    draw('mist',x,y,small?.334:.55,.45,1.85+.46*Math.sin(i),-.08);
  }
  const start:Point=[mobile[0]+80*phoneX,h*(small?.682:.628)];
  const bendToHut=h*(small?-.017:.023);
  const curve=small?91:0;
  const window:Point=[hut[0]+(small?39:58)*k,hut[1]-(small?69:103)*k];
  const origin=direct?start:window;
  const out=direct?0:.196;
  const end=direct?.268:.317;
  const lastReply=.51;
  const elapsed=slowest*clamp(t/lastReply);
  const wait=beat>=2?.466:.382;
  const crossing=(v:number)=>v+.111*Math.sin(2*Math.PI*v);
  if(!direct){
    const pos=thread(s,start,window,bendToHut,crossing(clamp(t/out)),false,curve);
    if(t<out)draw('glow',...pos,1.43,.54+.44*Math.sin(t*134));
  }
  // With no hut the crossing is nearer the start of the longer route.
  const across=(v:number)=>v<.67?.422*crossing(v/.67):.422+.578*(v-.67)/.33;
  for(const [i,point] of nodes.entries()){
    const failed=beat===2&&i===1||beat===3&&i===0;
    const bend=h*(direct?.028:small?.052:.122)*(i===2?-.7:1);
    const p=clamp((t-out)/(end-out));
    const pos=thread(s,origin,point,bend,direct?across(p):p,t>end);
    if(direct&&p>0&&p<.67)draw('glow',...pos,1.62,.52+.44*Math.sin(t*131));
    if(failed&&t>=end){
      const remaining=clamp((wait-t)/(wait-end));
      const alertX=i===1&&!small?w*.89:point[0];
      const alertY=i===1?h*(small?.068:.145):point[1]-k*(small?144:184);
      label(alertX,alertY,remaining?'Waiting…':'No reply','ticket',small?33:38);
      if(remaining>0){
        const y=alertY+32;
        line(`M${alertX-73} ${y}h${146*remaining}`,'#ffdc64',6);
      }
      continue;
    }
    const arrival=direct?lastReply*services[i].ms/slowest:end+.064;
    const back=clamp((t-end)/(arrival-end));
    if(back>0&&back<1){
      const at=thread(s,point,origin,bend,direct?1-across(1-back):back);
      draw(direct?'parcel':'memo',...at,k*(direct?.88:.38));
    }
    if(direct&&t>=arrival){
      const drop=ease(t,arrival,.64);
      draw('parcel',start[0]+drop*(small?99+i*94:133+i*142),start[1]+drop*h*(small?.156+.033*i:.168+i*.054),
        k*(small?.47:.76),1,k*(small?.47:.76),-.3+i*.3);
    }
  }
  if(!direct&&t>wait){
    const p=crossing(clamp((t-wait)/.177));
    const pos=thread(s,window,start,bendToHut,p,false,curve);
    if(p<1)draw('memo',...pos,k*.61);
  }
  const received=t>=(direct?lastReply:wait+.177);
  draw('mobile',...mobile,phoneX,1,phoneY);
  const [x,y]=mobile;
  const size=small?30:41;
  // All three bars start at the same instant. Each stops when its parcel arrives.
  if(direct){
    label(x,y-120*phoneY,Math.floor(elapsed)+' ms','ink',size+7);
    services.forEach(({ms},i)=>{
      const path='M'+(x-44*phoneX)+' '+(y+(-94+12*i)*phoneY)+'h';
      line(path+88*phoneX,'#c8c4ad',5*phoneY);
      line(path+88*phoneX*Math.min(ms,elapsed)/slowest,'#11605e',5*phoneY);
    });
  }
  if(!received){
    label(x,y-24*phoneY,direct?services.length+' calls':'1 call','ink',size+7);
    label(x,y+19*phoneY,'Waiting…','answer',size);
    return;
  }
  const [place,wind,status]=confirmation(beat);
  if(!direct)draw('silk60',x,y-134*phoneY,.135*phoneY);
  label(x,y-24*phoneY,place.replace(' · ','\n'),'ink',size);
  label(x,y+36*phoneY,wind.replace(': not',':\nnot'),'ink',size);
  label(x,y+100*phoneY,status.replace('Checking ','Checking\n'),'answer',size+2);
}
