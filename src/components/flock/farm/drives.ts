import {angle,crossings,project} from './map.ts'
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
// A longer drove than the sprint onto the pitch. Use distance along each
// lane to plan both the bends at the posts and the planted feet.
function path(journey:Journey,id:number,rand:()=>number){
  if(journey==='home'){
    const rank=rankOf(id)
    if(missing.includes(id)){
      const spot:Point=[[9.43,18.4],[9.9,16.98],[10.1,19.58]][missing.indexOf(id)] as Point
      return ():Point=>spot
    }
    // The inside of the bend is shorter. Measure distance along each
    // concentric arc separately so the animals keep their spacing.
    const lane=((rank-1)%5-2)*.755+rand()*.07
    const r=3.95+lane
    return (q:number):Point=>{
      const d=(homeTime(rank)-q)*60
      if(d<1.7)return [-7.9-lane,-2.6+d]
      const a=(d-1.7)/r
      if(a<Math.PI)return [-3.95-r*cos(a),-.9+r*sin(a)]
      const y=-.9-(a-Math.PI)*r
      return [lane*(1+.9*ease(-15,-24,y))+.058*sin(id+y*.5)*ease(-1,-6,y),y]
    }
  }
  if(journey==='lorry'){
    // The leader holds in front of the cab and wheels round to face it.
    if(!id)return (q:number):Point=>[.22+.48*ease(.69,1.04,q),1.69-2.21*q]
    const row=Math.floor((id-1)/4),side=id%2?1:-1,lane=(id-1)%4>1?1:0
    const gap=rand()*.29+lane*.31
    const across=1.82+lane*.935+.114*rand()
    return (q:number):Point=>{
      const ahead=ease(.29,1,q)
      const y=-7.93+row*1.131+gap-6.14*ahead
      const spread=ease(-8,-1,y)
      const arc=.46*sin(row*1.86+side)+.55*sin(y*.83+side)
      const x=across+.08*sin(row+y)+spread*(arc+lane*.24)
        + (lane?.86:-.5)*ease(-5,2,y)*(1-.8*ahead)
      return [side*x,y]
    }
  }
  const row=Math.floor(id/6),lane=[0,1,-1,2,-2,3][id%6]-.5
  const side=lane+.28*(rand()-.5),off=id?1.1+row*1.34+.49*sin(lane*8)+rand()*.39:0
  const start=-(.95+off),end=14.2-off
  const door=crossings[1]
  const {x,y,heading,gap}=door
  const u=cos(heading),v=sin(heading)
  const bend=rand()*.6
  return (q:number):Point=>{
    const d=mix(start,end,q)
    const spread=ease(0,8,-d),out=ease(0,8,d-6)
    const s=side*((gap-.6)/2.7+spread*.23+out*1.16)+bend*sin(.76*d+row)*(spread+out)+.16*sin(row*8.3+lane)*spread
    return [x+u*s+v*d,y-v*s+u*d]
  }
}
function plan(journey:Journey,id:number){
  const rand=randomStream(2147+id*3571)
  const route=path(journey,id,rand)
  const array=()=>new Float32Array(frames+1)
  const p:Track={id,scale:id?.87+rand()*.1:1.04,coat:id===19?3:id%3,phase:tau*rand(),
    notice:0,start:0,end:10,crossed:0,feedingDelay:0,
    x:array(),y:array(),yaw:array(),stride:array(),trot:array(),legs:[]}
  for(let j=0;j<=frames;j++){
    const q=j/frames
    const [x,y]=route(q),[u,v]=route(q+.003)
    p.x[j]=x;p.y[j]=y
    const next=journey==='lorry'&&id>0&&q<.29?Math.PI:atan2(u-x,v-y)
    p.yaw[j]=j?p.yaw[j-1]+delta(p.yaw[j-1],next):next
  }
  footsteps(p)
  return p
}
export const drove=(journey:Journey)=>journey!=='pitch'&&journey!=='low'?Array.from({length:count},(_,id)=>plan(journey,id)):meadow(journey)

export function flock(tracks:Track[],m:Moment){
  const list:Sheep[]=[]
  const t=m.travel*(tracks[0].x.length-1)
  const field={angle:angle+(m.journey==='low'?-Math.PI/2:0),ground:(x:number,y:number)=>{
    const point=m.journey==='low'?project(-13-y,2+x):m.journey==='pitch'?project(x,10+y):project(x,y)
    return [...point,1]
  }}
  for(const p of tracks){
    const {id,phase,coat}=p
    const lying=m.journey==='home'&&missing.includes(id)
    if(m.journey==='home'&&!lying&&m.travel>=homeTime(rankOf(id)))continue
    const x=sample(p.x,t),y=sample(p.y,t),a=lying?-1.3+.21*(id%3):sample(p.yaw,t),s=sample(p.stride,t)
    const [X,Y]=field.ground(x,y),k=p.scale/82
    const theta=a+field.angle,fx=sin(theta),fy=cos(theta)
    const walk=lying?0:ease(0,.35,Math.abs(sample(p.stride,t+3)-sample(p.stride,t-3)))
    const jaw=phase+26*m.q
    const bob=lying?21:walk*2.4*cos(2*tau*s-phase)
    const eat=lying?0:ease(p.end,p.end+.65,t/hz)*(.95+.05*sin(jaw))
    const glance=!id&&m.scene==='limits'&&m.i===4?2.53*ease(.16,.39,m.p)*(1-ease(.56,.71,m.p)):0
    let face=theta+glance+(.57-.47*walk)*sin(phase+6*m.q)
    if(m.scene==='note'){
      const aim=atan2(m.lorryX-x,m.lorryY-y)+angle
      face=theta+delta(theta,aim)*(.85+.15*sin(phase+4*m.p))
      if(!id&&t>0)face=theta-1.53*ease(.58,.93,m.travel)
    }
    const down=clamp(eat+.1*walk)
    const headX=27*fx+(15+6*eat)*sin(face)
    const headY=.6*(27*fy+15*cos(face))-65+44*down+bob+(lying?6:0)
    const feet=lying?[]:hooves(field,p,s,x,y,a,X,Y,k)
    list.push({id,X,Y,depth:Y,k,theta,fx,fy,face,down,bob,headX,headY,feet,coat,eat,jaw,
      up:0,booked:0,flick:Math.round(3+2*sin(jaw)),behind:false,onPitch:m.journey==='pitch'&&y>=0})
  }
  return list.sort((a,b)=>a.Y-b.Y)
}
