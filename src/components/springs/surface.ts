import tiles from './plates/tiles.json';
import sprites from './plates/cast.webp?url';
import wide from './plates/wide.webp?url';
import portrait from './plates/portrait.webp?url';
import wideSoft from './plates/wide-soft.webp?url';
import portraitSoft from './plates/portrait-soft.webp?url';
import { scene } from './scene';
import type { Frame } from './phone';
import type { Stamp } from './walk';

const boxes:Record<string,number[]>=tiles;
async function image(url:string){
  const img=new Image();
  img.src=url;
  await img.decode();
  return img;
}

export async function surface(canvas:HTMLCanvasElement,small:boolean){
  const ctx=canvas.getContext('2d',{alpha:false});
  if(!ctx)throw Error('Canvas unavailable');
  const [sheet,land,soft]=await Promise.all([sprites,small?portrait:wide,small?portraitSoft:wideSoft].map(image));
  const draw:Stamp=(key,x,y,angle=0,k=1,h=k,shear=0,opacity=1)=>{
    if(opacity<=0)return;
    const [left,top,w,t,dx,dy,density]=boxes[key];
    const r=angle*Math.PI/180, c=Math.cos(r), s=Math.sin(r);
    ctx.globalAlpha=opacity;
    ctx.setTransform(c*k,s*k,c*shear-s*h,c*h+s*shear,x,y);
    ctx.drawImage(sheet,left,top,w,t,dx,dy,w/density,t/density);
  };
  return (frame:Frame,wind:number,close:number)=>{
    const {width,height}=canvas;
    ctx.resetTransform();
    ctx.globalAlpha=1;
    ctx.drawImage(close===1?soft:land,0,0,width,height);
    scene(draw,{width,height,small},frame,wind);
    if(close>0&&close<1){
      ctx.resetTransform();
      ctx.globalAlpha=close;
      ctx.drawImage(soft,0,0,width,height);
    }
  };
}
