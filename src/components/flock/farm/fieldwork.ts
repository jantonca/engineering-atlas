import {ground,type Materials} from './paint.ts'
import type {Track} from '../plan.ts'
import {type Sheep} from '../scene.ts'
import {delivery} from './lorry.ts'
import {flock,hitchhiker} from './drives.ts'
import {brushes,yard,type Yard} from './yard.ts'
import {project} from './map.ts'
import {sprites,shadows,animal} from '../sheep.ts'
import type {View} from './view.ts'

export type Surface=CanvasRenderingContext2D
export type Routes={out:Track[][],back:Track[][]}
export type FarmArt=Materials&Routes&{motorist:CanvasImageSource}
type Work={gates:Yard,lorry?:Parameters<typeof delivery>[1],sheep:Sheep[],before?():void,after?():void,light?:number}
export function herd(tracks:Track[],p:number,travel:number,time?:(id:number)=>number,look=0,shake=0){
  return flock(tracks,{scene:'passage',journey:'drive',i:0,p,q:p,travel,time,look,shake})
}
export function fieldwork(c:Surface,art:FarmArt){
  const pens=sprites(c,art.sheets)
  const {dot,glow}=brushes(c)
  return (v:View,work:Work)=>{
    const {left,top,width,height}=v,z=ground(c,v,art)
    const {sheep,gates,light=0}=work
    const scale=Math.min(z,(v.small?390:1512)/width)
    if(light){
      c.fillStyle='rgba(18,25,74,'+light*.49+')';c.fillRect(left,top,width,height)
      const [x,y]=project(-7.9,-2.6,3.6)
      glow([x,y],2.38,'#ffd25d')
      for(const u of [-.27,.27])for(const a of [-.155,.155]){
        c.fillStyle='#fff1a8';c.fillRect(x+u-.212,y+a-.12-u*.11,.428,.24)
      }
    }
    const {lorry}=work
    const rider=lorry&&lorry.travel>.58?sheep.find(a=>a.id===hitchhiker&&Math.abs(a.X-lorry.lorryX)<3):undefined
    if(lorry)delivery(c,lorry,true)
    shadows(c,rider?sheep.filter(a=>a!==rider):sheep)
    for(const a of sheep)if(!a.feet.length)dot([a.X,a.Y-.05],.47,'#16193093',.135)
    yard(c,gates,scale)
    work.before?.()
    const [X,Y]=project(...v.person),k=.0136
    c.drawImage(art.hands,v.pose*330,0,330,235,X-80*k,Y-165*k,330*k,235*k)
    const bumper=lorry?project(lorry.lorryX,lorry.lorryY+2.16)[1]:0
    let truck=lorry
    for(const a of sheep){
      if(a===rider)continue
      if(truck&&a.Y>bumper){delivery(c,truck);truck=undefined}
      if(a.X>left-1&&a.X<left+width+1&&a.Y>top-.4&&a.Y<top+height+1.6)
        animal(c,a,pens,z,-left,-top)
    }
    if(truck)delivery(c,truck)
    if(rider)animal(c,rider,pens,z,-left,-top)
    if(!gates.arm||gates.request!==4)yard(c,gates,scale,true)
    work.after?.()
  }
}
export function wash(c:Surface,v:View,flash:number){
  if(!flash)return
  c.fillStyle='rgba(255,246,202,'+flash*.78+')'
  c.fillRect(v.left,v.top,v.width,v.height)
}
