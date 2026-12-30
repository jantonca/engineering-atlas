import {angle,project} from './map.ts'
import {count,missing,rankOf,homeTime,type Journey,type Moment} from './rules.ts'
import {clamp,delta,ease,mix,randomStream,tau} from '../math.ts'
import {footsteps,hooves,hz,sample} from '../gait.ts'
import type {Point} from '../field.ts'
import {flockAt,type Patch,type Track} from '../plan.ts'
import type {Sheep} from '../scene.ts'

const {sin,cos,atan2}=Math
function meadow(journey:Journey){
  const low=journey==='low',rand=randomStream(low?325:327)
  const finish=11
  const patches:Patch[]=Array.from({length:count},(_,i)=>{
    if(!i)return [-.4,10,1.09,low?-1:1.24]
    const [x,y]=low?[[-2,9],[2,5],[0,2.5],[1,12]][i%4]:[[-5,6],[3,8],[.5,3],[5.5,4],[-2,11]][i%5]
    return [x+rand()*4-2,y+rand()*3-1.5,undefined,rand()*3.6-1.8]
  })
  const obstacles=Array.from({length:(finish+1)*hz+1},()=>[])
  const start=(id:number,x:number,y:number):Point=>id?
    [low?.76*x-1.28:.8*x-.28,y]:[x,-.87]
  return flockAt({angle:angle+(low?-Math.PI/2:0),patches,start,obstacles,finish},
    {gap:2.6,openAngle:1.84,walk:.48,gateTime:1.17,follow:1.64,rush:2.5},count)
}


const frames=hz*10
type Drive=Exclude<Journey,'pitch'|'low'>
const net:Point[]=[[10.86,18.35],[11.13,16.85],[11.37,19.73]]
export const hitchhiker=7
// The inner bank of the stream travels less far round the bend. Fan out
// in the meadow, then aim each animal at its own place in the doorway.
function path(journey:Drive,id:number,rand:()=>number){
  if(journey==='home'){
    if(missing.includes(id))return ()=>net[missing.indexOf(id)]
    const rank=rankOf(id),lane=rand()*2.85-1.43,r=3.95+lane
    const start=17.15+Math.PI*r+rank*.163+rand()*1.2
    const bank=2.6*sin(rank*.23)+rand()*4-2
    return (q:number):Point=>{
      const d=(homeTime(rank)-q)*mix(start/homeTime(rank),53,ease(.02,.58,q))
      if(d<1.7)return [-7.9-lane,-2.6+d]
      const a=(d-1.7)/r
      if(a<Math.PI)return [-3.95-r*cos(a),-.9+r*sin(a)]
      const y=-.9-(a-Math.PI)*r
      return [lane+bank*ease(-15,-21,y)+.44*sin(id+y*.44)*ease(-1,-5,y),y]
    }
  }
  // Use the same loose groups at the road until the choice of destination.
  const patch=[[-1.54,-6.8],[2.1,-5.74],[.14,-2.73],[4.42,.4],[-2.4,1.78],[2,-7.4]][id%6]
  const x=patch[0]+(rand()-.5)*3.64,y=patch[1]+(rand()-.5)*2.76
  if(journey==='lorry'){
    if(!id)return (q:number):Point=>[-.8+1.07*ease(0,.91,q),.7-1.96*ease(.12,.92,q)]
    if(id===hitchhiker)return (q:number):Point=>[1.77-1.91*ease(.61,.84,q),-5.66-.63*ease(.35,.92,q)]
    const sign=x<0?-1:1
    const gap=rand(),destination=1.52+gap*1.61
    const end=y-4.35-rand()*3.62
    return (q:number):Point=>{
      const u=ease(.04,.46,q),v=ease(.26,.98,q)
      const out=mix(y,end,v)
      const width=destination+.29*sin(out+id)+ease(-6,-1,out)*(gap*2.15-.6)
      return [mix(x,sign*width,u),out]
    }
  }
  if(!id)return (q:number):Point=>[.24-.74*q,-8.05-9*q]
  const aim=rand()*5.8-2.9
  return (q:number):Point=>{
    const move=clamp((q-.013*(y+8))/(1-.013*(y+8)))
    return [mix(x,aim,ease(0,.83,move))+.26*sin(id+move*6)*move,y-9*move]
  }
}

// Resolve neighbours together, before planting hooves. Carry part of each
// correction forward so a pair pass on the same side in successive frames.
function settle(group:Track[],j:number,drive:Drive){
  const q=j/frames
  for(let pass=0;pass<10;pass++){
    for(const a of group){
      const i=a.id
      if(drive==='home'&&(missing.includes(i)||q>homeTime(rankOf(i))))continue
      for(let k=0;k<i;k++){
        const b=group[k],dx=a.x[j]-b.x[j],dy=a.y[j]-b.y[j]
        if(Math.abs(dx)>1.15||Math.abs(dy)>1.15)continue
        if(drive==='lorry'&&q>.64&&(k===hitchhiker||i===hitchhiker))continue
        const d=Math.hypot(dx,dy)||.001
        const gap=(a.scale+b.scale)*.505
        if(d>=gap)continue
        const f=(gap-d)/d,h=k===0||drive==='lorry'&&k===hitchhiker?1:.5
        a.x[j]+=dx*f*h;a.y[j]+=dy*f*h
        b.x[j]-=dx*f*(1-h);b.y[j]-=dy*f*(1-h)
      }
    }
    for(const a of group){
      const x=a.x[j],y=a.y[j],sign=Math.sign(x)||1
      if(drive==='home'){
        if(missing.includes(a.id))continue
        if(!j)a.y[j]=Math.min(y,-15.72)
        if(y<3.5&&x<-4.5&&y>-8){
          const width=1.47+2.13*ease(-.83,3.5,y)
          a.x[j]=Math.min(-7.9+width,Math.max(-7.9-width,x))
          if(q<homeTime(rankOf(a.id)))a.y[j]=Math.max(y,-2.6)
          continue
        }
      }else if(drive==='lorry'){
        if(a.id!==hitchhiker&&a.id){
          const keepClear=ease(.05,.36,q)*ease(-1.1,-2.34,y)
          a.x[j]=sign*Math.max(Math.abs(x),1.56*keepClear)
        }
        const flare=2*ease(-3.79,-1.95,y)
        a.x[j]=Math.max(-3.79-flare,Math.min(3.74+flare,a.x[j]))
      }
      if(drive!=='home')a.y[j]=Math.max(y,-8.32-12*(drive==='lorry'?ease(.26,1,q):q))
      const width=3.46+3.61*(ease(-8,-4,y)+ease(-16,-20,y))
      a.x[j]=Math.min(width,Math.max(-width,a.x[j]))
    }
  }
}
function plan(journey:Drive){
  const routes=Array.from({length:count},(_,id)=>path(journey,id,randomStream(2147+id*3571)))
  const array=()=>new Float32Array(frames+1),rand=randomStream(377)
  const group:Track[]=routes.map((_,id)=>({id,scale:id?.87+rand()*.11:1.04,coat:id===19?3:id%3,phase:tau*rand(),
    notice:0,start:0,end:10,crossed:0,feedingDelay:0,
    x:array(),y:array(),yaw:array(),stride:array(),trot:array(),legs:[]}))
  for(let j=0;j<=frames;j++){
    for(const p of group){
      const route=routes[p.id]
      const [x,y]=route(j/frames)
      const [u,v]=route((j-1)/frames)
      p.x[j]=x+(j?.84*(p.x[j-1]-u):0)
      p.y[j]=y+(j?.84*(p.y[j-1]-v):0)
    }
    settle(group,j,journey)
  }
  for(const p of group){
    // Ease the shoulder into a squeeze instead of snapping to the rail.
    for(const values of [p.x,p.y]){
      const points=values.slice()
      for(let j=2;j<frames-1;j++)values[j]=(points[j-2]+4*points[j-1]+6*points[j]+4*points[j+1]+points[j+2])/16
    }
    const waiting=(journey==='home'?0:Math.PI)+(p.id?1.48*sin(p.phase*4):-.45)
    for(let j=0;j<=frames;j++){
      const lo=Math.max(0,j-6),hi=Math.min(frames,j+6)
      const next=atan2(p.x[hi]-p.x[lo],p.y[hi]-p.y[lo])
      const move=ease(0,journey==='lorry'?44:18,j)
      let yaw=waiting+move*delta(waiting,next)
      if(journey==='lorry'){
        if(!p.id)yaw=Math.PI-.48+.65*ease(.45,.88,j/frames)
        else if(p.id===hitchhiker)yaw=-1.73+.47*ease(.62,.92,j/frames)
        else yaw+=delta(yaw,Math.PI+sin(p.phase*3)*1.26)*ease(.82,.98,j/frames)
      }
      p.yaw[j]=j?p.yaw[j-1]+Math.max(-.23,Math.min(.23,delta(p.yaw[j-1],yaw))):yaw
    }
    footsteps(p)
  }
  return group
}
export const drove=(journey:Journey)=>journey==='pitch'||journey==='low'?meadow(journey):plan(journey)

// Leave the lorry parked. Turn on the spot, follow the same lanes past
// the cab, then move well into the yard so both leaves can swing shut.
export function recall(lorry:Track[]){
  return lorry.filter(a=>a.id!==hitchhiker&&a.id!==0).map(a=>{
    const array=()=>new Float32Array(frames+1)
    const track:Track={...a,x:array(),y:array(),yaw:array(),stride:array(),trot:array(),legs:[]}
    const {x,y,yaw}=track
    for(let j=0;j<=frames;j++){
      const t=j/frames
      const k=frames*(1-.64*ease(.13,.94,t))
      const lane=sample(a.x,k)
      const row=sample(a.y,k)
      // Those already in the yard need less room to clear the motor.
      // Keep the front of the flock short of the trees by the pitch.
      y[j]=row+(4.4-1.82*ease(-8.5,3,row))*ease(.38,1,t)
      x[j]=Math.sign(lane)*Math.max(Math.abs(lane),1.57*ease(-1,-2.4,y[j])*ease(0,.2,t))
    }
    yaw[0]=a.yaw[frames]
    for(let j=1;j<=frames;j++){
      const end=Math.min(frames,j+6)
      const heading=atan2(x[end]-x[j],y[end]-y[j])
      yaw[j]=yaw[j-1]+Math.max(-.19,Math.min(.19,delta(yaw[j-1],heading)))
    }
    footsteps(track)
    return track
  })
}

type Passage={scene:'passage',journey:'drive',i:number,p:number,q:number,travel:number,
  time?:(id:number)=>number,shake?:number,look?:number}
export function flock(tracks:Track[],m:Moment|Passage){
  const list:Sheep[]=[]
  const last=tracks[0].x.length-1
  const field={angle:angle+(m.journey==='low'?-Math.PI/2:0),ground:(x:number,y:number)=>{
    const point=m.journey==='low'?project(-13-y,2+x):m.journey==='pitch'?project(x,10+y):project(x,y)
    return [...point,1]
  }}
  for(const p of tracks){
    const {id,phase,coat}=p
    const trip=m.scene==='passage'?m:undefined
    const t=(trip?.time?.(id)??m.travel)*last
    const lost=m.journey==='home'&&missing.includes(id)
    if(m.journey==='home'&&!lost&&m.travel>=homeTime(rankOf(id)))continue
    const cargo=m.journey==='lorry'&&id===hitchhiker
    let waiting=0
    if(m.journey==='home'&&m.i===1){
      waiting=1-ease(.16,.3,m.p)+ease(.46,.56,m.p)*(1-ease(.62,.69,m.p))
    }else if(m.journey==='high'||m.journey==='lorry')waiting=1-ease(0,.14,m.travel)
    if(trip)waiting=1-ease(.005,.21,Math.abs(sample(p.stride,t+3)-sample(p.stride,t-3)))
    const rest=lost?1:id&&id%8===3&&!(trip&&coat===3)?waiting:0
    const x=sample(p.x,t),y=sample(p.y,t),a=lost?-1.28+.23*(id%3):sample(p.yaw,t),s=sample(p.stride,t)
    const [X,Y]=field.ground(x,y),k=p.scale/82
    const shake=(trip?.shake??0)*sin(m.p*269+phase*8)
    const theta=a+field.angle+.14*shake,fx=sin(theta),fy=cos(theta)
    const walk=lost?0:(1-waiting)*ease(0,.35,Math.abs(sample(p.stride,t+3)-sample(p.stride,t-3)))
    const jaw=phase+26*(m.scene==='route'?m.p:m.q)
    const bob=21*rest-4*shake+walk*2.4*cos(2*tau*s-phase)
    const feeding=cargo?ease(.84,.96,m.travel):id&&id%3===1?waiting*(1-ease(.02,.26,m.scene==='note'?m.detour:0)):0
    const eat=Math.max(feeding,ease(p.end,p.end+.65,t/hz))*(.96+.04*sin(jaw))
    const glance=!id&&m.scene==='limits'&&m.i===4?2.53*ease(.16,.39,m.p)*(1-ease(.56,.71,m.p)):0
    let face=theta+glance+(.57-.47*walk)*sin(phase+6*m.p)
    let lift=0
    if(lost&&!id)face=mix(-1.32,-.22+.19*sin(jaw*.44),ease(.56,.76,m.p))
    if(m.scene==='note'){
      const aim=atan2(m.lorryX-x,m.lorryY-y)+angle
      const look=m.i===4?ease(.085,.69,m.detour):.55*ease(.02,.43,m.travel)
      if(!cargo||m.i===4)face+=delta(face,aim)*look
      if(!id){
        face=m.i===4?theta+delta(theta,aim)*look:Math.PI-.76+.84*ease(.52,.86,m.travel)
        lift=14*ease(.66,.93,m.travel)
      }
    }
    const refusal=!id&&m.scene==='limits'&&m.i===2&&m.request===4
    if(refusal){face=.54+.31*sin(jaw);lift=22*ease(.456,.56,m.p)}
    if(trip?.look)face+=delta(face,0)*trip.look
    face+=.37*shake
    const down=clamp(eat+.1*walk)*(1-(trip?.look??0))
    const headX=27*fx+(15+6*eat)*sin(face)
    const headY=.6*(27*fy+15*cos(face))-65+44*down+bob+rest*5-lift
    const feet=rest>.75?[]:hooves(field,p,s,x,y,a,X,Y,k)
    const leap=cargo?ease(.58,.84,m.travel):0
    const height=1.33*leap+.39*sin(Math.PI*leap)
    list.push({id,X,Y:Y-height,depth:Y,k,theta,fx,fy,face,down,bob,headX,headY,feet,coat,eat:lost&&!id?1:eat,jaw,
      up:0,booked:lost&&!id?1:0,flick:Math.round(3+2*sin(jaw)),behind:false,onPitch:m.journey==='pitch'&&y>=0})
  }
  return list.sort((a,b)=>a.Y-b.Y)
}
