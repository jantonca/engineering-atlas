import {delivery} from './lorry.ts'
import {cameras,dusk} from './evening.ts'
import {world,project} from './map.ts'
import {yard,brushes} from './yard.ts'
import {sprites,shadows,animal,type Sheets} from '../sheep.ts'
import {flock,hitchhiker} from './drives.ts'
import type {Track} from '../plan.ts'
import type {View} from './view.ts'
import {ease} from '../math.ts'
import {returned,type Journey,type Moment} from './rules.ts'

export type Materials={land:CanvasImageSource,barn:CanvasImageSource,hands:CanvasImageSource,sheets:Sheets,tracks:Partial<Record<Journey,Track[]>>}
export function painter(c:CanvasRenderingContext2D,art:Materials){
  const pens=sprites(c,art.sheets)
  // The first picture can be built layer by layer before it comes into view.
  // During scrolling draw the same layers in a single pass.
  function* layers(m:Moment,v:View,staged=false){
    const {width,height,left,top}=v,z=landscape(c,v,art)
    if(staged)yield
    buildings(c,v,art)
    if(staged)yield
    const lettering=Math.min(z,(v.small?390:1512)/width)
    const {line,dot}=brushes(c)
    if(m.scene==='route')cameras(c,m)
    const sheep=flock(art.tracks[m.journey]!,m)
    if(m.scene==='note')delivery(c,m,true)
    const passenger=m.scene==='note'&&m.travel>.58?sheep.find(a=>a.id===hitchhiker):undefined
    shadows(c,sheep.filter(a=>a.feet.length&&a!==passenger))
    for(const a of sheep)if(!a.feet.length){
      dot([a.X+.13,a.Y-.08],.65*a.k*82,'#101e328f',.23)
      dot([a.X,a.Y-.05],.49*a.k*82,'#08162194',.135)
      line([a.X-.3,a.Y-.03],[a.X-.46,a.Y-.02],.072,'#231e2a')
    }
    if(staged)yield
    yard(c,m,lettering)
    function draw(a:typeof sheep[number]){
      animal(c,a,pens,z,-left,-top)
    }
    if(m.scene==='route'&&m.inBarn>returned-10&&m.i<3){
      // Only the front of the returned flock is visible through the door.
      c.save()
      c.beginPath()
      for(const [x,h] of [[-9.71,.12],[-9.71,2.49],[-6.06,2.49],[-6.06,.12]])c.lineTo(...project(x,-2.6,h))
      c.clip()
      for(let j=0;j<7;j++){
        const [X,Y]=project(-9.39+j%4*.94+.14*Math.sin(j*5)+(j>=4?.46:0),-3.08+Math.floor(j/4)*.82+.09*Math.sin(j*34))
        const rise=ease(returned-10+j,returned-7+j,m.inBarn)
        if(!rise)continue
        const a=sheep[0],face=.79*Math.sin(m.p*11+j*4)
        c.globalAlpha=rise
        draw({...a,X,Y:Y-(1-rise)*.52,k:.012,theta:.26,fx:.26,fy:.97,face,headX:9+19*Math.sin(face),headY:-58+6*Math.sin(j+m.p*17),eat:0,coat:j%3,bob:0,booked:0})
      }
      c.restore()
    }
    const [X,Y]=project(...v.person),k=.0136
    c.drawImage(art.hands,v.pose*330,0,330,235,X-80*k,Y-165*k,330*k,235*k)
    if(staged)yield
    let batch=0
    let truck=m.scene==='note'
    const bumper=project(m.lorryX,m.lorryY+2.16)[1]
    for(const a of sheep){
      if(a===passenger)continue
      if(truck&&a.Y>bumper){delivery(c,m);truck=false}
      if(a.X>left-1&&a.X<left+width+1&&a.Y>top-.4&&a.Y<top+height+1.6){
        draw(a)
        if(staged&&++batch%10===0)yield
      }
    }
    if(truck)delivery(c,m)
    if(passenger)draw(passenger)
    if(m.request!==4||m.arm===0)yard(c,m,lettering,true)
    if(m.scene==='limits'&&m.i===2&&m.request===4){
      const leader=sheep.find(a=>!a.id)!
      // The muzzle clears the rail while the shoulders stay behind it.
      const tile=Math.round(leader.face*72/(2*Math.PI))
      const x=leader.X+leader.k*leader.headX,y=leader.Y+leader.k*leader.headY
      pens.head(tile,0,x,y,leader.k*1.14)
      pens.twitch(tile,leader.flick*2,x,y,leader.k*1.14)
    }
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
  function draw(m:Moment,v:View){layers(m,v).next()}
  return Object.assign(draw,{layers})
}

function landscape(c:CanvasRenderingContext2D,v:View,art:Materials){
  const {width,left,top}=v,z=c.canvas.width/width
  c.setTransform(z,0,0,z,-z*left,-z*top)
  c.drawImage(art.land,-world.width/2,-world.height/2,world.width,world.height)
  return z
}

function buildings(c:CanvasRenderingContext2D,v:View,art:Materials){
  const {width,height,left,top}=v
  if(left<0&&left+width>-13&&top<3&&top+height>-7)c.drawImage(art.barn,-13,-7,13,10)
  const {line}=brushes(c)
  // The net is open to the field on the left.
  const post=(y:number)=>project(10,y,2)
  for(let j=0;j<=22;j++){
    const y=14.9+j*.29
    line(post(y),project(12.52,y,0),.017,'#ffffe7a6')
  }
  for(let j=0;j<=10;j++)line(project(10+.252*j,14.9,2-.2*j),project(10+.252*j,21.28,2-.2*j),.019,'#ffffffb5')
  for(const y of [14.9,21.28])line(post(y),project(10,y),.106,'#fffeea')
  line(post(14.9),post(21.28),.102,'#ffffec')
}

export function ground(c:CanvasRenderingContext2D,v:View,art:Materials){
  const z=landscape(c,v,art)
  buildings(c,v,art)
  return z
}
