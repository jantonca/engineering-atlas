import type {Stage} from './stage.ts'
import {box,dot,line,flag} from './timber.ts'
import {gain} from './season.ts'
import {readingAt,readings,final} from './waiting.ts'
import {tiny,examples,exampleAt} from './decision.ts'
import {ramp} from './maze.ts'

export function layout(kind:'wait'|'decide',i:number,t:number,m:boolean){
  const wide=kind==='wait',second=wide&&i===1
  const current=readingAt(second?t:0)
  const example=i===1?examples[exampleAt(t)]:i===2?tiny:final
  const result=wide?current:example
  const draw=wide&&!second?ramp(.105,.58,t):1
  const zoom=wide?(second?ramp(.702,.89,t):0):1
  // The same ruler throughout. Only the camera zoom and pan change.
  const close=m?27:82
  const scale=!wide&&i===2?(m?67:152):(m?4.56:16)*(1-zoom)+close*zoom
  const left=m?82:158,right=m?308:942
  const origin=wide?(m?108:234)*(1-zoom)+left*zoom:
    i===2?(m?111:286):Math.min(right-result.high*scale,Math.max(left-result.low*scale,left))
  const x=(v:number)=>origin+v*scale
  const mid=x(result.value)
  return {x,mid,zoom,a:mid+(x(result.low)-mid)*draw,b:mid+(x(result.high)-mid)*draw,
    pole:x(gain),zero:x(0),y:m?341:332,draw,result,current}
}
export function glow(s:Stage,x:number,y:number,r:number,color:string){
  const g=s.c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color);g.addColorStop(1,'#ff9e3100')
  s.c.fillStyle=g;s.c.fillRect(x-r,y-r,r*2,r*2)
}
export function meadow(s:Stage,frost:boolean){
  const {c,left,right,bottom,top,m}=s
  s.field(frost?'morning':'noon',m?154:138)
  const g=c.createLinearGradient(0,0,0,535)
  if(frost){
    g.addColorStop(0,'#887fb86a');g.addColorStop(.27,'#ffe8beaf')
    g.addColorStop(.51,'#f8ebe4ad');g.addColorStop(.86,'#787295bd');g.addColorStop(1,'#473857c7')
  }else{
    g.addColorStop(0,'#f2cd630b');g.addColorStop(.5,'#c4682433');g.addColorStop(1,'#592340b3')
  }
  c.fillStyle=g;c.fillRect(left,top,right-left,bottom-top)
  for(let j=0;j<2;j++){
    const k=j?1.35:.82
    for(let x=left-32;x<right;x+=183*k){
      const y=j?bottom-57:97
      s.prop('stubble'+Number(frost),x,y+12*Math.sin(x*3),k)
    }
  }
  if(frost){
    // Long blue shadows and a low winter sun.
    const veil=c.createLinearGradient(0,0,0,195)
    veil.addColorStop(0,'#6665a182');veil.addColorStop(1,'#c6e5fa00')
    c.fillStyle=veil;c.fillRect(left,top,right-left,195-top)
    glow(s,right-57,22,258,'#fffdddce')
  }
  glow(s,right,top+15,m?220:550,frost?'#fffddbde':'#ffe285a8')
}
function peg(s:Stage,x:number,y:number,k:number){
  s.spot(x,y,k,()=>{
    const {c}=s
    dot(c,'#542636a0',-8,0,19,5)
    box(c,'#5e2b32',-6,-39,12,40);box(c,'#ce6324',1,-39,4,37)
    dot(c,'#4f2330',0,-37,8,4);dot(c,'#ffebae',0,-39,7,3)
    for(let j=0;j<3;j++)line(c,'#ffc364',2,-7,-7+j*2,7,-9+j*2)
  })
}
// Strands follow the same sag as the rope. The lower shadow stays on the ground.
export function cord(s:Stage,a:number,b:number,y:number,slack:number,k=1){
  const {c}=s
  c.save()
  c.lineCap='round'
  const strand=(dy:number,color:string,w:number)=>{
    c.beginPath();c.moveTo(a,y+dy);c.quadraticCurveTo((a+b)/2,y+slack*2+dy,b,y+dy)
    c.strokeStyle=color;c.lineWidth=w*k;c.stroke()
  }
  strand(6*k,'#3018379a',11)
  strand(0,'#622936',11);strand(-.6*k,'#d68435',8);strand(-3*k,'#ffc959',3)
  c.setLineDash([1*k,5*k]);strand(0,'#fff0a5',6)
  c.restore()
}
export function measure(s:Stage,kind:'wait'|'decide',i:number,showRange=true){
  const {m,t,c,prop,beat}=s
  const {x:mark,zero,pole,y,mid,a,b,draw,current}=layout(kind,i,t,m)
  const k=m?.89:1.6,wide=kind==='wait'
  const gather=wide&&i===1&&t>.012
  const tight=!wide&&i===2
  if(gather)for(const r of readings.slice(0,Math.ceil(current.position))){
    for(const old of [r.low,r.high]){
      const u=mark(old)
      dot(c,'#ffd581',u,y+4,8*k,4*k)
      dot(c,'#723b2a',u,y+2,8*k,4*k)
      dot(c,'#371f2b',u,y+1,6*k,2.7*k)
      dot(c,'#ffd47a',u+8*k,y+9,2*k,1.2*k)
    }
  }
  if(!wide&&!i){
    const sweep=beat(.09,.38),after=beat(.46,.8)
    const lit=(from:number,to:number,strength:number)=>{
      if(strength<=0)return
      const light=c.createLinearGradient(0,y-55,0,y+62)
      light.addColorStop(0,'#fff18400');light.addColorStop(.5,'#fffbb2');light.addColorStop(1,'#ffc23900')
      c.save();c.globalAlpha=strength;c.fillStyle=light;c.fillRect(from,y-55,to-from,117);c.restore()
    }
    lit(a,pole,sweep*(1-.85*after))
    lit(pole,b,after)
  }
  line(c,'#fffaed',m?4:7,zero,y-94,zero,y+133)
  const stripe=(x:number,from:number,to:number)=>{
    line(c,'#4d2530',m?5:8,x,from,x,to)
    for(let v=from;v<to;v+=17)line(c,'#ffcd4a',m?4:6,x,v,x,Math.min(v+9,to))
  }
  stripe(pole,showRange?y+8:y-11,y+119)
  const h=tight?(m?165:204):m?128:156
  const rise=wide&&!i?beat(0,.14):1
  flag(c,'new',mid,y-h-42*(1-rise),h/92,.03*Math.sin(t*18))
  dot(c,'#4f254074',mid-20,y,33,4)
  const hand=!wide&&!i?Math.sin(beat(.1,.69)*Math.PI):0
  const hammer=wide?beat(.53,.64)-beat(.7,.84):beat(.093,.23)-beat(.35,.66)
  const pull=wide&&!i?Math.sin(draw*Math.PI):0
  stripe(pole,y-97,y-11)
  dot(c,'#ffdb55',pole,y-97,m?3:5)
  if(!showRange){
    // There is an observed gain but no defensible interval. Leave the rope coiled.
    const helper=mid+150*k+Math.min(75,-s.left*.15)
    dot(c,'#34203c5c',helper-33*k,y+3,61*k,9*k)
    prop('coil0',helper,y-2,k*1.12)
    return
  }
  for(const side of [-1,1]){
    const x=side<0?a:b
    const stepX=x+side*36*k,stepY=y-4
    dot(c,'#34203c5c',stepX-33*k,stepY+7,61*k,9*k)
    if(gather&&side>0){
      const u=b+38*k
      const gait=[1,2,4,0][Math.floor((readings[0].high-current.high)*.65)%4]
      prop('coil'+(current.still?0:gait),u,y-2,k*1.12)
    }else if(gather&&!current.still){
      prop('outLow'+Math.floor(t*36)%4,stepX,stepY,k)
    }else if(pull>.22){
      prop(side>0?'outHigh'+Math.floor(t*28)%4:'outLow'+Math.floor(t*28)%4,stepX,stepY,k)
    }else s.spot(x,stepY,k,()=>{
      prop(side<0?'low'+Math.round(3*hand):'high'+Math.round(4*hammer))
    },side<0?0:tight?-.06:0)
  }
  if(!wide&&!i){
    const reach=beat(.07,.435)
    const end=zero+(pole-zero)*reach
    const v=y-29*k
    line(c,'#5c2930',8,zero,v,end,v)
    line(c,'#ffce5a',5,zero,v-1,end,v-1)
    for(let i=0;i<=10*reach;i++){
      const u=zero+(pole-zero)*i/10
      line(c,'#53253a',1.7,u,v-3,u,v+2)
    }
    if(reach===1)dot(c,'#fffdd8',pole,v,5)
  }
  peg(s,a,y,k);peg(s,b,y,k)
  cord(s,a,b,y-6,2+pull*34,m?.73:1.17)
}
