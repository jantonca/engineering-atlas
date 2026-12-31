import {flight,phones} from './evening.ts'
import {outcome,rows,places,waiting,leftEnd,checkIns} from './season.ts'
import {rail,line,path,box,dot,flag,plank} from './timber.ts'
import type {Stage} from './stage.ts'
import {ramp} from './maze.ts'

function missingHat(s:Stage){
  const {c,m,w,t,beat,spot,put,person,host}=s
  const first=beat(.01,.18),back=beat(.24,.43),again=beat(.51,.72)
  const now=first-back+again
  const yaw=1-2*(beat(.17,.25)-beat(.41,.53))
  const x=(m?91:270)+now*(m?26:200),y=211+now*103
  const k=m?1.3:1.61,walk=now===1||now===0?undefined:now*210
  const hx=x+(m?29:49)*k,hy=y+59*k
  const pick=beat(.44,.55)
  const pole=m?37:149
  // The first click deposits their only flag. It stays here on both trips.
  const plant=beat(.12,.22)
  const tick=(a:number)=>ramp(a-.06,a,t)-ramp(a+.02,a+.1,t)
  const click=tick(.16)+tick(.7)
  const label=counter(s,m)
  host(label.x,label.y,label.k,0,0,click,0)
  dot(c,'#46203180',x,y,25*k,4*k)
  dot(c,'#46203180',hx,hy,20*k,3*k)
  person('student',x,y,k,{walk,yaw,noShadow:true})
  person('boy',hx,hy,k*.81,{walk,yaw,noShadow:true,wave:t>.7?1:0,lean:.29*(beat(.38,.45)-beat(.46,.53))})
  const hatX=(m?175:319)*(1-pick)+hx*pick,hatY=291*(1-pick)+(hy-62*k)*pick-41*Math.sin(pick*Math.PI)
  spot(hatX,hatY,k,()=>{
    path(c,'#882626','M-16 0Q-12 -24 9 -10L15 1L23 4L14 6L-13 4Z')
    path(c,'#e23329','M-12 0Q-4 -18 8 -9L13 0Z')
    line(c,'#ffc064',2,-11,1,10,1)
    dot(c,'#fff4ce',-4,-11,4)
  },-.22)
  const step=m?56:78
  stand(s,pole-step/2,step,420,520,1.12,[[],[]])
  const size=k+(1.12-k)*plant
  flag(c,rows[0][0].flag,(x-21*k)*(1-plant)+pole*plant,(y-114*k)*(1-plant)+(427-size*92)*plant,size)
  if(!m)put('crow0',w*.86,419,1.8)
}
function counter(s:Stage,m:boolean){
  return {x:m?257:745,y:423+4*s.beat(.7,.8),k:m?.68:1.11}
}
function stand(s:Stage,x:number,step:number,top:number,bottom:number,size:number,filled?:boolean[][],between?:()=>void){
  const {c,spot}=s
  const r=Math.min(14,step*.37)
  spot(x,0,1,()=>{
    for(let i=0;i<=places;i+=5){
      const a=i*step
      box(c,'#402330',a-r,top-10,2*r,s.bottom-top+15)
      box(c,'#995428',a-r*.94,top-9,r*1.34,s.bottom-top+15)
      line(c,'#efa145',2,a-r*.92,top-6,a-r*.92,s.bottom)
      plank(c,a-r-2,top-12,r*2+4,9)
    }
    rail(c,step,top,rows[0],size,filled?.[0])
  })
  between?.()
  spot(x,0,1,()=>rail(c,step,bottom,rows[1],size,filled?.[1]))
}
function nail(s:Stage,x:number,y:number,k:number){
  const {c,act,t,spot}=s
  const hang=t>.112,reading=t>.265
  // The cord stays on the nail when she frees her hands for the book.
  spot(x,y,k,()=>{
    box(c,'#41232a',87,-330,35,369)
    box(c,'#aa5528',89,-330,24,366)
    line(c,'#ffae4a',4,90,-328,90,36)
    plank(c,84,-330,43,12)
    dot(c,'#391727',103,-294,7)
    dot(c,'#d9bd94',101,-296,3)
    const u=hang?103:142,v=hang?-250:-198
    line(c,'#361929',5,u-16,v-21,u,v-44,u+16,v-21)
    dot(c,'#312238',u,v,31)
    dot(c,'#cab293',u+2,v-2,28)
    dot(c,'#494654',u+4,v-2,23)
    box(c,'#21172a',u-15,v-9,39,15)
    for(let j=0;j<4;j++)box(c,'#ffe79c',u-12+9*j,v-7,5,10)
    line(c,'#fdf0d1',3,u-17,v-19,u-5,v-25,u+5,v-24)
  })
  const take=s.beat(.23,.36)
  act(reading?'read':hang?'hang':'lift',x-22*take*k,y+5*take,k)
}
function checkIn(s:Stage){
  const {m,c,person,t,beat}=s
  const start=m?12:52,step=(s.right-start)/3
  const size=m?.95:1.34
  const top=359,bottom=474
  // Leave the right end out of frame until the next shot. The three
  // empty sockets here belong to the visitors we see approaching.
  const filled=leftEnd.map(row=>row.slice())
  const front:(()=>void)[]=[],moving=[]
  const back=beat(.02,.93)
  person('runner',s.left+back*(m?151:450),201,.86,{map:'old',walk:263*back,noShadow:true})
  person('mate',s.left+back*(m?151:450)+43,185,.74,{walk:244*back,noShadow:true})
  nail(s,m?247:842,294,m?.76:.875)
  for(const {role,other,row,index,time} of checkIns){
    const lower=row===1
    const go=beat(time-.252,time-.078),away=beat(time+.046,time+.231)
    if(t>time)filled[row][index]=true
    if(!go||away===1)continue
    const x=start+step*(index+.5),y=(lower?bottom:top)+7
    const z=m?1.08:1.51
    const u=x-26*z-(x-s.left+95)*(1-go)+(s.right-x+127)*away
    const v=y-14*z+58*(away+go-1)
    const walk=go<1||away?go*277+away*430:undefined
    const place=beat(time-.085,time)
    const arrive=()=>{
      dot(c,'#29193666',u,v,36*z,5*z)
      person(other,u-51*z,v-21*z,z*.81,{walk,noShadow:true})
      if(walk===undefined)s.pose(role+'rail'+Math.round(2*place),u,v,z)
      else person(role,u,v,z,{walk,noShadow:true})
    }
    if(lower)front.push(arrive)
    else arrive()
    if(t<=time)moving.push({row,u:(u+26*z)*(1-place)+x*place,v:(v-129*z)*(1-place)+(y-92*size)*place,k:z+(size-z)*place})
  }
  stand(s,start,step,top,bottom,size,filled,()=>front.forEach(draw=>draw()))
  for(const p of moving)flag(c,rows[p.row][0].flag,p.u,p.v,p.k)
}
function holes(s:Stage){
  const {c,m,t,w,beat,spot}=s
  const [a,b,d]=waiting.map(g=>rows[1].indexOf(g))
  const index=a+(b-a)*beat(.125,.235)+(d-b)*beat(.275,.362)
  const wide=beat(.52,.635)
  const step=m?61-(61-14.55)*wide:38
  const x=(w-step*places)/2+(m?(places/2-index-.5)*step*(1-wide):0)
  const size=m?1.18-.1*wide:.82
  const upper=m?307:319,lower=m?445:447
  const target=x+step*(index+.5)
  const k=m?.76:.84
  const lean=beat(.296,.372)-beat(.531,.614)
  const stride=Math.sin((index-a)*Math.PI*2/3)
  const walking=Math.abs(stride)<.39?'read':stride>0?'stride':'pace'
  const inspect=t<.314?walking:t<.372?'lean':t<.531?'point':t<.578?'lean':t<.625?'search':'shade'
  // The fingertip on the unrotated arm is (113, 26) from the heels.
  // Keep it centred in one socket for the whole hold, including the pullback.
  const standingY=upper-9+(m?12*beat(.58,.625):0)-5*stride**2
  const y=standingY*(1-lean)+(lower-26*k+5)*lean
  const u=target-113*k+(m?22:0)*(1-lean)*beat(.592,.632)
  flight(s,0)
  const soil=c.createLinearGradient(0,178,0,302)
  soil.addColorStop(0,'#ae603900')
  soil.addColorStop(1,'#ae6039')
  c.fillStyle=soil;c.fillRect(s.left,178,s.right-s.left,124)
  const base=c.createLinearGradient(0,302,0,s.bottom)
  base.addColorStop(0,'#ae6039')
  base.addColorStop(1,'#763e35')
  c.fillStyle=base;c.fillRect(s.left,302,s.right-s.left,s.bottom-302)
  for(let i=0;i<(m?10:50);i++){
    const x=(i%2?s.right:s.left)+(i%2?-1:1)*i*(m?1.3:3.6)
    s.corn(x,319-1.4*i+13*Math.cos(i),m?.65:.92,i)
  }
  if(lean<.43)s.act(inspect,u,y,k)
  stand(s,x,step,upper,lower,size,undefined,()=>{
    if(lean>=.43)s.act(inspect,u,y,k)
  })
  if(inspect==='point')spot(target,lower,1,()=>{
    line(c,'#e99c57',6,-1,-2,-1,7)
    line(c,'#ffd594',2,-2,-2,-2,5)
  })
}
export function counting(s:Stage,i:number,booth:'basket'|'draw'='draw'){
  const {shot}=outcome('counting',i,s.t)
  if(shot==='holes'&&s.t>=.89)return flight(s,(s.t-.89)*3)
  if(shot==='wait'&&s.t<.19)return flight(s,.33+s.t*.67/.19)
  if(shot==='wait'||shot==='restart')return phones(s,shot==='restart',booth)
  if(i<2)s.field('dusk',i===0?183:160)
  if(shot==='hat')missingHat(s)
  else if(shot==='holes')holes(s)
  else checkIn(s)
}
