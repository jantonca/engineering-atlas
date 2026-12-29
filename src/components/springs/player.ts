import {moving} from './snowcrew.ts';
import {equipment} from './cabin.ts';
import atlas from './plates/cast.webp?url';
import tiles from './plates/tiles.json';
import {scrollScene,beats,motion} from '../../scripts/scenes';
import {starts,position,type Scene,type Label,type Picture} from './view';
import {picture} from './picture';

const files=import.meta.glob<string>(['./day/*.webp','!./day/still-*'],{eager:true,query:'?url',import:'default'});
const portrait=matchMedia('(max-width:760px), (max-aspect-ratio:6/5)');

function annotate(layer:HTMLElement,labels:Label[]){
  while(layer.children.length>labels.length)layer.lastElementChild!.remove();
  for(const [i,label] of labels.entries()){
    const span=layer.children[i] as HTMLElement??layer.appendChild(document.createElement('span'));
    if(span.textContent!==label.text)span.textContent=label.text;
    const style=position(label);
    if(span.className!==label.kind)span.className=label.kind;
    if(span.getAttribute('style')!==style)span.setAttribute('style',style);
  }
}
export async function loadImages(names:Iterable<string>,assets=new Map<string,HTMLImageElement>()){
  await Promise.all([...names].map(async name=>{
    const img=assets.get(name)??new Image();
    if(!assets.has(name))img.src=name==='cast'?atlas:files['./day/'+name+'.webp'];
    assets.set(name,img);
    await img.decode();
  }));
  return assets;
}

export function paintFrame(canvas:HTMLCanvasElement,layer:HTMLElement,assets:Map<string,HTMLImageElement>,{art,labels,small}:Picture){
  const ctx=canvas.getContext('2d',{alpha:false})!;
  const w=canvas.width/100,h=canvas.height/100;
  for(const item of art){
    ctx.globalAlpha=item.alpha;
    if('parts' in item){
      const img=assets.get('cast')!;
      const unit=item.k*Math.min(w/(small?7.8:15),h/(small?10.4:6.4));
      for(const part of item.parts){
        const [left,top,width,height,dx,dy,r]=tiles[part.key as keyof typeof tiles];
        ctx.globalAlpha=part.alpha;
        ctx.setTransform(unit,0,0,unit,item.x*w+part.x*unit,item.y*h+part.y*unit);
        ctx.rotate(part.angle*Math.PI/180);
        ctx.transform(part.w,0,part.shear,part.h,0,0);
        ctx.drawImage(img,left,top,width,height,dx,dy,width/r,height/r);
      }
    }else if('d' in item){
      ctx.setTransform(w/(small?7.8:15),0,0,h/(small?10.4:6.4),0,0);
      if(!item.width){
        ctx.fillStyle=item.fill;
        ctx.fill(new Path2D(item.d));
        continue;
      }
      ctx.strokeStyle=item.fill;
      ctx.lineWidth=item.width;
      ctx.lineCap=ctx.lineJoin='round';
      ctx.stroke(new Path2D(item.d));
    }else{
      const img=assets.get(item.name)!;
      let a=item.w*w,b=item.h*h;
      if(/^(lost|swim-)/.test(item.name)){
        const ratio=img.naturalWidth/img.naturalHeight;
        a=Math.min(a,b*ratio);
        b=a/ratio;
      }
      ctx.setTransform(1,0,0,1,item.x*w,item.y*h);
      ctx.rotate(item.angle*Math.PI/180);
      // Draw a full-size head rising through a fixed waterline.
      const rise=item.aboveWater??1;
      if(rise<1)ctx.drawImage(img,0,0,img.naturalWidth,img.naturalHeight*rise,-a/2,b*(.41-rise),a,b*rise);
      else ctx.drawImage(img,-a/2,-b/2,a,b);
    }
  }
  annotate(layer,labels);
}

export function mount(track:HTMLElement,fallback:()=>void){
  const scene=track.dataset.story as Scene;
  const canvas=track.querySelector('canvas')!;
  const layer=track.querySelector<HTMLElement>('.live')!;
  const schedule=starts[scene];
  const select=beats(track.querySelector('.beats'),schedule);
  const assets=new Map<string,HTMLImageElement>();
  let last=0,revision=0,small=false,loaded=false;
  function render(p:number){
    last=p;
    if(!loaded||!motion())return;
    const i=schedule.filter(v=>p>=v).length-1;
    const t=(p-schedule[i])/((schedule[i+1]??1)-schedule[i]);
    select(p);
    paintFrame(canvas,layer,assets,picture[scene](i,t,small));
  }
  async function resize(){
    const id=++revision;
    const {width,height}=layer.getBoundingClientRect();
    if(!width||!height||!motion())return;
    const mobile=portrait.matches;
    if(!loaded||mobile!==small){
      const names=new Set<string>();
      for(let i=0;i<5;i++){
        for(const item of picture[scene](i,1,mobile).art)if('name' in item)names.add(item.name);
      }
      // Moving props absent from the resting pictures.
      if(scene==='invent')names.add('blur');
      else if(scene==='cost')moving.forEach(name=>names.add(name));
      else names.add('cast');
      if(scene==='predict')names.add('flurry');
      if(scene==='context')equipment.forEach(name=>names.add(name));
      if(scene==='predict'||scene==='ground')names.add('splash');
      if(scene==='ground'){
        names.add('jump');
      }
      await loadImages(names,assets);
    }
    if(id!==revision)return;
    loaded=true;
    small=mobile;
    const density=Math.min(devicePixelRatio,2,2560/width,1792/height);
    canvas.width=Math.round(width*density);
    canvas.height=Math.round(height*density);
    render(last);
  }
  new ResizeObserver(()=>resize().catch(fallback)).observe(layer);
  scrollScene(track,render);
}
