import {beats,scrollScene,motion,onFirstView,rise} from '../../scripts/scenes';
import {sceneLayout} from '../../scripts/reading-position';
import {starts,type Decision} from './morning';
import {view,type Label} from './views';
import {picture} from './decisions';
import {brushes,image} from './surface';
import desk from './plates/desk.json';
import rounds from './plates/rounds.json';
import tools from './plates/desk.webp?url';
import morning from './plates/morning.webp?url';
import early from './plates/early.webp?url';
import bundles from './plates/rounds.webp?url';

import screens from './plates/screens.json';
import routes from './plates/routes.json';
import devices from './plates/screens.webp?url';
import places from './plates/routes.webp?url';
import sea from './plates/sea.webp?url';
import cove from './plates/cove.webp?url';

const reduced=sceneLayout(rise,track=>starts[track.dataset.fieldScene as Decision]);
function annotate(layer:HTMLElement,labels:Label[]){
  while(layer.children.length>labels.length)layer.lastElementChild!.remove();
  for(const [i,label] of labels.entries()){
    const span=layer.children[i] as HTMLElement??layer.appendChild(document.createElement('span'));
    if(span.textContent!==label.text)span.textContent=label.text;
    const classes='label '+label.kind;
    if(span.className!==classes)span.className=classes;
    span.style.left=label.x+'%';
    span.style.top=label.y+'%';
    span.style.setProperty('--size',label.size+'cqw');
  }
}

async function mount(track:HTMLElement){
  const kind=track.dataset.fieldScene as Decision;
  const canvas=track.querySelector('canvas')!;
  const layer=track.querySelector<HTMLElement>('.live')!;
  const schedule=starts[kind];
  const select=beats(track.querySelector('.beats'),schedule);
  const layers:{bounds:Record<string,number[]>;url:string}[]=[{bounds:desk,url:tools}];
  if(kind==='composition'||kind==='contract')layers.push({bounds:screens,url:devices});
  if(kind==='composition'||kind==='placement')layers.push({bounds:routes,url:places});
  if(kind==='queue'||kind==='composition'||kind==='contract'){
    const full=[0,0,1800,1000,0,0,1800,1000];
    if(kind==='queue')layers.push({bounds:rounds,url:bundles});
    layers.push({bounds:{morning:full},url:morning});
    if(kind!=='contract')layers.push({bounds:{early:full},url:early});
  }
  const assets=await Promise.all(layers.map(async ({bounds,url})=>({bounds,bitmap:await image(url)})));
  let previous=-1;
  let paint:Awaited<ReturnType<typeof brushes>>|undefined;
  let camera=view(false);
  let revision=0;
  function render(p:number){
    previous=p;
    if(reduced.matches||!paint)return;
    const beat=schedule.filter(v=>p>=v).length-1;
    const t=(p-schedule[beat])/((schedule[beat+1]??1)-schedule[beat]);
    select(p);
    const {ctx,draw,stroke}=paint;
    ctx.setTransform(canvas.width/camera.w,0,0,canvas.height/camera.h,0,0);
    annotate(layer,picture(kind,beat,t,camera,draw,stroke));
    track.classList.add('ready');
  }
  async function resize(){
    const id=++revision;
    const {width,height}=layer.getBoundingClientRect();
    if(!width||!height||reduced.matches)return;
    const ratio=width/height,small=ratio<1.15;
    const extra=[...assets];
    if(kind==='placement'){
      const bitmap=await image(small?cove:sea);
      extra.push({bitmap,bounds:{[small?'cove':'sea']:[0,0,bitmap.width,bitmap.height,0,0,small?780:1800,small?1240:860]}});
    }
    const next=await brushes(canvas,small,extra);
    if(id!==revision)return;
    const retina=devicePixelRatio>=2;
    const density=Math.min(2,(retina?3456:2080)/width,(retina?2000:1440)/height);
    canvas.width=Math.round(width*density);
    canvas.height=Math.round(height*density);
    // The first beat uses the desk. Submit the larger field and cloth
    // atlases behind it while this track is still below the viewport.
    for(const {bitmap} of extra)next.ctx.drawImage(bitmap,0,0,32,32,0,0,32,32);
    paint=next;
    camera=view(small,small?Math.max(795,Math.min(1580,780/ratio)):Math.max(720,Math.min(1210,1800/ratio)));
    if(previous>=0)render(previous);
  }
  // Loading the plates can outlast a switch to stills.
  if(motion())scrollScene(track,render);
  else reduced.addEventListener('change',()=>scrollScene(track,render),{once:true});
  new ResizeObserver(()=>resize().catch(fallback)).observe(layer);
  await resize();
}
function fallback(){document.documentElement.classList.remove('motion')}
export function scenes(){
  for(const track of document.querySelectorAll<HTMLElement>('[data-field-scene]')){
    const load=()=>{
      if(!motion())reduced.addEventListener('change',load,{once:true});
      else mount(track).catch(fallback);
    };
    onFirstView(track,load,'90% 0px');
  }
}
