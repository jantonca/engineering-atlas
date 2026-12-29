import {project as P} from './map.ts'
import {brushes} from './yard.ts'
import {ease,randomStream,tau} from '../math.ts'
import type {Traces} from './day.ts'
import type {Surface} from './fieldwork.ts'
import type {Point} from '../field.ts'

// Each step of a reaction is one row of the same match cast.
export function match(c:Surface,sheet:CanvasImageSource,p:number,arrival:number){
  const jog=3*(1-ease(-.16,0,arrival))
  const marks=[[-6.1-jog*.19,16],[-7.8,20],[-8,13.8],[5.9,13],[5.9+jog*.23,20],[8,18],[-5.42-jog*.29,16.12]]
  for(const [j,[x,y]] of marks.entries()){
    const [u,b]=P(x,y)
    const reaction=arrival-[.02,.12,.19,.06,.094,.14,0][j]
    const stride=j===0||j===4||j===5?Math.floor(21*p)%3:0
    const row=j===6?0:reaction<=0?stride:reaction<.118?3:4
    c.drawImage(sheet,144*j,349+148*row,144,148,u-1.39,b-2.87,3.63,3.73)
  }
}

export function duskYard(c:Surface,m:Traces){
  const {line,dot,glow}=brushes(c)
  const r=randomStream(216)
  function divot(x:number,y:number,k:number){
    const [a,b]=P(x,y)
    const slant=r()-.5
    for(let i=0;i<8;i++){
      const d=r()*2-1,u=a+d*k,v=b+k*(r()-.5+slant*d)
      dot([u,v+.053],k*.48,'#131d278a',k*.35)
      dot([u,v],k*.43,r()<.5?'#836039':'#9d804d',k*.29)
      line([u,v],[u-.071,v-r()*.18],.032,'#aabc69')
    }
  }
  if(m.pitch){
    for(let j=0;j<84;j++){
      const d=r()*7.7
      divot((r()+r()-1)*(2.7+d*.85),10.5+d,.08+r()*.26)
    }
    for(let j=0;j<33;j++){
      const t=j*.243,[x,y]=P(.81*Math.sin(t*1.38)+t*.96,10+t+(j%2)*.32)
      for(const side of [-1,1])dot([x+.067*side,y],.06,'#251b1c',.13)
    }
  }
  if(m.clover){
    const [x,y]=P(16.9,2.4)
    dot([x,y],2.98,'#917448',1.78)
    for(let j=0;j<116;j++){
      const t=r()*tau,d=2+1.64*r()
      divot(16.9+Math.cos(t)*d,2.4+Math.sin(t)*d,.16+r()*.25)
    }
    for(let j=0;j<62;j++)dot([x+4*(r()+r()-1),y+2*(r()+r()-1)],.062,'#ddc978',.026)
  }
  if(m.lorry){
    for(const d of [-1,1])for(let i=0;i<56;i++){
      const y=-9+i*.19,x=d*.91+4.42*ease(-7,2,y)
      line(P(x-.127,y),P(x+.135,y+.101),.097,i%3?'#67462e':'#906445')
    }
    const [x,y]=P(4.32,1.57)
    dot([x+.25,y+.04],.93,'#1b263cbf',.31)
    dot([x,y-.21],.73,'#dba963',.34)
    dot([x-.46,y-.2],.28,'#846038',.23)
    for(let i=0;i<116;i++)dot([x-.44-r()*2.25,y+.56*(r()+r()-1)],.032+r()*.037,'#ffe28a',.041)
  }
  // Leave the last three beds empty if the search failed.
  for(const x of [-2.2,-.59,1.1]){
    const [u,v]=P(x,6.39)
    dot([u,v],.71,'#8e6a3e',.392)
    dot([u,v],.55,'#48382f',.31)
    for(let j=0;j<26;j++){
      const t=j*.244
      line([u+.62*Math.cos(t),v+.35*Math.sin(t)],[u+.71*Math.cos(t+.31),v+.36*Math.sin(t+.31)],.046,'#e0b461')
    }
  }
  if(m.awake){
    const phone:Point=P(-8.13,-1.68,1.67)
    glow(phone,2.29,'#89deff')
    dot(phone,.137,'#e8fffd',.19)
  }
}
