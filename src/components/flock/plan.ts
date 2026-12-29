import {clamp,delta,ease,mix,randomStream,tau} from './math.ts'
import {hz,footsteps} from './gait.ts'
import {count} from './story.ts'

import type {Point} from './field.ts'
import type {Leg} from './gait.ts'

type Obstacle=[number,number,number]
export type Patch=[number,number,number?,number?]
export type Place={
  patches:Patch[],obstacles:Obstacle[][],angle:number,deep?:boolean,finish:number
  start?:(id:number,x:number,y:number)=>Point
  spread?:(id:number,time:number)=>number
  leadPath?:(time:number,gate:number,patch:{x:number,y:number},end:number)=>Point
}
type Door={gap:number,openAngle:number,walk:number,gateTime:number,follow:number,rush:number}
export type Track={
  id:number,scale:number,coat:number,phase:number,notice:number,start:number,end:number
  crossed:number,feedingDelay:number,direction?:number
  x:Float32Array,y:Float32Array,yaw:Float32Array,stride:Float32Array,trot:Float32Array,legs:Leg[]
}

const {sin,cos,PI,atan2,sqrt,abs,min,max,floor,round}=Math

// Place supplies patches [x, y, optional size, final bearing] and moving
// obstacles, all in metres relative to the gate. Positive y is through it.
export function flockAt(place:Place,door:Door,number:number){
  const {patches,obstacles,angle,deep=false,leadPath,finish}=place
  const {gap,openAngle,walk,gateTime,follow,rush}=door
  if(!Number.isInteger(number)||number<1||number>count||number>patches.length)throw RangeError('Invalid flock size')
  const last=Math.ceil((finish+1)*hz)
  const rand=randomStream(136)
  const targets=patches.slice(0,number).map(([x,y,size,bearing],id)=>({x,y,id,size,rank:0,side:0,direction:bearing,range:sqrt(x*x+y*y),bearing:atan2(x,y)}))
  const rowsPerLane=Math.ceil((number-1)/5)
  const flock:Track[]=[]
  const column=[0,0,0,0,0]
  // Start a loose fan behind the first sheep. Allocate gaps in order of
  // arrival. Neighbours influence the approach, then turn off at the grass.
  let byBearing=targets.slice(1).sort((a,b)=>a.bearing-b.bearing)
  if(deep){
    byBearing.sort((a,b)=>b.range-a.range)
    const rows=Array.from({length:rowsPerLane},(_,i)=>byBearing.slice(i*5,i*5+5).sort((a,b)=>a.bearing-b.bearing))
    byBearing=Array.from({length:5},(_,j)=>rows.map(row=>row[j]).filter(Boolean)).flat()
  }
  let sequence=[targets[0]]
  for(let j=0;j<5;j++){
    let group=byBearing.slice(j*rowsPerLane,(j+1)*rowsPerLane)
    for(const p of group)p.rank=p.range+rand()*(deep ? .7:1.5)
    group.sort((a,b)=>b.rank-a.rank)
    for(const p of group){p.side=j-2;sequence.push(p)}
  }
  for(const p of sequence){
    const lead=!p.id,lane=p.side||0,n=lead?0:column[lane+2]++

    const scale=p.size??(.85+.13*rand())
    const gate=lead?-.46:lane*(gap-.55)*.5+(rand()-.5)*.28
    let y0=lead?-1.22:-2.61-n*(deep ? .83:.77)-rand()*.61+lane*.14
    let x0=lead?-.57:lane*(1.24+.038*n)+(rand()-.5)*1.3+.56*sin(n*1.15+lane)
    if(!lead)x0+=deep?1.38-.124*y0:1.83
    if(place.start)[x0,y0]=place.start(p.id,x0,y0)
    const crossed=lead?gateTime:rush+.359*n+.059*lane+.23*rand()
    const start=lead?walk:follow+.124*n+.24*rand()+.044*abs(lane)
    const notice=lead?walk-.66:start-.36-rand()*.19
    const run=Math.hypot(p.x-gate,p.y)
    const end=lead?finish-1.37:min(finish,crossed+.65+run/(deep?4.24+rand()*.43:3.32+rand()*.56)+rand()*.28)
    const phase=rand()*tau,feedingDelay=.28+.15*rand()
    const track:Track={id:p.id,scale,coat:p.id===19?3:p.id%3,phase,notice,start,end,crossed,feedingDelay,
      direction:p.direction===undefined?undefined:p.direction-angle,
      x:new Float32Array(last+1),y:new Float32Array(last+1),yaw:new Float32Array(last+1),
      stride:new Float32Array(last+1),trot:new Float32Array(last+1),legs:[]}
    const wait=lead?0:rand(),hesitate=.49+.055*sin(lane*3+n*.27)+.08*rand()
    const hold=n<3?0:(.178+.052*sin(n*.69+lane)+.035*wait)*min(1,(crossed-start)/3.25)
    const exit=atan2(p.x-gate,p.y)
    const finalTurn=lead?1.14:(sin(phase*7)>.04?1:-1)*(.45+1.03*abs(sin(phase*3)))
    const swing=min(1.97,max(-1.97,exit+finalTurn+angle))-angle
    const prev=n?flock[flock.length-1]:null
    for(let i=0;i<=last;i++){
      const t=i/hz
      if(t<crossed){
        const q=clamp((t-start)/(crossed-start))
        // Pause part-way if the next gap isn't ready. The back catches up
        // with the front on the walk, then pushes off into a trot.
        const u=(q-min(hold,max(0,q-hesitate+hold*.5)))/(1-hold)
        const w=lead?q*q*(1.55-.55*q):u*(1-(1-u)**(1.51+wait*.72))
        const side=ease(0,.96,w)
        let x=mix(x0,gate,side)+.13*sin(q*PI)*sin(phase+q*6)
        let y=y0*(1-w)
        if(prev){
          let behind=prev.x[max(0,i-6)]
          x+=.25*ease(.1,.56,q)*(1-ease(.65,1,q))*(behind-x)
        }
        track.x[i]=x
        track.y[i]=y
      }else{
        // Turn out of the throat before fanning towards a patch.
        let q=clamp((t-crossed)/(end-crossed))
        const ramp=min(.33,1.04/(end-crossed))
        const progress=(q-max(0,q-1+ramp)**2/(2*ramp))/(1-ramp*.5)
        let bend=min(run*.56,deep?3.8:2.65),d=progress*run
        const turn=bend*clamp(d/bend)*(1-clamp(d/bend))**2
        const wander=sin(PI*progress)**2*(.35*sin(progress*7+phase)+.14*sin(progress*13+phase))
          +(place.spread?.(p.id,t)??0)
        const left=run-d
        const curl=left*(1-ease(0,min(2.25,run*.7),left))**2
        track.x[i]=curl*(sin(exit)-sin(swing))+mix(gate,p.x,progress)-turn*(p.x-gate)/run+wander*p.y/run
        track.y[i]=curl*(cos(exit)-cos(swing))+progress*p.y+turn*(1-p.y/run)-wander*(p.x-gate)/run
      }

      if(lead&&leadPath&&t>=crossed) {
        const [x,y]=leadPath(t,gate,p,end)
        track.x[i]=x;track.y[i]=y
      }
    }
    // Begin a detour before reaching a player.
    for(const [u,v,r] of obstacles[last]){
      let closest=1.55,index=-1
      for(let i=floor(crossed*hz);i<end*hz;i++){
        let d=(track.x[i]-u)**2+(track.y[i]-v)**2
        if(d<closest){closest=d;index=i}
      }
      if(index<0||closest>(r+.68)**2)continue
      let lo=index-5,hi=index+5
      const a=atan2(track.x[hi]-track.x[lo],track.y[hi]-track.y[lo])
      const side=(track.x[index]-u)*cos(a)-(track.y[index]-v)*sin(a)
      const avoid=Math.sign(side)*(r+.68-abs(side))
      for(let i=floor(crossed*hz);i<=last;i++){
        let detour=avoid*(1-ease(0,17,abs(i-index)))
        track.x[i]+=detour*cos(a);track.y[i]-=detour*sin(a)
      }
    }
    flock.push(track)
  }

  settle(flock,obstacles,gap,openAngle,last)
  flock.forEach(footsteps)
  return flock
}

// Relax the whole sequence together. Two circles cover the shoulders and
// hindquarters. This allows animals to queue nose-to-tail and press flank to
// flank. Corrections propagate back in time so they slow before making contact.
function settle(flock:Track[],players:Obstacle[][],gap:number,openAngle:number,last:number){
  const obstacles:Obstacle[]=[]
  const count=flock.length
  for(let step=.2;step<gap*2+.3;step+=.26)
    obstacles.push([gap-cos(openAngle)*step,sin(openAngle)*step,.13])
  for(let j of [-1,1])for(let d=0;d<5;d+=.42)obstacles.push([j*(gap+d),0,.16])
  const blockers=players.map(group=>group.concat(obstacles))
  const dx=new Float32Array(count),dy=new Float32Array(count)
  for(let pass=0;pass<28;pass++){
    // Lock the viewing angles for the final clearance passes. Otherwise
    // yielding sideways could turn a shoulder back into its neighbour.
    if(pass===15)for(const track of flock)headings(track,last)
    for(let i=0;i<=last;i++){
      for(let j=0;j<count;j++){
        const p=flock[j],lo=max(0,i-4),hi=min(last,i+4)
        if(pass>=15){
          dx[j]=sin(p.yaw[i])*.265*p.scale
          dy[j]=cos(p.yaw[i])*.265*p.scale
          continue
        }
        let x=p.x[hi]-p.x[lo],y=p.y[hi]-p.y[lo],d=sqrt(x*x+y*y)
        if(d<.07){
          const t=i/hz<p.crossed?p.start+.36:p.end-.4,k=round(t*hz)
          x=p.x[k+3]-p.x[k-3];y=p.y[k+3]-p.y[k-3]
          d=sqrt(x*x+y*y)||1
        }
        dx[j]=x/d*.24*p.scale;dy[j]=y/d*.24*p.scale
      }
      for(let j=0;j<count;j++){
        const a=flock[j]
        let x=a.x[i],y=a.y[i],r=.378*a.scale
        for(let k=0;k<j;k++){
          const b=flock[k]
          let xx=x-b.x[i],yy=y-b.y[i]
          if(abs(xx)>1.6||abs(yy)>1.6)continue
          const room=r+.378*b.scale
          if(xx*xx+yy*yy<room*room){
            const separate=.5*(room/sqrt(xx*xx+yy*yy+.000001)-1)
            x+=xx*separate;y+=yy*separate
            b.x[i]-=xx*separate;b.y[i]-=yy*separate
            xx*=1+2*separate;yy*=1+2*separate
          }
          for(let u=-1;u<=1;u+=2)for(let v=-1;v<=1;v+=2){
            let sx=xx+u*dx[j]-v*dx[k],sy=yy+u*dy[j]-v*dy[k],l=sx*sx+sy*sy
            if(l>=room*room)continue
            let f=.48*(room/sqrt(l+.000001)-1)
            sx*=f;sy*=f;x+=sx;y+=sy;xx+=2*sx;yy+=2*sy
            b.x[i]-=sx;b.y[i]-=sy
          }
        }
        const objects=blockers[i]
        for(let k=0;k<objects.length;k++){
          const o=objects[k]
          if(abs(x-o[0])>1.3||abs(y-o[1])>1.3)continue
          const room=r+o[2]
          for(let u=-1;u<=1;u+=2){
            let sx=x+u*dx[j]-o[0],sy=y+u*dy[j]-o[1],l=sx*sx+sy*sy
            if(l>=room*room)continue
            let f=room/sqrt(l+.000001)-1
            x+=f*sx;y+=f*sy
          }
        }
        // Keep every animal in the opening until it clears the posts.
        if(abs(y)<.41)x=min(gap-r-.1,max(-gap+r+.1,x))
        if(i/hz>a.crossed+.36)y=max(.45,y)
        if(i/hz>a.end)y=max(1.69,y)
        a.x[i]=x;a.y[i]=y
      }
    }
    for(const p of flock){
      const cap=pass>23 ? .305:(p.end-p.crossed>4.7?4.04:3.65)/hz
      // Limit the speed through a bend, borrowing time on either side.
      for(let side of [-1,1])for(let t=1;t<=last;t++){
        let i=side>0?t:last-t,j=i-side
        let x=p.x[i]-p.x[j],y=p.y[i]-p.y[j],d=x*x+y*y
        if(d<=cap*cap)continue
        let f=.48*(1-cap/sqrt(d))
        p.x[i]-=x*f;p.y[i]-=y*f;p.x[j]+=x*f;p.y[j]+=y*f
      }
    }
    for(const p of flock)for(const a of [p.x,p.y]){
      // Smooth successive samples but leave the first and final stances at rest.
      let before=a[0],weight=pass>=24 ? .055:.28
      for(let i=1;i<last;i++){
        let here=a[i]
        a[i]=weight*(before+a[i+1])+(1-2*weight)*here;before=here
      }
      a.fill(a[floor(p.start*hz)-3],0,floor(p.start*hz)-3)
      a.fill(a[min(last,round(p.end*hz)+3)],round(p.end*hz)+3)
    }
  }
}
function headings(p:Track,last:number){
  const {x,y,yaw}=p
  const first=round(hz*p.start),stop=round(hz*p.end)
  let facing=0
  for(let i=0;i<=last;i++){
    let j=min(stop-3,max(first+4,i)),a=j-6,b=j+6
    let u=x[b]-x[a],v=y[b]-y[a]
    if(abs(u)+abs(v)>.17){
      let aim=atan2(u,v)
      facing=i?facing+min(.153,max(-.153,delta(facing,aim))):aim
    }
    const turn=ease(p.end-1.04,p.end+.04,i/hz)
    const desired=p.direction===undefined?facing:facing+turn*delta(facing,p.direction)
    yaw[i]=i?yaw[i-1]+min(.16,max(-.16,delta(yaw[i-1],desired))):desired
  }
  for(let pass=0;pass<3;pass++){
    let a=yaw[0]
    for(let i=1;i<last;i++){
      const b=yaw[i];yaw[i]=.25*(a+yaw[i+1])+.5*b;a=b
    }
  }
}
