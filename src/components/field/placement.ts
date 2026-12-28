import {chain,far,near,routes,formula} from './network.ts';
import {jobs,pattern} from './morning.ts';
import {clamp,ease} from './stage.ts';
import {thread,type Point} from './threads.ts';
import type {Shot} from './views.ts';

export function placement(s:Shot,beat:number,t:number){
  const {w,h,small,draw,label,line}=s;
  const H=small?1240:860;
  const r=h/H;
  const point=(x:number,y:number):Point=>[x,y*r];
  draw(small?'cove':'sea',0,0,1,1,r);
  const home=small?point(221,1081):point(304,674);
  const pier=small?point(442,1124):point(567,730);
  const cape=small?point(274,307):point(1142,375);
  const field=small?point(584,292):point(1530,353);
  const k=small?1.24:1.68;
  const y=field[1];
  draw('register',...field,k);
  draw('roll',field[0]+52*k,y+43*k,k*.64);
  const sail=beat===2?ease(t,.012,.387):0;
  const water=Math.sin(Math.PI*sail);
  const hx=pier[0]+(cape[0]-pier[0])*sail+(small?18:69)*water;
  const hy=pier[1]+(cape[1]-pier[1])*sail+r*water*(small?0:73);
  const angle=water*.055*Math.sin(7*Math.PI*sail);
  if(sail>0&&sail<1){
    draw('barge',hx,hy+35*k,k,Math.min(1,water*6),k,angle);
    draw('mist',hx-103*k,hy+40*k,k*.45,water*.7);
  }
  draw('lodge',hx,hy,k,1,k,angle);
  const window:Point=[hx+24*k,hy-43*k];
  const data:Point=[field[0],y-k*27];
  const cache=beat===4;
  const combined=beat===3;
  const farCode=beat===2;
  const start=farCode?.387:0;
  const progress=beat===1?1:clamp((t-start)/(.665-start));
  const route=routes[beat];
  const hub=combined?[field[0]-(small?194:254),field[1]-9] as Point:window;
  if(combined)draw('chit',...hub,small?.25:.33);
  if(cache){
    const X=small?431:525,Y=small?728:306;
    const dx=small?79:82,scale=small?.102:.118;
    const cols=jobs.length/2;
    const lo=X-dx*(cols-1)/2;
    // Run the line behind the rack and bow it out past the left post.
    thread(s,home,window,54*r,clamp(t/.24));
    thread(s,window,data,34*r,clamp((t-.25)/.38),false,small?-435:-42);
    // Hang both strings from the eaves over the local counter.
    for(const side of [-1,1]){
      const x=X+side*dx*cols/2;
      const d=`M${x} ${(Y-8)*r}v${171*r}L${hx+side*k*54} ${hy-65*k}`;
      line(d,'#272134',7);
      line(d,'#fbc171',2);
    }
    for(let i=0;i<2;i++){
      const row=(Y+i*90)*r;
      line(`M${lo-34} ${row}h${(cols-1)*dx+68}`,'#ffdfa1',3);
      for(let j=0;j<cols;j++){
        const n=i*cols+j,x=lo+dx*j,patternId=pattern(n);
        draw('memo',x,row+36*r,scale*3.75,1,scale*6.5*r);
        draw(patternId===-1?'silk60':'print'+patternId,x,row+4*r,scale,1,.105*r);
      }
    }
    if(t>=.24)label(X,(Y-51)*r,jobs.length+' patterns · '+near+' ms','sky',small?37:41);
    if(t>=.63)label(w*(small?.49:.623),h*(small?.353:.578),'Refund status · '+(near+far)+' ms','sky',small?35:39);
  }else{
    for(const [i,ms] of route.entries()){
      const p=clamp(progress*route.length-i);
      const long=ms===far;
      const a=i===0?home:combined&&i===1?window:hub;
      const b=i===0?window:combined&&i===1?hub:data;
      const index=i-(combined?2:1);
      const height=long?(small?10:farCode?303:combined?192:326-index*128):i===0?69:80+index*(small?48:60);
      const side=long&&small?(farCode?-123:combined?-171:-306+index*178):0;
      thread(s,a,b,height*r,p,false,side);
      if(p===1&&index>=0&&beat===0){
        const x=small?(a[0]+b[0])/2+side:(a[0]+b[0])/2;
        label(x,(a[1]+b[1])/2-height*r-(small?0:36),small?chain[index].slice(6).replace(/^./,c=>c.toUpperCase()):chain[index],'sky',small?33:39);
      }
    }
    if(beat===0)label(w*(small?.609:.235),h*.084,'That evening, back home.','sky',small?38:44);
    else if(progress===1)label(w*(small?.5:.546),h*(small?.49:.87),formula(beat),'equation',small?42:52);
    else if(farCode&&sail<1)label(w*.52,h*.075,'Moving the code','sky',small?38:47);
  }
}
