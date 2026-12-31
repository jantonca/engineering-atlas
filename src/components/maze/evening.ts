import {projection} from './maze.ts'
import {checkout,outcome,waiting} from './season.ts'
import type {Stage} from './stage.ts'
import {flag,line,box,dot,path} from './timber.ts'

function glow({c}:Stage,x:number,y:number,r:number,light:string){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,light)
  g.addColorStop(1,light.slice(0,7)+'00')
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
function distantLights(s:Stage,x:number,y:number,k:number){
  const {c}=s
  for(const [i,{flag:map}] of waiting.entries()){
    const u=x+(i-1)*56*k,v=y+(i===1?44:31)*k
    s.person(['scout','elder','teen'][i],u,v+31*k,k*.66,{noShadow:true})
    flag(c,map,u-14*k,v-59*k,.75*k)
    glow(s,u+11*k,v-20*k,34*k,'#9fefffdd')
    dot(c,'#ffffed',u+11*k,v-20*k,5*k)
  }
}
// Paint an opaque view of the actual field throughout the move. Keep the
// phones registered to the gate, including at the two ends of the pan.
export function flight(s:Stage,p:number){
  const {c,m,top,bottom,left,right,w}=s
  const plan=projection(m),gate=plan.project(-39,0)
  const u=p*p*(3-2*p)
  const z=Math.max(m?.63:.75,(right-left)/plan.w,(bottom-top)/plan.h)*(1+1.45*u)
  const aim=(m?71:203)*(1-u)+w/2*u
  const x=Math.max(right-plan.w*z,Math.min(left,aim-gate.x*z))
  const y=Math.max(bottom-plan.h*z,Math.min(top,124+68*u-gate.y*z))
  box(c,'#231838',left,top,right-left,bottom-top)
  c.drawImage(s.art.field,x,y,z*plan.w,z*plan.h)
  box(c,'rgba(22,14,78,'+(.23+.52*u)+')',left,top,right-left,bottom-top)
  distantLights(s,x+gate.x*z,y+gate.y*z,gate.s*z*1.23)
}
function lamp(s:Stage,x:number,y:number,k:number){
  const {c,spot}=s
  spot(x,y,k,()=>{
    line(c,'#361c2b',5,0,0,0,22)
    path(c,'#34162c','M-24 28L-7 13H9L24 28L17 60H-15Z')
    path(c,'#ffb442','M-18 30H18L14 54H-12Z')
    box(c,'#ffffda',-9,30,18,24)
    glow(s,0,41,137,'#ffad357f')
    glow(s,0,41,41,'#fff8999f')
  })
}
function screen(s:Stage,x:number,y:number,z:number,on:boolean){
  const {c,t,spot}=s
  spot(x,y,z,()=>{
    if(on){
      const beam=c.createRadialGradient(0,0,0,0,0,149)
      beam.addColorStop(0,'#ffffc9c4');beam.addColorStop(1,'#ffdc6100')
      c.fillStyle=beam;c.beginPath();c.moveTo(0,-8);c.lineTo(141,52);c.lineTo(9,147);c.fill()
    }
    glow(s,-17,-10,47,'#ffe39f8a')
    box(c,'#151429',-10,-22,20,27);box(c,'#fffbd7',-8,-19,16,21)
    if(!on){
      c.strokeStyle='#ab3527';c.lineWidth=3
      c.beginPath();c.arc(0,-9,5,7*t,7*t+4.6);c.stroke()
    }else line(c,'#0d5349',2,0,-1,0,-13,-5,-10,0,-13,5,-10)
  },.12)
}
export function phones(s:Stage,restart:boolean){
  const {m,w,c,beat,person,t,windowAt,pose}=s
  const k=m?1.16:1.83
  const gx=w*.5,gy=m?171:216,gk=m?.77:.98
  s.field('dusk',182,true)
  box(c,'#16114ace',s.left,s.top,s.right-s.left,s.bottom-s.top)
  glow(s,gx,246,m?243:467,'#f3782980')
  windowAt(gx,gy,gk,'draw',restart?beat(.018,.459)*19:0,checkout)
  box(c,'#200d4b5c',s.left,s.top,s.right-s.left,s.bottom-s.top)
  lamp(s,gx,gy-120*gk,gk)
  const {lateFlags}=outcome('counting',restart?4:3,t)
  for(const i of [2,0,1]){
    const map=lateFlags[i]
    const move=restart?beat(.37+i*.06,.74+i*.08):0
    const x=(m?[81,193,201]:[231,503,734])[i]+move*(m?38:112)
    const y=(m?[325,455,258]:[336,417,303])[i]+move*(m?39:63)
    const lift=restart?1-beat(.14,.39):beat(.19,.37)
    const walk=move?move*160:undefined
    const z=i===1?1.13*k:k
    const other=['junior','friend','boy'][i]
    const leader=['scout','elder','teen'][i]
    const sleepy=i===2&&!restart
    const ax=x+(i===2?(restart?-44:66):-43)*z,ay=y+(i===2?7:-14)*z
    const fresh=restart?beat(.11+i*.095,.245+i*.095):1
    dot(c,'#15122a88',x-8*z,y,36*z,6*z)
    dot(c,'#15122a88',ax,ay,26*z,5*z)
    if(sleepy){
      pose('nap',ax,ay,z*1.09)
      flag(c,map,ax+19*z,ay-113*z,z)
      for(let j=0;j<3;j++)dot(c,'#ffeede',ax+(4+4*j)*z,ay-(50+11*j+3*Math.sin(12*t))*z,(1.4+j*.6)*z)
    }else{
      person(other,ax,ay,z*.88,{walk,noShadow:true})
      if(fresh){
        const u=x-21*z,v=y-129*z
        flag(c,map,(gx-82*gk)*(1-fresh)+u*fresh,(gy-68*gk)*(1-fresh)+v*fresh,z*(.47+.53*fresh),.24*(1-fresh))
      }
    }
    person(leader,x,y,z,{walk,raised:i===1?undefined:lift,noShadow:true})
    const u=x+(i===1?35:31)*z,v=y-(i===1?46:47+33*lift)*z
    if(i===1)line(c,'#ffbd78',6*z,x+24*z,y-43*z,u,v)
    screen(s,u,v,z,restart)
  }
}
