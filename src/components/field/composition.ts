import {services,confirmation,card} from './network.ts';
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
  const places:Point[]=small?[[.208,.421],[.754,.635],[.245,.88]]:[[.147,.59],[.462,.718],[.778,.62]];
  for(const [i,[a,b]] of places.entries()){
    const p=i===0?1:ease(t,.06*i,.18+.14*i);
    const x=w*a,y=h*b,k=small?Math.min(1.8,h*.00142):2.19;
    if(!p)continue;
    office(s,[x,y],k);
    draw('glow',x+16*k,y-43*k,1.33,dusk*.84);
    const dir=small&&i===1?-1:1;
    const X=x+dir*(103+(1-p)*72)*k;
    draw('shadow',X,y+17*k,k*.38);
    draw('keeper',X,y+17*k,k*.6*dir,1,k*.6);
    label(x,y+37*k,['Phone','Tablet','Website'][i],'ground',small?36:44);
  }
  label(w*.5,h*.093,'Who’s on call?','sky',small?43:55);
}

export function composition(s:Shot,beat:number,t:number){
  if(beat===4)return upkeep(s,t);
  const {w,h,small,draw,label,line}=s;
  draw('morning',-2,-h*.132,(w+4)/1800,1,h*.001135);
  draw('sun',w*.23,h*.146,.57);
  const direct=beat===0;
  const k=Math.min(h/(small?1100:800),small?1:1.18);
  const hut:Point=[w*(small?.33:.482),h*(small?.582:.701)];
  const mobile:Point=[w*(small?.235:.126),h*(small?.839:.641)];
  const spots:Point[]=small?[[.196,.345],[.573,.284],[.816,.48]]:[[.84,.396],[.639,.375],[.855,.784]];
  // Three distinct workplaces share the field. Only executable code is a hut.
  const nodes=spots.map(([a,b],i):Point=>{
    const x=a*w,y=b*h,sc=k*(small?[.91,.67,.755]:[1.29,.82,1.14])[i];
    draw('shadow',x,y,sc*.79);
    draw(['counter','mast','trailer'][i],x,y,sc);
    label(x,y+37*sc,i===0&&beat===3?'Payment':services[i],'sky',small?35:39);
    return [x,y-sc*(i===1?200:93)];
  });
  for(let i=0;i<15;i++){
    const x=small?w*(i%5)*.225:w*(.294+.02*Math.cos(i*2.1));
    const y=small?h*(.675+.032*Math.sin(i)):h*(.241+.05*i);
    draw('mist',x,y,small?.58:.59+.14*Math.cos(i),.7,small?2.1:3.58+.65*Math.cos(i),Math.sin(i*3)*.09);
  }
  const start:Point=[mobile[0]+63*k,mobile[1]-79*k];
  const window:Point=[hut[0]+(small?44:58)*k,hut[1]-(small?78:108)*k];
  if(!direct)office(s,hut,k*(small?1.83:2.56));
  const origin=direct?start:window;
  const out=direct?0:.196;
  const end=direct?.268:.317;
  const wait=beat>=2?.466:.382;
  const crossing=(v:number)=>v+.111*Math.sin(2*Math.PI*v);
  if(!direct){
    const pos=thread(s,start,window,h*.066,crossing(clamp(t/out)));
    if(t<out)draw('glow',...pos,1.43,.54+.44*Math.sin(t*134));
  }
  for(const [i,point] of nodes.entries()){
    const failed=beat===2&&i===1||beat===3&&i===0;
    const bend=h*(small?.052:.122)*(i===2?-.7:1);
    const p=clamp((t-out)/(end-out));
    const pos=thread(s,origin,point,bend,direct?crossing(p):p,t>end);
    if(direct&&p>0&&p<1)draw('glow',...pos,1.62,.52+.44*Math.sin(t*131));
    if(failed&&t>=end){
      const remaining=clamp((wait-t)/(wait-end));
      label(point[0],i===1?h*.071:point[1]-k*107,remaining?'Waiting…':'No reply','ticket',small?33:38);
      if(remaining>0){
        const y=(i===1?h*.071:point[1]-k*107)+32;
        line(`M${point[0]-73} ${y}h${146*remaining}`,'#ffdc64',6);
      }
      continue;
    }
    const back=clamp((t-end)/(direct?.242:.064));
    if(back>0&&back<1){
      const at=thread(s,point,origin,bend,direct?crossing(back):back);
      draw(direct?'parcel':'memo',...at,k*(direct?.88:.38));
    }
    if(direct&&t>.49){
      const drop=ease(t,.49,.64);
      draw('parcel',start[0]+drop*(small?194+i*92:141+i*129),start[1]+drop*h*(small?-.007:.242+i*.041),
        k*(small?.47:.76),1,k*(small?.47:.76),-.3+i*.3);
    }
  }
  if(!direct&&t>wait){
    const p=crossing(clamp((t-wait)/.177));
    const pos=thread(s,window,start,h*.066,p);
    if(p<1)draw('memo',...pos,k*.61);
  }
  const received=t>=(direct?.535:wait+.177);
  draw('mobile',...mobile,k*1.11);
  draw('silk60',mobile[0],mobile[1]-126*k,.156*k);
  label(mobile[0],mobile[1]+54*k,received?(beat>=2?'Update':card.length+' facts'):'Waiting…','ink',small?31:33);
  if(received)label(w*(small?.688:.177),h*(small?(direct?.897:.842):.195),confirmation(beat).join('\n'),'ticket',small?34:40);
  else label(w*(small?.682:.166),h*(small?.846:.167),direct?services.length+' calls':'1 call','sky',small?41:50);
}
