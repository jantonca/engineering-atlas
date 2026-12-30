import {clamp,open,ramp,ring,length} from './maze.js'

export const maps={old:'plum triangle',new:'turquoise swallowtail'}
export const text={
  claim:'The new map gets more people out in time.', question:'Ship it?',
  result:'The number is true. So is the hole in the corn.',
  caption:`Groups with the old map carry a ${maps.old} along winding paths. A family checks the new map twice and walks through the corn. Other groups with a ${maps.new} follow. Facing away from the damage, the woman at the exit smiles at her counter.`
}
export const cue={close:1,stop:2.28,go:4.18,boot:5.32,back:7.1,click:11.72,ship:13.28,end:14,turn:3}
export const walls=[]
for(let d=1;d<length;d++){
  if(!open(d,0)&&open(d-1,0))walls.push([d])
  if(open(d,0)&&!open(d-1,0))walls.at(-1).push(d)
}
export function collapse(age){
  return {push:ramp(-36,0,age),snap:ramp(-6,23,age),land:ramp(16,41,age)}
}
function integral(t,a,b){
  return t<a?0:t>b?t-(a+b)/2:(t-a)**2/(2*(b-a))
}
// Slow down to let the boot hang in the air. Accelerate between breaches.
export function front(t){
  return 133-111*integral(cue.stop-t,0,.4)
    +104*integral(t,cue.go,4.46)-71*integral(t,4.94,5.26)
    +80*integral(t,5.56,6.02)+55*integral(t,7.24,11.96)
    -168*integral(t,13.19,13.77)
}
const families=[
  ['dad','mum','dog'],['teen','kid'],['elder','friend'],['artist'],['student','boy'],['teacher'],
]
const visitors=[
  ['scout'],['teacher','junior'],['student','boy'],['friend'],['artist','teen'],['guard']
]
export const groups=[...families,...visitors].map((cast,id)=>({
  id,map:id<families.length?'new':'old',
  members:cast.map((kind,i)=>({kind,flag:i===0,phone:i===(cast[0]==='elder'?1:0)}))
}))
// Walk back and forth on an arc. At a dead end the eyes lead the feet.
function patrol(id,t,tall){
  const routes=tall?
    [[2,95,11],[3,-159,6],[2,-103,12],[1,10,14],[2,53,10],[3,-84,16]]:
    [[2,95,11],[3,-159,6],[2,-87,12],[3,12,18],[2,53,10],[2,-28,14]]
  const [r,a,span]=routes[id]
  const phase=t*.31+id*1.36
  const meet=ramp(6,9.4,t)
  const angle=id?a+span*Math.sin(phase):a+span*(1-meet)
  const yaw=id?Math.max(-1,Math.min(1,-Math.cos(phase)*Math.sin(angle*Math.PI/180)*10)):1
  return {r,angle,yaw,walk:id?Math.abs(yaw):1-meet}
}
// After the title lands, let the queue spread out. Re-enter well
// beyond the gate, after both the flag and the last walker have left.
function onward(t,id,d){
  const elapsed=integral(t,cue.end+.25,cue.end+.75)
  const gap=430
  const travel=elapsed*60+Math.min(1,elapsed/25)*(2-id)*(gap-227)
  const end=1730
  const circuit=gap*families.length
  return (d+travel+circuit-end)%circuit+end-circuit
}
export function frame(t,turn=0,tall=false){
  const f=front(t)
  const actors=[]
  for(const {id,map,members} of groups){
    const fresh=map==='new'
    const route=fresh?null:patrol(id-families.length,t,tall)
    const destination=1060-227*(id-1)
    const arrival=id?Math.min(destination,f-241-227*(id-1)):f
    const track=fresh&&t>cue.end?onward(t,id,arrival):arrival
    for(const [i,person] of members.entries()){
      const {kind}=person
      const dog=kind==='dog'
      const exit=ramp(1190,1310,track)
      const l=track-(id===0?dog?52-exit*71:i*(108-31*exit):51*i)
      if(fresh&&t<=cue.end&&l< -135)continue
      const bend=tall?0:.9*Math.min(170,Math.max(0,l-1322))
      const {d,u}=fresh?{d:l,u:(id?i?-26:14:dog?-36:i?20-36*exit:3+exit*19)-bend}:ring(route.r,route.angle+i*6)
      const walk=!fresh?route.walk:t>cue.end?ramp(cue.end+.25,cue.end+.75,t):clamp((id?destination-track:front(cue.end)-f)/20)*
        clamp((front(t+.12)-front(t-.12))/12)
      const down=!id?ramp(2.16,2.51,t)-ramp(2.69,3.03,t)+ramp(3.31,3.68,t):
        kind==='scout'?ramp(10.54,10.95,t)-ramp(11.42,11.82,t):.72
      actors.push({...person,id,map,d,u,walk,down,yaw:route?.yaw??1,
        phase:fresh?l/(dog?49:77):route.angle/7,
        size:dog?.68:(kind==='kid'||kind==='junior')?.72:!id?i?1.02:1.16:1,
        aim:!id?ramp(3.48,3.91,t)-ramp(4.36,4.69,t):0,
        look:dog?ramp(2.22,2.8,t)-ramp(3.92,4.3,t):0,
        leaves:!id&&d>(dog?194:kind==='mum'?156:207),
        kick:kind==='dad'?ramp(4.91,5.29,t)-ramp(5.68,6.08,t):0,
        wave:kind==='boy'&&t>14?Math.max(0,Math.sin(t*2.4)):0})
    }
  }
  const look=ramp(.14,.75,turn)-ramp(1.07,1.47,turn)+ramp(1.88,2.36,turn)
  const woman={
    look,drop:ramp(2.34,3,turn),raise:ramp(10.86,11.64,t),
    joy:ramp(11.87,13.13,t)*(1-ramp(.2,.59,turn)),
    click:ramp(11.61,cue.click,t)-ramp(cue.click,11.89,t),
    check:ramp(11.04,11.72,t)-ramp(12.11,12.89,t)+ramp(1,1.5,turn)-ramp(1.75,2.11,turn)
  }
  return {t,actors,woman,cut:t<cue.go?0:f}
}
export const replay=()=>({time:0,turn:0,turned:false,paused:false})
export const finish=()=>({...replay(),time:cue.end})
export function advance(state,dt){
  const {time,turn,turned,paused}=state
  return {...state,time:time+(paused?0:dt),turn:clamp((turn+dt*(turned?1:-3))/cue.turn)*cue.turn}
}
