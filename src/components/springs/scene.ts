import { ease, print, step, walkers } from './walk.ts';
import { figure } from './people.ts';
import type { Person, Stamp } from './walk.ts';
import type { Frame } from './phone.ts';

export type View={width:number,height:number,small:boolean};
type Mark=[x:number,y:number,size:number];
type Blocking={wide:Mark,portrait:Mark,stop:number,turn:number,tilt:number};

// In depth order. Leave a beat of stillness between the last arrival and the first glance.
const cast:Record<Person,Blocking>={
  peer:  {wide:[718,539,.88],portrait:[474,860,.83],stop:5.56,turn:8.18,tilt:8},
  child: {wide:[140,746,.91],portrait:[97,954,.73],stop:6.71,turn:8.42,tilt:-9},
  laugh: {wide:[483,655,.85],portrait:[343,991,.78],stop:5.84,turn:7.83,tilt:9},
  search:{wide:[290,706,.87],portrait:[209,1080,.76],stop:6.28,turn:8.45,tilt:0},
  ice:   {wide:[940,676,1],portrait:[588,1164,.94],stop:5.27,turn:7.23,tilt:-6},
  white: {wide:[639,869,.99],portrait:[402,1362,.89],stop:5.99,turn:7.52,tilt:3},
  ring:  {wide:[385,917,.96],portrait:[179,1407,.87],stop:6.19,turn:8.02,tilt:-5},
};
const company=Object.keys(cast) as Person[];
const {sin,cos,PI}=Math;

function glance(id:Person,direction:Frame['look']){
  if(direction==='reader'&&id==='search') direction='village';
  switch(direction){
    case 'hollow':return [0,id==='ice'||id==='peer'?23:10];
    case 'church':return [6,21];
    case 'village':return [7,-9];
    case 'reader':return [3,cast[id].tilt];
  }
}

function gust(draw:Stamp,x:number,y:number,t:number,strength:number){
  const phase=t%1;
  draw('spindrift',x-182+350*phase,y-phase*25,0,.94,.8,0,strength*sin(phase*PI));
}

export function scene(draw:Stamp,view:View,frame:Frame,wind:number){
  const {small,width,height}=view;
  const sx=width/(small?1090:1600), sy=height/(small?2040:1080);
  const size=Math.min(sx,sy*(small?1.08:1.26));
  const t=frame.opening?frame.time:10;
  const poolX=small?233:202, poolY=small?660:399;
  for(let i=0;i<3;i++){
    const p=(wind*.4+i/3)%1;
    draw('steamPlume',(poolX+29*p*p-3)*sx,(poolY+82-p*34)*sy,0,
      sx*(.76+.4*p),sy*(.88+.91*p),-sx*.11,.96*sin(p*PI));
  }
  if(t<=2.58)return;
  const flurry=0.34+.66*ease(t-5.6)*(1-ease(t-7));
  for(let i=0;i<3;i++){
    gust((key,x,y,r,k=1,h=k,s,a)=>draw(key,x*sx,(y+80)*sy,r,k*sx,h*sy,s,a),
      small?907:1280,(small?1090:452)+i*27,wind*.43+i*.35,flurry);
  }
  const group=company.map((id,i)=>{
    const {wide,portrait,stop,turn}=cast[id];
    const [mark,y,k]=small?portrait:wide;
    const scale=size*k;
    // On square screens bring the whole visitor closer to the bank.
    const x=id==='ice'?mark+133*(1-size/sx):mark;
    const {stride,boot}=walkers[id];
    const pace=(small?173:227)*sx/(scale*stride);
    // Ease out over the last half-step while the heel is still coming down.
    const remaining=Math.max(0,(stop-t)*pace);
    const beats=remaining>.5?.25-remaining:-remaining*remaining;
    const pose=step(id,beats);
    const start=glance(id,frame.from), end=glance(id,frame.look);
    const progress=frame.opening?ease((t-turn)/(id==='search'?.79:.43)):ease((frame.turn-i*.047)/.6);
    const head=Math.round(start[0]+(end[0]-start[0])*progress);
    const nod=frame.opening?ease((t-stop+.3)*2):1;
    const tilt=start[1]+(end[1]-start[1])*progress+5*sin(progress*PI)
      -(1-nod)*(start[1]+7)+pose.sway*2;
    const air=sin(wind*1.86+i*4.7);
    // The planted foot stays on the mark. Only the torso takes the weight.
    pose.x+=nod*air*3;
    pose.y+=nod*1.6*cos(wind*2.1+i);
    if(id==='ice'){
      const test=ease((t-6.13)/.76);
      const lift=sin(test*PI);
      pose.x-=test*15;
      pose.far.x+=test*(133/k-48-stride/2);
      pose.far.y+=test*(9+7*sy/scale)-lift*46;
      pose.far.angle=9*test+lift*12;
      pose.far.planted=!test;
    }
    const stamp:Stamp=(key,dx,dy,a=0,w=1,h=w,s=0,opacity=1)=>{
      draw(key,x*sx+dx*scale,(y+80)*sy+dy*scale,a,w*scale,h*scale,s*scale,opacity);
    };
    const gesture=small&&id==='ring'?ease(-beats/1.36):id==='ice'?nod:
      id==='white'||id==='laugh'?ease((t-turn-.08)/.55):0;
    return {stamp,id,pose,head,tilt,gesture,air,boot,beats,i,scale,x};
  });
  for(const {stamp,id,pose,boot,beats,x,scale} of group){
    for(let n=Math.ceil((-x*sx/scale-100)/walkers[id].stride);n<=beats;n++){
      const foot=print(id,n);
      stamp('track',foot.x+16,foot.y,-5+sin(n*7)*7,1.69*boot,1.15*boot,0,.79);
    }
    stamp('shadow',pose.x,pose.y+5,0,boot*1.2,boot,0,.81);
    for(const foot of [pose.near,pose.far]){
      if(foot.planted)stamp('touch',foot.x+9,foot.y,0,boot);
    }
  }
  for(const {stamp,id,pose,head,tilt,gesture,air,i,beats,x,scale} of group){
    if(x*sx+(pose.x+228)*scale<0)continue;
    figure(stamp,id,pose,head,tilt,gesture,air,(wind*.72+i*.36)%1);
    const phase=beats-Math.floor(beats);
    if(beats<0&&phase<.54){
      const f=print(id,Math.floor(beats));
      stamp('kick',f.x-15-30*phase,f.y-45*phase,0,.7+phase,1,0,1-phase/.54);
    }
  }
  // Keep the nearest drift in front of the trailing slipper and its shadow.
  if(!small)draw('near-bank',0,height-54*sy,0,sx,sy);
}
