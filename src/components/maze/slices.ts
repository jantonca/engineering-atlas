import type {Stage} from './stage.ts'
import {dot,line,flag,path} from './timber.ts'
import {slices} from './decision.ts'
import {meadow} from './rope.ts'

export function slice(s:Stage){
  const {m,c,spot,prop,beat,t}=s
  meadow(s,true)
  const arrival=beat(.012,.305),reach=beat(.34,.52)
  const lift=beat(.52,.663)-beat(.74,.85),give=beat(.82,.941)
  const x=m?190:603,y=m?422:408,k=m?.814:1.39
  const woman=m?296:797,feet=m?448:472,z=m?.643:.892
  const runX=(m?42:174)+arrival*(m?17:214)
  const runY=(m?316:342)+arrival*72
  const stride=arrival<1?Math.floor(arrival*12)%4:give>.54?6:t<.418?5:4
  const size=m?1.3:1.93
  const handX=woman-(62+56*reach)*z
  const handY=feet-(129-27*reach+135*lift)*z
  dot(c,'#42203180',x-45*k,y+17*k,107*k,14*k)
  dot(c,'#42203180',woman-35,feet,65*z,11*z)
  dot(c,'#42203180',runX-22,runY,40*size,6*size)
  const others=slices-1
  // A few flags taken from the back of the basket. Orient each flag
  // around its own pole so the grip stays fixed.
  for(let i=0;i<others;i++){
    const selected=i>=others-3
    const q=selected?lift:0
    const tilt=selected?(i-17)*.38:(i-8)*.094
    const u=x+(i%5-2)*16*k,v=y-k*(29+4*(i%4))
    const f=k*(.72+.14*Math.cos(i*2.81))+.41*q
    spot(u+(handX-u)*q,v+(handY-v)*q,f,()=>{
      if(i%3===1)c.scale(-1,1)
      flag(c,i%3===1?'old':'new',0,-84,1)
    },tilt)
  }
  prop('inspect'+Math.round(reach*3+lift*3),woman,feet,z)
  prop('bring'+stride,runX,runY,size)
  const u=runX+size*(arrival<1?40:30)
  const v=runY-size*(stride===5?43:55)
  const pass=beat(.77,.864)
  const px=u+(handX-u)*pass+(x+12-handX)*give
  const py=v+(handY-v)*pass-56*Math.sin(Math.PI*pass)+(y-24-handY)*give
  spot(px,py,m?1.04:1.39,()=>flag(c,'new',0,-80,1),.12*(1-arrival)+.21*give)
  spot(x,y,k,()=>{
    path(c,'#74362b','M-70 -55H76L58 19L-51 22Z')
    for(let i=0;i<8;i++)line(c,i%2?'#d87733':'#ffbe59',6,-69+i*2,-55+10*i,73-i*2,-57+10*i)
    for(let i=-3;i<=3;i++)line(c,'#854222',5,i*20,-58,i*16,18)
  })
  s.foreground()
}
