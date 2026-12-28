import { beats, motion, scrollScene } from '../../scripts/scenes';
import { time } from './gather';
import { story, startsFor, type Story } from './storyboard';
import { dimensions, margins, type Stamp } from './trace';
import { image, surface, plan } from './surface';
import bounds from './plates/story.json';
import sheet from './plates/story.webp?url';

const backgrounds=import.meta.glob<string>('./plates/*{plaza,street,day,alert5}.webp',
  { eager:true,query:'?url',import:'default' });
const tiles: Record<string,number[]>=bounds;
const phone=matchMedia('(max-width: 760px), (max-aspect-ratio: 6/5)');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const images = new Map<string,Promise<ImageBitmap>>();
function load(url:string){
  if(!images.has(url)) images.set(url,image(url));
  return images.get(url)!;
}

export function playback(track:HTMLElement) {
  const kind=track.dataset.squareScene as Story;
  const canvas=track.querySelector('canvas')!;
  const timing=startsFor(kind);
  const select=beats(track.querySelector('.beats'),timing);
  const labels=[...track.querySelectorAll<HTMLElement>('.label')];
  const heights=plan.group.map(a=>a[2]);
  let render: ((p:number,reverse:boolean)=>void)|undefined;
  let previous=0;
  let resize:ResizeObserver|undefined;
  let registered=false;
  async function mount(){
    if(reduce.matches)return;
    const small=phone.matches;
    const {w,h}=dimensions(small);
    const layers:Record<string,ImageBitmap>={};
    const names=['street','plaza',kind==='trace'?'alert5':'day'];
    const [{ctx,draw},sprites]=await Promise.all([surface(canvas),load(sheet),
      ...names.map(async name=>{
        const url=backgrounds['./plates/'+(small?'phone-':'')+name+'.webp'];
        layers[name==='alert5'?'join':name]=await load(url);
      })]);
    if(phone.matches!==small||reduce.matches)return;
    const paint=story(kind,small,heights);
    const {mx,my}=margins(small);
    let scale=1;
    const fit=()=>{
      const rect=canvas.getBoundingClientRect();
      if(!rect.width||!rect.height)return;
      const density=Math.min(2,(small?1480:860)/rect.height);
      canvas.height=Math.round(rect.height*density);
      canvas.width=Math.round(rect.width*density);
      const sx=canvas.width/w,sy=canvas.height/h;
      // Fit the stage inside the extended paving. Use the same unit on
      // both axes for every layer, and anchor the HTML to that same view.
      scale=Math.max(Math.min(sx,sy),canvas.width/(w+2*mx),canvas.height/(h+2*my));
      track.style.setProperty('--fx',String(scale/sx));
      track.style.setProperty('--fy',String(scale/sy));
      render?.(previous,false);
    };
    const stamp:Stamp=(key,x,y,k=1,a=1,flip=1,stretch=1,angle=0,clip=1,shear=0)=>{
      if(a<=0)return;
      if(key==='night'){
        ctx.globalAlpha=a;
        ctx.fillStyle='#071a30';
        ctx.fillRect(-mx,-my,w+2*mx,h+2*my);
        return;
      }
      const tile=tiles[key];
      if(!tile){
        if(!layers[key])return draw(key,x,y,k,a,flip,stretch);
        ctx.globalAlpha=a;
        if(key==='join'){
          const layer=layers[key];
          const fit=Math.max(canvas.width/layer.width,canvas.height/layer.height)/scale;
          const rw=layer.width*fit,rh=layer.height*fit;
          ctx.drawImage(layer,(w-rw)/2,(h-rh)/2,rw,rh);
        }else ctx.drawImage(layers[key],-mx,-my,w+2*mx,h+2*my);
        return;
      }
      const [u,v,sw,sh,dx,dy,z]=tile;
      ctx.globalAlpha=a;
      const transform=angle||shear||flip<0;
      if(transform){
        ctx.save();
        ctx.translate(x,y);
        ctx.rotate(angle*Math.PI/180);
        ctx.transform(flip,shear,0,1,0,0);
        x=y=0;
      }
      const left=clip<0?1+clip:0;
      const width=sw*Math.abs(clip);
      ctx.drawImage(sprites,u+left*sw,v,width,sh,x+(dx+left*sw/z)*k,y+dy*k*stretch,width*k/z,sh*k*stretch/z);
      if(transform)ctx.restore();
    };
    render=(p,reverse)=>{
      ctx.setTransform(scale,0,0,scale,(canvas.width-w*scale)/2,(canvas.height-h*scale)/2);
      paint(stamp,p,reverse);
      const {beat,t}=time(p,timing);
      select(p);
      for(const el of labels){
        if(Number(el.dataset.beat)!==beat)continue;
        el.style.setProperty('--shown',t>=Number(el.dataset.at)?'1':'0');
      }
    };
    if(!registered&&motion()){
      registered=true;
      scrollScene(track,p=>{
        if(!reduce.matches)render?.(p,p<previous);
        previous=p;
      });
    }
    track.classList.add('ready');
    resize?.disconnect();
    resize=new ResizeObserver(fit);
    resize.observe(canvas);
    fit();
  }
  const prepare=()=>mount().catch(()=>document.documentElement.classList.remove('motion'));
  prepare();
  phone.addEventListener('change',prepare);
  reduce.addEventListener('change',prepare);
}
