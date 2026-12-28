import {beats,scrollScene,motion,onFirstView,rise} from '../../scripts/scenes';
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

const reduced=matchMedia('(prefers-reduced-motion: reduce), (max-height:500px)');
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
  if(kind==='queue'){
    const full=[0,0,1800,1000,0,0,1800,1000];
    layers.push({bounds:rounds,url:bundles},{bounds:{morning:full},url:morning},{bounds:{early:full},url:early});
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
    const next=await brushes(canvas,small,assets);
    if(id!==revision)return;
    const density=Math.min(2,2080/width,1440/height);
    canvas.width=Math.round(width*density);
    canvas.height=Math.round(height*density);
    paint=next;
    camera=view(small,small?Math.max(795,Math.min(1580,780/ratio)):Math.max(720,Math.min(1210,1800/ratio)));
    if(previous>=0)render(previous);
  }
  new ResizeObserver(()=>resize().catch(fallback)).observe(layer);
  scrollScene(track,render);
  await resize();
}
function fallback(){document.documentElement.classList.remove('motion')}
export function scenes(){
  if(reduced.matches)fallback();
  reduced.onchange=()=>{
    document.documentElement.classList.toggle('motion',!reduced.matches);
    if(!reduced.matches)rise();
    dispatchEvent(new Event('resize'));
  };
  for(const track of document.querySelectorAll<HTMLElement>('[data-field-scene]')){
    const load=()=>{
      if(!motion())reduced.addEventListener('change',load,{once:true});
      else mount(track).catch(fallback);
    };
    onFirstView(track,load,'90% 0px');
  }
}
