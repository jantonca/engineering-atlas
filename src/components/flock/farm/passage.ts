import {ease,mix,randomStream,delta,tau} from '../math.ts'
import {footsteps,hz} from '../gait.ts'
import type {Track} from '../plan.ts'
import {count,type Gate} from './rules.ts'
import {through} from './stop.ts'
import {crossings} from './map.ts'
import type {Point} from '../field.ts'

const frames=hz*12
const {sin,cos,atan2,PI}=Math
// In the first gap 24 sheep are clear of the near gate. Keep the second
// group behind its stop line until the motor has heard from the app.
export const hold=.375
function line(id:number){
  const r=randomStream(30706+id*3771)
  const leading=id<through
  const rank=leading?id/through:(id-through)/(count-through)
  const side=(r()-.5)*2,bank=(r()-.5)*2
  const start=.02+rank*.117+(leading?0:hold)
  const near=leading?.086+.124*rank:.475+.174*rank
  const finish=leading?.475+.117*rank:.821+.15*rank
  const wait=1+rank*4.26+(leading?0:5)+r()*.67
  const end=1.17+(1-rank)*3.35+(leading?3.4:0)+r()*.47
  const wander=sin(id*7.27)
  return (t:number,road:boolean):Point=>{
    const stop=-wait-(road?2.64:0)+(leading?0:4.87*ease(.053,hold,t))
    const u=t<near?mix(stop,.0,ease(start,near,t)):mix(0,end+(road?8.69:0),ease(near,finish,t))
    const lane=side*(road?2.92:1.82)
    const out=ease(1.37,6.75,u-(road?6:0)),spread=ease(.76,6.23,-u)
    const x=mix(lane+spread*(1.54*bank+1.49*sin(rank*9)),bank*(road?5.44:4.15)+1.42*wander,out)
    return [x+.36*sin(id*43+u*.79)+.29*sin(1.19*u+id*.56),u]
  }
}

// Keep neighbours apart before planting the feet. Coordinates are local to
// the chosen gate. The crossing and the return use the same hoof paths.
export function passage(gate:Gate,back=false){
  const {x,y,heading,gap}=crossings[gate-1],road=gate===2
  const array=()=>new Float32Array(frames+1)
  const rand=randomStream(877)
  const paths=Array.from({length:count},(_,id)=>line(id))
  const group:Track[]=paths.map((_,id)=>({id,scale:id?.85+.1*rand():1.07,coat:id===19?3:id%3,phase:tau*rand(),notice:0,start:0,end:12,crossed:0,feedingDelay:0,
    x:array(),y:array(),yaw:array(),stride:array(),trot:array(),legs:[]}))
  const pos=paths.map(()=>[0,0])
  for(let j=0;j<=frames;j++){
    const t=j/frames
    for(const [id,route] of paths.entries()){
      const [x,y]=route(t,road),[u,v]=route(t-1/frames,road)
      pos[id]=[x+(j?.86*(pos[id][0]-u):0),y+(j?.86*(pos[id][1]-v):0)]
    }
    for(let n=0;n<8;n++){
      for(let a=0;a<count;a++)for(let b=0;b<a;b++){
        const A=pos[a],B=pos[b],dx=A[0]-B[0],dy=A[1]-B[1],d=dx*dx+dy*dy
        if(d>.98||d===0)continue
        const w=Math.max(0,.936/Math.sqrt(d)-1)*(b?.5:1)
        A[0]+=dx*w;A[1]+=dy*w
        if(b){B[0]-=dx*w;B[1]-=dy*w}
      }
      for(let id=0;id<count;id++){
        const a=pos[id]
        if(id>=through&&t<=hold||j===0)a[1]=Math.min(-.81,a[1])
        if(id<through&&t>=hold)a[1]=Math.max(.84,a[1])
        if(t>=(id<through?.59:1))a[1]=Math.max((road?6:0)+.86,a[1])
        const edge=gap-.49+2.68*(ease(-.44,-4.8,a[1])+ease(.54,5,a[1]-(road?6:0)))
        a[0]=Math.min(edge,Math.max(-edge,a[0]))
        if(road){
          // Leave both leaves room to swing before setting the flock in motion.
          const clearance=Math.sqrt(Math.max(0,(gap+.52)**2-(gap-Math.abs(a[0]))**2))
          if(a[1]<0)a[0]=Math.min(3.72,a[0])
          const stand=1-ease(0,.069,t-(id<through?0:hold))
          if(stand)a[1]=Math.min(a[1],-stand*clearance)
          const clear=ease(.81,.953,t)
          if(clear)a[1]=Math.max(a[1],6+clear*clearance)
        }
      }
    }
    for(const a of group){
      const [u,v]=pos[a.id],k=back?frames-j:j
      a.x[k]=x+u*cos(heading)+v*sin(heading)
      a.y[k]=y-u*sin(heading)+v*cos(heading)
    }
  }
  for(const a of group){
    const start=heading+(back?PI:0)
    for(let j=0;j<=frames;j++){
      const lo=Math.max(0,j-4),hi=Math.min(frames,j+4)
      const dx=a.x[hi]-a.x[lo],dy=a.y[hi]-a.y[lo]
      const next=Math.hypot(dx,dy)<.06?start+1.34*sin(a.phase*6):atan2(dx,dy)
      const prev=j?a.yaw[j-1]:next
      a.yaw[j]=prev+Math.max(-.2,Math.min(.2,delta(prev,next)))
    }
    footsteps(a)
  }
  return group
}
