import type {Field} from './field.ts'
import type {Match} from './pitch.ts'
import type {Track} from './plan.ts'
import type {State} from './story.ts'
export type Sheep=ReturnType<typeof pose>
import {attention,cue,finalTime,gateAngle} from './story.ts'
import {actors} from './cast.ts'
import {sample,hz,hooves} from './gait.ts'
import {tau,clamp,delta,ease,mix} from './math.ts'

const {sin,cos,max,round}=Math

function pose(scene:Field,p:Track,t:number,whistle:State['whistle']){
  const at=t*hz,s=sample(p.stride,at),trot=sample(p.trot,at)
  const x=sample(p.x,at),y=sample(p.y,at),a=sample(p.yaw,at)
  const [X,Y,K]=scene.ground(x,y),k=K*p.scale/82
  const up=attention(whistle,Y,scene.H)
  const cycle=tau*s-p.phase,alert=ease(p.notice,p.notice+.32,t)
  const jaw=9*t+p.phase,chew=sin(jaw),idle=sin(2.5*t+p.phase)
  const flick=round(clamp(.44+.13*sin(t*3+p.phase)+.38*sin(t*8+p.phase)*max(0,sin(t*2+p.id))**4)*7)
  const stop=ease(cue.hoof,cue.hoof+.36,t)*(1-ease(cue.follow,cue.follow+.42,t))
  const walk=ease(p.start,p.start+.35,t)*(1-ease(p.end-.48,p.end,t))*(p.id?1:1-stop)
  const bite=p.id?0:ease(cue.bite-.47,cue.bite,t)*(1-ease(cue.follow-.25,cue.follow+.14,t))
  const settled=ease(p.end+.02,p.end+p.feedingDelay+.14,t)
  const booked=p.id===0?ease(p.end+.59,p.end+1.01,t):0
  const eat=(settled*(p.id===2||p.id===3?0:1-booked)+bite)*(1-up)
  const glance=p.id ? .42*sin(p.phase+t*2)*(.2+.8*(1-alert)):
    -2.58*ease(cue.hoof+.04,cue.look+.08,t)*(1-ease(cue.look+.19,cue.bite-.17,t))
  const down=mix((p.id ? .56+.37*cos(p.phase):.9)*(1-alert)+walk*(.14+.05*cos(2*cycle)),.945+.046*chew,eat)*(1-up)
  const bob=walk*(1.15+1.72*trot)*cos(2*cycle)+.5*idle
  const theta=a+scene.angle
  const turn=delta(a,sample(p.yaw,at+2.9))
  const gaze=theta+turn*.64+glance+eat*(.25*cos(p.phase)+.17*idle)
  const face=gaze+delta(gaze,0)*up
  const fx=sin(theta),fy=cos(theta),nx=sin(face),ny=cos(face)
  const reach=15+3*sin(clamp(down)*Math.PI)
  const headX=27*fx+reach*nx+6*nx*eat
  const headY=.60*(27*fy+reach*ny)-65+down*44+bob*(1-eat)+eat*(3*ny+1.3*chew)-up*9-booked*4
  const feet=hooves(scene,p,s,x,y,a,X,Y,k)
  // A short step into the next tuft after the punchline. Each hoof leaves
  // the grass in turn, while the others bear the shift in weight.
  let travel=0
  if(p.id===6&&t>cue.done+1){
    const start=cue.done+1
    travel=ease(start,start+1.12,t)
    for(const [i,f] of feet.entries()){
      const phase=ease(start+i*.24,start+i*.24+.4,t)
      f.ox+=fx*14*(phase-travel)
      f.oy+=fy*8*(phase-travel)
      f.h+=sin(phase*Math.PI)*6
    }
  }
  const depth=Y+k*fy*8*travel
  return {id:p.id,behind:y<-.28,onPitch:y>=1.5,depth,X:X+k*fx*14*travel,Y:depth,k,theta,fx,fy,headX,headY,face,down,feet,
    bob,coat:p.coat,eat,flick,jaw,up,booked:booked*(1-up)}
}

export function frame(scene:Field,match:Match,state:State){
  const t=finalTime(state.time)
  const sheep=match.flock.map(p=>pose(scene,p,t,state.whistle)).sort((a,b)=>a.depth-b.depth)
  return {sheep,people:actors(scene,match.team,t),lamp:t>=cue.lamp,angle:gateAngle(t)}
}
