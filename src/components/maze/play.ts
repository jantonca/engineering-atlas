import {clamp,open,ramp,ring,length} from './maze.ts'

export const maps={old:'plum triangle',new:'turquoise swallowtail'}
export const text={
  claim:'The new map gets more groups out in time.', question:'Ship it?',
  result:'The number is true. So is the hole in the corn.',
  caption:`Groups with the old map carry a ${maps.old} along winding paths. A family checks the new map twice and walks through the corn. Other groups with a ${maps.new} follow. Facing away from the damage, the woman at the exit smiles at her counter.`
}
export const cue={close:1,stop:2.28,go:4.18,boot:5.32,back:7.1,click:11.72,ship:13.28,end:14,turn:3}
export const walls:number[][]=[]
for(let d=1;d<length;d++){
  if(!open(d,0)&&open(d-1,0))walls.push([d])
  if(open(d,0)&&!open(d-1,0))walls.at(-1)!.push(d)
}
export function contact(cut:number,d:number,skew:number){
  // The last few roots catch on the first boot before giving way.
  const snag=d<walls[0][1]+18?14*ramp(199,232,d):0
  return cut-d-skew-snag
}
export function collapse(age:number){
  return {push:ramp(-36,0,age),snap:ramp(-6,23,age),land:ramp(16,41,age)}
}
function integral(t:number,a:number,b:number){
  return t<a?0:t>b?t-(a+b)/2:(t-a)**2/(2*(b-a))
}
// Slow down to let the boot hang in the air. Accelerate between breaches.
export function front(t:number){
  return 133-111*integral(cue.stop-t,0,.4)
    +104*integral(t,cue.go,4.46)-71*integral(t,4.94,5.26)
    +80*integral(t,5.56,6.02)+55*integral(t,7.24,11.96)
    -168*integral(t,13.19,13.77)
}
const families=[
  ['dad','mum','dog'],['teen','kid'],['elder','friend'],['artist'],['student','boy'],['teacher'],
] as const
const visitors=[
  ['scout'],['guide','junior'],['rambler','son'],['neighbour'],['potter','skater'],['guard']
] as const
export const groups=[...families,...visitors].map((cast,id)=>({
  id,map:id<families.length?'new' as const:'old' as const,
  members:cast.map((kind,i)=>({kind,flag:i===0,phone:i===(cast[0]==='elder'?1:0)}))
}))
// Walk back and forth on an arc. At a dead end the eyes lead the feet.
function patrol(id:number,t:number,tall:boolean){
  const routes=tall?
    [[2,95,11],[3,-159,6],[2,-103,12],[1,10,14],[2,53,10],[3,-84,16]]:
    [[2,95,11],[3,-159,6],[2,-87,12],[3,12,18],[2,53,10],[2,-28,14]]
  const [r,a,span]=routes[id]
  const phase=t*.31+id*1.36
  const meet=ramp(6,9.4,t)
  // This pair stays on the original cross path while the family stops.
  // They pass the entrance, then turn back into their usual patrol.
  const crossing=id===1&&t<10.7
  const pass=crossing?ramp(.12,4.26,t)-ramp(5.6,10.7,t):0
  const observer=tall?3.8*(ramp(7.6,9.4,t)-ramp(11.8,13,t)):0
  const angle=id?a+36*pass+span*Math.sin(phase)*(1-pass)
    :a+span*(1-meet)+observer
  const usual=id?Math.max(-1,Math.min(1,-Math.cos(phase)*Math.sin(angle*Math.PI/180)*10)):1
  const yaw=crossing?1-2*ramp(4.26,5.6,t)+(1+usual)*ramp(10,10.7,t):usual
  return {r,angle,yaw,walk:id?Math.abs(yaw):1-meet}
}
// After the title lands, let the queue spread out. Re-enter well
// beyond the gate, after both the flag and the last walker have left.
const destination=(id:number)=>id?1060-227*(id-1):front(cue.end)
function onward(t:number,id:number){
  const elapsed=integral(t,cue.end+.25,cue.end+.75)
  const gap=430
  const travel=elapsed*60+Math.min(1,elapsed/25)*(2-id)*(gap-227)
  const end=1730
  const circuit=gap*families.length
  const d=(destination(id)+travel+circuit-end)%circuit+end-circuit
  // Once past the counter, walk out of shot before the next party arrives.
  return Math.min(end,d+1.25*Math.max(0,d-1320))
}
// Stop in the next gap in the queue. The wind and the old-map visitors
// keep their own time while the woman looks back.
export function clearExit(t:number){
  return families.every((_,id)=>{
    const d=onward(t,id)
    return d<1190||d>1570
  })
}
function queueTime(clock:number,dt:number,turning:boolean){
  if(!turning)return clock+dt
  // Bounded steps also find the first gap after a long frame.
  const end=clock+Math.min(dt*2,6)
  while(clock<end&&!clearExit(clock))clock=Math.min(clock+.04,end)
  return clock
}
// Keep the buggy on the left of the flag through the first opening.
// The dog runs ahead when the family reaches the clearing at the exit.
function familyPosition(t:number,track:number,tall:boolean,kind:typeof groups[number]['members'][number]['kind']){
  const near=1-ramp(5.05,6.78,t)
  const exit=ramp(1190,1310,track)
  const lead=track-49*(1-ramp(cue.go,5.25,t))
  if(kind==='dog'){
    // He hangs back as the stalks shake, then runs out with the cob.
    const wait=(tall?46:29)*(ramp(4.5,5.14,t)-ramp(5.64,6.15,t))
    return {d:lead-52+exit*71+(tall?47:30)*near-wait,u:-36+(tall?0:16)*near}
  }
  if(kind==='mum'){
    const entry=tall?-38:-63
    const side=tall?-37:-19
    const cross=tall?ramp(8.15,9.45,t):ramp(7.87,9.02,t)
    const u=entry+(side-entry)*ramp(4.48,5.43,t)+(20-side)*cross-36*exit
    const catchUp=tall?12*(ramp(5.74,6.29,t)-ramp(7.6,8.24,t)):0
    return {d:lead-108+31*exit+(tall?51:32)*near+catchUp,u}
  }
  return {d:lead,u:3+exit*19+15*near}
}
export function frame(t:number,turn=0,tall=false,clock=t,waiting=false){
  const f=front(t)
  // On the vertical route, carry the flag clear of the pushchair.
  const aim=ramp(3.48,3.91,t)-ramp(4.36,4.69,t)
    +(tall?2.25*(ramp(4.77,6.06,t)-ramp(8.38,9.25,t))
      :1.65*(ramp(6.65,7.42,t)-ramp(8.2,8.98,t)))
  const actors=[]
  for(const {id,map,members} of groups){
    const route=map==='old'?patrol(id-families.length,t,tall):null
    const stop=destination(id)
    const queue=f-241-227*(id-1)-155*(1-ramp(5.87,8.26,t))
    const arrival=id?Math.min(stop,queue):f
    const track=!route&&t>cue.end?onward(clock,id):arrival
    const walk=route?route.walk:waiting?0:t>cue.end?ramp(cue.end+.25,cue.end+.75,clock):
      clamp((stop-track)/20)*clamp((front(t+.12)-front(t-.12))/12)
    for(const [i,person] of members.entries()){
      const {kind}=person
      const dog=kind==='dog'
      const point=route?ring(route.r,route.angle+i*6):
        id?{d:track-51*i,u:i?-26:14}:familyPosition(t,track,tall,kind)
      const d=point.d
      if(!route&&t<=cue.end&&d< -135)continue
      const bend=tall||route?0:.9*Math.min(170,Math.max(0,d-1322))
      const u=point.u-bend
      const down=!id?ramp(2.16,2.51,t)-ramp(2.69,3.03,t)+ramp(3.31,3.68,t):
        kind==='scout'?ramp(10.54,10.95,t)-ramp(11.42,11.82,t):.72
      actors.push({...person,id,map,d,u,walk,down,yaw:route?.yaw??1,
        phase:route?route.angle/7:d/(dog?49:77),
        size:dog?.68:(kind==='kid'||kind==='junior')?.72:!id?i?1.02:1.16:1,
        aim:!id?aim:kind==='scout'&&!tall?-1.63*(ramp(7.6,8.75,t)-ramp(10.25,11.63,t)):0,
        look:dog?ramp(2.22,2.8,t)-ramp(3.92,4.3,t):0,
        leaves:!id&&d>(dog?211:kind==='mum'?156:207),
        kick:kind==='dad'?ramp(4.91,cue.boot,t)-ramp(5.68,6.08,t):0,
        wave:(kind==='boy'||kind==='son')&&t>cue.end?Math.max(0,Math.sin(t*2.4)):0})
    }
  }
  const look=ramp(.44,.96,turn)-ramp(1.2,1.59,turn)+ramp(1.91,2.38,turn)
  const woman={
    look,drop:ramp(2.34,3,turn),raise:ramp(10.86,11.64,t),
    joy:ramp(11.87,13.13,t)*(1-ramp(.42,.8,turn)),
    click:ramp(11.61,cue.click,t)-ramp(cue.click,11.89,t),
    check:ramp(11.04,11.72,t)-ramp(12.11,12.89,t)+ramp(1.28,1.63,turn)-ramp(1.75,2.11,turn)
  }
  return {t,actors,woman,cut:t<cue.go?0:f}
}
export const replay=()=>({time:0,turn:0,turned:false,paused:false})
export const finish=()=>({...replay(),time:cue.end})
export type Scene=ReturnType<typeof frame>
export type Walker=Scene['actors'][number]
export type State=ReturnType<typeof replay>&{clock?:number}
export function advance(state:State,dt:number){
  const {time,turn,turned,paused}=state
  const next:State={...state,time:time+(paused?0:dt),turn:clamp((turn+dt*(turned?1:-3))/cue.turn)*cue.turn}
  if(turned||state.clock!==undefined){
    next.clock=queueTime(state.clock??time,paused&&(!turned||time===cue.end)?0:dt,turned)
  }
  return next
}
