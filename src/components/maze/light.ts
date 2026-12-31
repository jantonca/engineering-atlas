import {surface,type Plant} from './corn.ts'
import {open,ramp} from './maze.ts'
import {walls} from './play.ts'
export const light={
  morning:{soil:['#ffdb9d','#d79d60','#a36543'],sky:'#ffe9c572',sun:'#fffbc273',air:'#72518628',shadow:'#54334b61'},
  noon:{soil:['#ffe0a0','#d4944e','#bf7544'],sky:'#fee49b45',sun:'#fffaaa52',air:'#e88f1909',shadow:'#45294772'},
  dusk:{soil:['#d49053','#ae6039','#814536'],sky:'#ffbc8242',sun:'#ffd98751',air:'#2413354a',shadow:'#241d4291'}
}
export function wash(w:number,h:number,colors:typeof light.dusk){
  const q=surface(w,h)
  sunlight(q,w,h,colors)
  return q.canvas
}
export function sunlight(q:OffscreenCanvasRenderingContext2D|CanvasRenderingContext2D,w:number,h:number,colors:typeof light.dusk){
  const sky=q.createLinearGradient(0,0,0,h)
  sky.addColorStop(0,colors.sky)
  sky.addColorStop(.42,'#ed713000')
  sky.addColorStop(1,colors.air)
  const sun=q.createRadialGradient(w,0,0,w,0,h*.89)
  sun.addColorStop(0,colors.sun)
  sun.addColorStop(1,'#ffae4800')
  for(const gradient of [sky,sun]){
    q.fillStyle=gradient
    q.fillRect(0,0,w,h)
  }
}

// Draw at display resolution on the approach. Magnifying a painted
// gradient magnifies its dithering as well as the edges of each shadow.
export function earth(plants:Plant[],h:number,colors:typeof light.dusk){
  const margin=new Path2D(),tips=new Path2D()
  const shadows=walls.map(()=>new Path2D())
  const dust=[new Path2D(),new Path2D()]
  for(const {x,y,s,d,u,noise,phase,detail,bank} of plants){
    if(!detail)continue
    if(open(d-41,u-60)||open(d-17,u-28)){
      const row=bank===false?walls.findIndex(([a,b])=>d>a-40&&d<b+40):-1
      const shade=row<0?margin:shadows[row]
      const l=s*(66+noise*22)
      const tx=x-l,ty=y+l*.29
      shade.moveTo(x-3*s,y-3*s)
      shade.lineTo(tx+17*s,ty-7*s)
      shade.quadraticCurveTo(tx+5*s,ty-10*s,tx-5*s,ty-2*s)
      shade.lineTo(tx+12*s,ty-3*s)
      shade.lineTo(tx,ty+2*s)
      shade.lineTo(tx+8*s,ty+2*s)
      shade.quadraticCurveTo(tx,ty+6*s,tx-2*s,ty+11*s)
      shade.lineTo(x+3*s,y+2*s)
      shade.closePath()
      if(row>=0)continue
      tips.moveTo(tx+26*s,ty-3*s)
      tips.quadraticCurveTo(tx-7*s,ty-2*s,tx-14*s,ty+7*s)
      tips.lineTo(tx+28*s,ty)
      tips.closePath()
    }
    // Fine flecks, scattered in the same field coordinates as the roots.
    if(noise>.68)continue
    const path=dust[noise>.4?0:1]
    const a=x+Math.sin(phase*5)*95,b=y+Math.sin(x)*48
    path.moveTo(a,b)
    path.lineTo(a+noise*4,b-.3)
    path.lineTo(a-1.6,b+.45)
    path.closePath()
  }
  return (ctx:CanvasRenderingContext2D,w:number,amount:number,cut:number)=>{
    const dirt=ctx.createLinearGradient(0,0,0,h)
    colors.soil.forEach((color,i)=>dirt.addColorStop(i/2,color))
    ctx.globalAlpha=amount
    ctx.fillStyle=dirt
    ctx.fillRect(0,0,w,h)
    ctx.fillStyle=colors.shadow
    ctx.fill(margin)
    for(const [i,shadow] of shadows.entries()){
      const [start,end]=walls[i]
      const rest=1-ramp(start,end+25,cut)
      if(!rest)continue
      ctx.globalAlpha=rest*amount
      ctx.fill(shadow)
    }
    ctx.globalAlpha=amount*.4
    ctx.fill(tips)
    ctx.fillStyle='#ffe4a584'
    ctx.fill(dust[0])
    ctx.fillStyle='#4d1d4766'
    ctx.fill(dust[1])
    ctx.globalAlpha=1
  }
}
