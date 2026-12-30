import {tau,clamp,ease,smooth,mix} from './math.ts'
import type {Track} from './plan.ts'
import type {Field} from './field.ts'

type Step={plant:number,lift:number,land:number,gait:number,x:number,y:number,angle:number}
export type Leg={front:number,reach:number,width:number,prints:Step[]}
const {sin,cos,PI,abs,min,max,floor}=Math
export const hz=16
const stages=16
// Between controls use the same curve for sampling both spines and footprints.
export function sample(a:Float32Array,t:number){
  const last=a.length-1
  const i=min(last-1,max(0,floor(t))),q=clamp(t-i)
  const b=a[i],c=a[i+1],d=(c-a[max(0,i-1)])*.5,e=(a[min(last,i+2)]-b)*.5
  return b+q*(d+q*(3*(c-b)-2*d-e+q*(2*(b-c)+d+e)))
}
export function footsteps(p:Track){
  const last=p.x.length-1
  const {x,y,yaw,scale,stride,trot}=p
  for(let i=0;i<=last;i++){
    let speed=Math.hypot(x[min(last,i+2)]-x[max(0,i-2)],y[min(last,i+2)]-y[max(0,i-2)])*hz/4
    trot[i]=ease(1.35,2.5,speed)
    if(i){
      let dist=Math.hypot(x[i]-x[i-1],y[i]-y[i-1])
      stride[i]=stride[i-1]+dist/(scale*mix(.78,1.30,trot[i]))+.46*abs(yaw[i]-yaw[i-1])
    }
  }
  const count=stride[last]
  // Each support interval owns one fixed point on the grass. Distance
  // determines when to change support, including the walk to diagonal trot.
  function index(s:number){
    if(s<=0)return 0
    if(s>=count)return last
    let l=0,r=last
    while(l+1<r){let i=(l+r)>>1;if(stride[i]<s)l=i;else r=i}
    return l+(s-stride[l])/(stride[r]-stride[l])
  }
  for(let j=0;j<4;j++){
    const front=j&1,side=j<2?-1:1
    const prints:Step[]=[]
    const reach=(front ? .255:-.258)*scale,width=side*.147*scale
    const off=(p.phase/tau+(side>0 ? .5:0)+(front?0:.28))%1
    let planted=0
    for(let n=off-1;n<count+1;n++){
      let gait=clamp(sample(trot,index(n)))
      const mid=n+(front?0:.22*gait)
      if(mid<-.04||mid>count+.04)continue
      const half=mix(.20,.27,gait)
      const lift=max(planted+.015,mid-half),land=min(count-.01,mid+half)
      if(land-lift<.09)continue
      prints.push({x:0,y:0,angle:0,plant:planted,lift,land,gait})
      planted=land
    }
    prints.push({x:0,y:0,angle:0,plant:planted,lift:count+1,land:count+1,gait:0})
    for(let k=0;k<prints.length;k++){
      const step=prints[k],i=index((step.plant+min(count,step.lift))*.5)
      let angle=sample(yaw,i)
      step.angle=angle
      step.x=sample(x,i)+sin(angle)*reach+cos(angle)*width
      step.y=sample(y,i)+cos(angle)*reach-sin(angle)*width
    }
    p.legs.push({front,reach,width,prints})
  }
}
function foot(leg:Leg,s:number,scale:number){
  const steps=leg.prints
  let k=0
  while(s>=steps[k].land)k++
  const a=steps[k]
  if(s<=a.lift)return [a.x,a.y,0,0,0,a.angle]
  const b=steps[k+1],q=(s-a.lift)/(a.land-a.lift),w=smooth(q)
  return [mix(a.x,b.x,w),mix(a.y,b.y,w),scale*(.105+.052*a.gait)*sin(PI*q)*min(1,(a.land-a.lift)*2.5),q,a.gait,mix(a.angle,b.angle,w)]
}

export function hooves(scene:Pick<Field,"ground"|"angle">,p:Track,s:number,x:number,y:number,a:number,X:number,Y:number,k:number) {
  const feet=[]
  for(let leg of p.legs){
    const [u,v,h,q,gait,direction]=foot(leg,s,p.scale),[tx,ty,tk]=scene.ground(u,v)
    const U=x+sin(a)*leg.reach+cos(a)*leg.width,V=y+cos(a)*leg.reach-sin(a)*leg.width
    const [rx,ry]=scene.ground(U,V)
    const tile=leg.front+(q?2*(1+min(stages-1,floor(q*stages))+(gait>.5?stages:0)):0)
    feet.push({ox:(tx-X)/k,oy:(ty-Y)/k,h:.8*h*tk/k,rx:(rx-X)/k,ry:(ry-Y)/k,tile,direction:direction+scene.angle})
  }
  feet.sort((a,b)=>a.ry-b.ry)
  return feet
}
