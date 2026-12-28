import {drawField} from './drawing';
import type {Stamp, Stroke, View} from './stage';
import type {scene} from './booking';
import tiles from './plates/tiles.json';
import field from './plates/field.webp?url';
import air from './plates/air.webp?url';
import dawn from './plates/dawn.webp?url';
import valley from './plates/valley.webp?url';
import portraitDawn from './plates/small-dawn.webp?url';
import portraitValley from './plates/small-valley.webp?url';

const bounds:Record<string,number[]>=tiles.plan;
const cache=new Map<string,Promise<ImageBitmap>>();
export function image(url:string){
  if(!cache.has(url))cache.set(url,fetch(url).then(async response=>{
    if(!response.ok)throw Error('Missing field artwork');
    return createImageBitmap(await response.blob());
  }));
  return cache.get(url)!;
}

type Layer={bitmap:ImageBitmap; bounds:Record<string,number[]>};
export async function brushes(canvas:HTMLCanvasElement,small:boolean|null,extra:Layer[]=[]){
  const ctx=canvas.getContext('2d',{alpha:false});
  if(!ctx)throw Error('Canvas unavailable');
  // The launch camera has its own taller sky. It needs the actors
  // without also fetching both desktop backgrounds on a phone.
  const skies=small===null?[]:[small?portraitDawn:dawn,small?portraitValley:valley];
  const [sheet,cloth,...land]=await Promise.all([field,air,...skies].map(image));
  const draw:Stamp=(key,x,y,s=1,a=1,sy=s,angle=0,shear=0)=>{
    if(a<=0)return;
    ctx.globalAlpha=a;
    if(key==='dawn'||key==='valley'){
      const h=(small?2360:1320)*sy;
      ctx.drawImage(land[key==='dawn'?0:1],x,y-h,(small?1160:2200)*s,h);
      return;
    }
    const layer=extra.find(item=>item.bounds[key]);
    const [left,top,width,height,dx,dy,w,h]=(layer?.bounds??bounds)[key];
    const sprite=layer?.bitmap??(key.startsWith('silk')&&key!=='silk'+tiles.frames?cloth:sheet);
    if(angle||shear||s<0){
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(angle);
      ctx.transform(s,0,shear,sy,0,0);
      ctx.drawImage(sprite,left,top,width,height,dx,dy,w,h);
      ctx.restore();
    }else ctx.drawImage(sprite,left,top,width,height,x+dx*s,y+dy*sy,w*s,h*sy);
  };
  const stroke:Stroke=(d,c,w,a=1)=>{
    ctx.globalAlpha=a;
    ctx.strokeStyle=c;
    ctx.lineWidth=w;
    ctx.stroke(new Path2D(d));
  };
  return {ctx,draw,stroke,warm:[...land,sheet,cloth]};
}

export async function surface(canvas:HTMLCanvasElement,small:boolean){
  const {ctx,draw,stroke,warm}=await brushes(canvas,small);
  let first=true;
  return (view:View,frame:ReturnType<typeof scene>,wind:number)=>{
    if(first){
      // Submit both sheets and both landscapes on this canvas before
      // playback. The opening sky covers the sample swatches.
      for(const bitmap of warm)ctx.drawImage(bitmap,0,0,32,32,0,0,32,32);
      first=false;
    }
    ctx.setTransform(canvas.width/view.w,0,0,canvas.height/view.h,0,0);
    drawField(draw,stroke,view,frame,wind);
  };
}
