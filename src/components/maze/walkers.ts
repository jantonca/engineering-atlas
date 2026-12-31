import {flags} from './flags.ts'
import {stamp} from './corn.ts'

import type {Walker,Scene} from './play.ts'
type Context=CanvasRenderingContext2D
export type Tiles=Record<string,number[]>
export type Sprite=ReturnType<typeof sprite>
export function sprite(ctx:Context,cast:ImageBitmap,tiles:Tiles){
  return (name:string,x=0,y=0,k=1)=>{
    const [left,top,w,h,dx,dy,s]=tiles[name]
    ctx.drawImage(cast,left,top,w,h,x+dx*k,y+dy*k,w/s*k,h/s*k)
  }
}
export function shadow(ctx:Context){
  stamp(ctx,'M-2 1L-34 16L-46 27Q-66 34 -78 32Q-103 44 -100 29Q-93 23 -83 24L-71 19L-68 12L-56 13L-32 9L-16 -1L-7 0L-26 11L6 -1Z','#24193391')
  stamp(ctx,'M-25 0Q-6 -7 27 0Q5 7 -25 0','#2015297a')
}
export function pose(p:Walker){
  const {kind,flag,phone,walk,phase,leaves,kick,yaw,down,wave,look}=p
  const step=Math.round(phase*12+1200)%12
  if(kind==='dog')return walk<.5&&!leaves?'pup'+Math.round(look*6):'dog'+Number(leaves)+step
  const key=kind+Number(flag)+Number(phone)
  if(kick>0)return key+'k'+(Math.ceil(kick*6)-1)
  if(wave>0)return key+'a'+(Math.ceil(wave*4)-1)
  if(Math.abs(yaw)<1)return key+'t'+Math.round(yaw*3)
  if(walk<.5&&!leaves)return key+'s'+(kind==='scout'||!p.id?Math.round(down*6):0)
  return key+(leaves?'h':yaw<0?'b':'w')+step
}
export function walkers(ctx:Context,put:Sprite){
  const flag=flags(ctx)
  return (p:Walker,t:number)=>{
    if(p.flag)flag(p,t,-21,-43,p.aim)
    put(pose(p))
  }
}
export function keeper(ctx:Context,put:Sprite,{look,drop,raise,joy,click,check}:Scene['woman'],t:number,free=false){
  stamp(ctx,'M64 -13L36 -11L1 4L-62 15L-122 36L-158 40Q-182 71 -207 58L-218 42L-200 27L-226 12L-270 6Q-290 -9 -268 -19L-249 -9L-218 -4L-176 10L-129 5L-64 -6L-32 3L-15 -8L27 -19Z','#1f183488')
  stamp(ctx,'M-73 0Q-8 -18 37 0Q1 18 -73 0','#28183487')
  put('boots')
  ctx.translate(0,-104)
  ctx.rotate(-.09*look+.06*check-.027*joy)
  ctx.translate(0,104+8*drop-4*joy+1.5*Math.sin(t*2))
  if(!free){
    ctx.save()
    ctx.translate(61,-205)
    const angle=.69*(1-raise)+.16*click+.14*check+1.65*drop
    ctx.rotate(angle)
    ctx.translate(-61,205)
    put('arm')
    ctx.translate(146,-294+4*click)
    ctx.rotate(-angle*.54)
    put('count'+Number(click>.45))
    if(click>.35){
      ctx.globalAlpha=(click-.35)/.65
      stamp(ctx,'M-33 -39L-53 -52L-49 -59ZM-13 -46L-15 -72L-8 -68ZM9 -45L21 -64L27 -60Z','#fff0ad')
    }
    ctx.restore()
  }
  put('suit')
  ctx.translate(-5-24*look+12*check,-260-10*joy+6*check)
  ctx.rotate(-joy*.23+check*.25+.29*look+.014*Math.sin(2.3*t))
  put(drop>.53?'understood':joy>.72?'grin':joy>.28?'smile':'face'+Math.round(8*look))
}
