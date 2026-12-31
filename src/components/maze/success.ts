import {reach,type Stage} from './stage.ts'
import {board,box,dot,line,path} from './timber.ts'
import {outcome,draw} from './season.ts'
import {ramp} from './maze.ts'

function clicks(s:Stage,cost:boolean){
  const {m,c,t,beat,spot,person,put,host,corn,straw}=s
  const back=cost?beat(0,.54):0
  const x=(m?193:638)+(m?74:177)*back,y=492-30*back
  const k=(m?.94:1.24)-(m?.29:.41)*back
  const click=Math.pow(Math.max(0,Math.cos((t-(cost?.79:.68))*Math.PI*2)),4)
  s.field('noon',274+80*back)
  const lane=(m?128:400)+back*(m?-12:24)
  for(let i=0;i<75*back;i++){
    const u=Math.sin(8.21*i),v=i/75
    straw(lane+u*(m?45:102)+52*v,52+346*v,.38+v*.71,i)
  }
  for(let i=0;i<88;i++){
    const side=i%2?-1:1,offset=(m?122:211)+i%9*13
    corn(lane+side*offset+i*.55,131+2.12*i,(m?.63:.95)+i/285,i)
  }
  const walk=(cost?t*195:t*160)
  const dx=lane+(m?47:139)*(cost?t-.55:t),dy=cost?238+138*t:200+115*t
  if(!cost){
    person('runner',dx-(m?59:92),dy+18,m?.96:1.42,{map:draw.Runners,walk})
    person('mate',dx-(m?95:151),dy+79,m?.94:1.29,{walk:walk+24})
  }else{
    const z=m?1.05:1.58
    spot(dx-32*z,dy-25*z,z,()=>{
      put('ear1',0,0,.98)
    },-1.11-.095*Math.cos(walk*.19))
    person('mum',dx-68*z,dy-21*z,z,{walk,leaves:true})
    person('dad',dx+29*z,dy+24*z,z,{map:draw.Family,walk,leaves:true})
    person('dog',dx-14*z,dy+74*z,z*.94,{walk,leaves:true})
    put('crow'+Number(click>.3),lane-(m?83:211),421,1.42)
    put('crow'+Number(click<.3),lane-(m?59:157),447,1.09)
  }
  host(x,y,k,0,.27,click,.72+.23*click)
  spot(x-23*k,y-344*k,k,()=>{
    path(c,'#c56b1c','M0 12L-18 -17L5 2L-1 -17L23 6L38 -6L26 17Z')
    path(c,'#ffdd6d','M-16 -15L4 8L2 -9L13 6L38 -9L27 12L9 13Z')
    path(c,'#ffe691','M33 12Q53 0 58 13Q46 7 39 17Z')
  })
}
function morning(s:Stage){
  const {c,m,spot,host,beat,windowAt,t}=s
  s.field('morning',250,true)
  box(c,'#53619a40',0,0,s.w,510)
  windowAt(m?193:228,m?123:173,m?.49:.77,'book')
  const bx=m?195:701,by=m?173:232
  spot(bx,by,m?.95:1.53,()=>board(c))
  const x=m?71:333,y=m?480:453,k=m?.61:1.02
  host(x,y,k,0,beat(.51,.75),0,0,true)
  const n=Math.min(2,Math.floor(t/.16)),lower=beat(.48,.71)
  const tx=bx+(m?-89:-210)+22*ramp(.015,.124,t-.16*n)
  const ty=by+(n-1)*(m?54:85)+14+4*Math.cos(t*164)
  const u=tx+(x+91*k-tx)*lower,v=ty+(y-125*k-ty)*lower
  const ax=x+48*k,ay=y-203*k
  const stretch=Math.min(1,104*k/Math.hypot(u-ax,v-ay))
  const px=ax+(u-ax)*stretch,py=ay+(v-ay)*stretch
  // The chalk fits in a long wooden holder for the upper lines.
  if(lower<1){
    line(c,'#6d3925',6,px,py,u,v)
    line(c,'#ffca78',2,px+1,py,u+1,v)
    line(c,'#fff6d8',5,u,v,u+3,v-9)
  }
  reach(c,ax,ay,px,py,k)
}
function horn(s:Stage,x:number,y:number,k:number,n:number){
  const {c,spot,put}=s
  put('tower',x,y,k)
  spot(x-20*k,y-139*k,k,()=>{
    path(c,'#542131','M0 0L-50 -24V18L0 4Z')
    path(c,'#faab30','M0 -1L-48 -20V12L0 2Z')
    line(c,'#ffe099',2,-4,0,-46,-14)
    dot(c,'#ffe578',-48,-4,7,21);dot(c,'#a44120',-50,-4,5,17)
    if(n>.2)for(const j of [-1,0,1]){
      line(c,'#4b2333',6,-61,j*14,-61-22*n,j*31)
      line(c,'#fff39d',3,-61,j*14,-61-22*n,j*31)
    }
  },-.81*(1-n))
}
function wall(s:Stage,correct:boolean){
  const {c,m,w,beat,t,corn,put,person,windowAt,spot}=s
  s.field(correct?'noon':'morning',199,true)
  const warn=correct?0:beat(.31,.39)
  const tx=m?310:872
  windowAt(m?92:256,m?113:168,m?.4:.68,outcome('success',3,t).stopped?'old':'draw',.33)
  if(correct)put('tower',tx,m?183:269,m?.98:1.44)
  else horn(s,tx,m?183:269,m?.98:1.44,warn)
  const advance=beat(.07,.29),turn=correct?beat(.47,.63):0
  const step=correct?beat(.61,.91):0
  const boot=correct?0:beat(.18,.34)-beat(.53,.68)
  const k=m?1.18:1.61
  const x=w*.52+(advance-1)*(m?37:69)-(m?77:176)*step
  const y=(m?296:308)+99*boot+16*step
  const look=1-beat(.13,.24)+beat(.29,.39)-beat(.42,.54)
  const yaw=1-2*turn
  const walk=step>0?step*214:advance<1?advance*83:undefined
  const follow=beat(.59,.89)*Number(correct)
  person('mum',x-93*k+follow*194*k,y-93*boot-33*k-42*Math.sin(follow*Math.PI),k,{walk:follow>0?follow*115:walk,yaw:1-2*follow,look})
  person('dog',x+75*k-123*k*turn,y+12*k-65*boot,k*.78,{walk,look:1-look,yaw})
  person('dad',x,y,k,{map:draw.Family,walk,look,yaw,aim:.15})
  if(correct&&t<.5)spot(x+34*k,y-(41+9*look)*k,k,()=>{
    box(c,'#232337',-9,-21,19,28);box(c,'#fff4da',-7,-19,15,22)
    line(c,'#015b5b',2,3,1,3,-10,-4,-10,-1,-14)
  })
  const edge=m?446:458
  const slots=m?80:168
  for(let j=0;j<slots;j++){
    const u=w*j/slots,z=u-w*.52,hit=Math.abs(z)<(m?22:34)
    const tilt=hit&&!correct?1.25*beat(.24,.39)+.27*Math.sin(71*t)*boot:0
    const v=edge+10*Math.sin(j*7)+14*Math.cos(j*31)
    corn(u,v,k*.99,j,tilt)
  }
  if(boot>0)spot(x-6*k,edge-23+boot*31,k,()=>{
    c.beginPath();c.rect(0,-22,68,29);c.clip()
    put('dad11k5',-49*(1-boot))
  })
  if(correct&&t>.28&&t<.56){
    const reach=beat(.28,.36)-beat(.48,.56)
    const u=x+7*k+reach*31*k,v=y-47*k+reach*48*k
    line(c,'#314769',11*k,x,y-50*k,u,v)
    line(c,'#eea36b',4*k,u,v,u+14*k,v+5*k)
    dot(c,'#faaa6c',u,v,6*k)
    corn(x+49*k,edge-8,k*.91,7,.04+reach*.09)
  }
}
export function success(s:Stage,i:number){
  const {shot}=outcome('success',i,s.t)
  if(shot==='clicks'||shot==='cost')clicks(s,shot==='cost')
  else if(shot==='plan')morning(s)
  else wall(s,shot==='turn')
  s.foreground()
}
