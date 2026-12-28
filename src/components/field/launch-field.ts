import {brushes,image} from './surface';
import {arc,balloon,type Shot} from './views';
import {roll} from './crews';
import {clamp,ease} from './stage';
import {outfit} from './morning';
import {fabrics,passengers,goal,timing,type Morning,type Turn} from './launch-state';
import desk from './plates/desk.json';
import rounds from './plates/rounds.json';
import tools from './plates/desk.webp?url';
import skyward from './plates/skyward.webp?url';
import early from './plates/early.webp?url';
import bundles from './plates/rounds.webp?url';

// Paired places on each side of the track. An empty basket stays
// on the ground when its neighbours cast off.
const places=[
  [.093,.505],[.414,.462],[.748,.498],
  [.25,.632],[.578,.612],[.902,.641],
];
const takeoff=2270;
export function duration(morning:Morning,turn:Turn){
  return timing(turn).end+(morning.length===goal-1?takeoff:0);
}

function paint(s:Shot,morning:Morning,turn:Turn|undefined,ms:number){
  const {w,h,draw}=s;
  const n=morning.length;
  const clock=turn&&timing(turn);
  const now=clock?clamp(ms/clock.end):0;
  const light=.34+.66*(n+now)/goal;
  const tilt=n===goal?1:n===goal-1&&clock?ease(ms-clock.end,0,takeoff):0;
  // Follow the flight upwards. Grounded objects stay on the same
  // patch of grass as the camera reveals more sky above the ridge.
  const stretch=1-.474*tilt;
  const ground=(fraction:number)=>h*(1-(1-fraction)*stretch);
  const sx=(w+4)/1800,sy=h*stretch/1000;
  if(light<1)draw('early',-2,0,sx,1,sy);
  // Foreshorten the ground below the horizon, keeping the mountains
  // in proportion as the camera lifts. The two crops overlap by a pixel.
  const ridge=ground(.344);
  draw('ridges',-2,ridge,sx,light,h/1000);
  draw('track',-2,ridge,sx,light,sy);
  draw('sun',w*.231,ridge-h*.098,.64,light);
  draw('mist',w*.49,ridge-h*.057,.93,.45);
  const hx=w*.36,hy=ground(.855),hut=Math.min(1.56,h*.00155)*(1-.28*tilt);
  draw('lodge',hx,hy,hut);
  draw('glow',hx+24*hut,hy-44*hut,1.36,.86);
  draw('mist',w*.237,h*.391,1.63,.47*(1-light),1.77);
  draw('mist',w*.752,h*.399,1.26,.53*(1-light),1.37);
  for(const [i,[a,b]] of places.entries()){
    const near=i>=3;
    const k=Math.min(near?.508:.444,h*(near?.000475:.000378));
    const x=w*a,y=h*b;
    const active=i===n&&!!clock;
    const first=i<n?1:active?clamp((ms-clock.first)/930):0;
    const twin=(morning[i]??(active?turn:undefined))?.launches.length===2;
    const second=i<n?1:active?clamp((ms-clock.second)/930):0;
    const fly=n===goal?1:n===goal-1&&clock?ease(ms-clock.end,i*83,takeoff-400+i*72):0;
    if(active){
      const out=ms/320;
      const from=hx+23*hut,to=hy-42*hut;
      arc(s,x,y-102*k,from,to,h*.148,out,turn?.trouble==='request');
      if(turn?.trouble==='reply')arc(s,from,to,x,y-102*k,h*.148,(ms-320)/390,true);
      if(clock.again)arc(s,clock.radio?from:x,clock.radio?to:y-102*k,
        clock.radio?x:from,clock.radio?y-102*k:to,h*.148,(ms-clock.again)/310);
    }
    const board=ease(first,.73,.97);
    const person=k*1.29;
    const side=near&&i!==goal-1?1:-1;
    if(first<.14)roll(s,passengers[i],x,y,k*1.8,ease(first,0,.14));
    if(first>.065){
      const rise=fly*h*(near?.112+.042*Math.cos(i):.087+.039*Math.cos(i));
      balloon(s,x+fly*(near?12:-11),y-rise,k,(first-.065)/.935,fabrics[i],board===1,clamp(fly*10));
    }
    if(board<1){
      const variant=outfit(fabrics[i]);
      for(let j=0;j<2;j++){
        const X=x+side*((136+j*43)*(1-board)+j*22)*person,Y=y+(12+j*9-44*board)*person;
        draw('shadow',X,Y,.21*person,1-board);
        draw('step'+Math.round(board*11),X,Y,person,1-board);
        draw(variant?(j?'womanGame':'manGame')+variant:(j?'woman4':'man'),X,Y,person,1-board);
      }
    }
    if(twin&&second>0){
      const X=x+w*(near?.016:.038),Y=ground(near?.942:.87);
      const k2=Math.min(.504,h*(near?.000354:.000397))*(1-.14*tilt);
      balloon(s,X,Y,k2,second,fabrics[i]);
      draw('glow',X,Y-101*k2,k2*1.23,.8);
    }
  }
}

export async function field(canvas:HTMLCanvasElement){
  const full=[0,0,1800,1000,0,0,1800,1000];
  const sources:{bounds:Record<string,number[]>;url:string}[]=[
    {bounds:desk,url:tools},{bounds:rounds,url:bundles},
    {bounds:{
      ridges:[0,0,1800,1285,0,-1284,1800,1285],
      track:[0,1284,1800,656,0,0,1800,656],
    },url:skyward},
    {bounds:{early:full},url:early},
  ];
  const layers=await Promise.all(sources.map(async ({bounds,url})=>({bounds,bitmap:await image(url)})));
  const {ctx,draw,stroke}=await brushes(canvas,null,layers);
  const shot:Shot={w:1800,h:1000,draw,line:stroke,small:false,label(){}};
  function resize(){
    const {width,height}=canvas.getBoundingClientRect();
    const d=Math.min(2,2000/width,1600/height);
    canvas.width=Math.round(width*d);
    canvas.height=Math.round(height*d);
    shot.h=Math.max(810,Math.min(1770,shot.w*height/width));
    ctx.setTransform(canvas.width/shot.w,0,0,canvas.height/shot.h,0,0);
  }
  return {resize,paint:(morning:Morning,turn?:Turn,ms=0)=>paint(shot,morning,turn,ms)};
}
