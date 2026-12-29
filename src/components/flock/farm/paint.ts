import {delivery} from './lorry.ts'
import {cameras,dusk} from './evening.ts'
import {world,project} from './map.ts'
import {yard,brushes} from './yard.ts'
import {sprites,shadows,animal,type Sheets} from '../sheep.ts'
import {flock} from './drives.ts'
import type {Track} from '../plan.ts'
import type {View} from './view.ts'
import type {Journey,Moment} from './rules.ts'

export type Materials={land:CanvasImageSource,hands:CanvasImageSource,sheets:Sheets,tracks:Partial<Record<Journey,Track[]>>}
export function painter(c:CanvasRenderingContext2D,art:Materials){
  const pens=sprites(c,art.sheets)
  return (m:Moment,v:View)=>{
    const {width,height,left,top}=v,z=c.canvas.width/width
    const lettering=Math.min(z,(v.small?390:1512)/width)
    c.setTransform(z,0,0,z,-z*left,-z*top)
    c.drawImage(art.land,-world.width/2,-world.height/2,world.width,world.height)
    const {line,dot}=brushes(c)
    // The net is open to the field on the left.
    const post=(y:number)=>project(10,y,2)
    for(let j=0;j<=22;j++){
      const y=14.9+j*.29
      line(post(y),project(11.5,y,0),.017,'#ffffe7a6')
    }
    for(let j=0;j<=10;j++)line(project(10+.15*j,14.9,2-.2*j),project(10+.15*j,21.28,2-.2*j),.019,'#ffffffb5')
    for(const y of [14.9,21.28])line(post(y),project(10,y),.106,'#fffeea')
    line(post(14.9),post(21.28),.102,'#ffffec')
    if(m.scene==='route')cameras(c,m)
    const sheep=flock(art.tracks[m.journey]!,m)
    if(m.scene==='route'){
      shadows(c,sheep.filter(a=>a.feet.length))
      for(const a of sheep)if(!a.feet.length){
        dot([a.X+.13,a.Y-.08],.65*a.k*82,'#101e328f',.23)
        dot([a.X,a.Y-.05],.49*a.k*82,'#08162194',.135)
        line([a.X-.3,a.Y-.03],[a.X-.46,a.Y-.02],.072,'#231e2a')
      }
    }else shadows(c,sheep)
    yard(c,m,lettering)
    const [X,Y]=project(...v.person),k=.0136
    c.drawImage(art.hands,v.pose*330,0,330,235,X-80*k,Y-165*k,330*k,235*k)
    let truck=m.scene==='note'
    const bumper=project(m.lorryX,m.lorryY+2.16)[1]
    for(const a of sheep){
      if(truck&&a.Y>bumper){delivery(c,m);truck=false}
      if(a.X>left-1&&a.X<left+width+1&&a.Y>top-.4&&a.Y<top+height+1.6)animal(c,a,pens,z,-left,-top)
    }
    if(truck)delivery(c,m)
    if(m.request!==4||m.arm===0)yard(c,m,lettering,true)
    const light=c.createLinearGradient(left,top,left+width,top+height)
    light.addColorStop(0,m.scene==='note'?'#fff4d447':'#fff98f1c')
    light.addColorStop(1,m.scene==='note'?'#267ab12a':'#10335412')
    c.fillStyle=light;c.fillRect(left,top,width,height)
    if(m.scene==='route')dusk(c,m,v)
    if(m.flash){
      c.fillStyle='rgba(255,243,198,'+m.flash*.69+')'
      c.fillRect(left,top,width,height)
    }
  }
}
