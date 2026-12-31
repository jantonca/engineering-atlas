import {outcome,rows,places,waiting,checkout} from './season.ts'
import {rail,line,path,box,dot,ledger,flag,plank} from './timber.ts'
import {reach,type Stage} from './stage.ts'
import {ramp} from './maze.ts'

function missingHat(s:Stage){
  const {c,m,w,t,beat,spot,put,person,host}=s
  const first=beat(.01,.18),back=beat(.24,.43),again=beat(.51,.72)
  const now=first-back+again
  const yaw=1-2*(beat(.17,.25)-beat(.41,.53))
  const x=(m?91:270)+now*(m?26:200),y=211+now*119
  const k=m?1.3:1.61,walk=now===1||now===0?undefined:now*210
  const hx=x+(m?29:49)*k,hy=y+59*k
  const pick=beat(.44,.55)
  const pole=m?34:149
  // The first click deposits their only flag. It stays here on both trips.
  const plant=beat(.12,.22)
  const tick=(a:number)=>ramp(a-.06,a,t)-ramp(a+.02,a+.1,t)
  const click=tick(.16)+tick(.7)
  const label=counter(s,m)
  host(label.x,label.y,label.k,0,0,click,0)
  person('student',x,y,k,{walk,yaw})
  person('boy',hx,hy,k*.81,{walk,yaw,wave:t>.7?1:0,lean:.29*(beat(.38,.45)-beat(.46,.53))})
  const hatX=(m?175:319)*(1-pick)+hx*pick,hatY=291*(1-pick)+(hy-62*k)*pick-41*Math.sin(pick*Math.PI)
  spot(hatX,hatY,k,()=>{
    path(c,'#882626','M-16 0Q-12 -24 9 -10L15 1L23 4L14 6L-13 4Z')
    path(c,'#e23329','M-12 0Q-4 -18 8 -9L13 0Z')
    line(c,'#ffc064',2,-11,1,10,1)
    dot(c,'#fff4ce',-4,-11,4)
  },-.22)
  box(c,'#442530',pole-9,381,16,107)
  plank(c,pole-26,377,m?100:171,23)
  for(let j=0;j<3;j++)dot(c,'#47202c',pole+j*(m?29:54),385,6,4)
  const size=k+(1.42-k)*plant
  flag(c,rows[0][0].flag,(x-21*k)*(1-plant)+pole*plant,(y-114*k)*(1-plant)+(384-size*92)*plant,size)
  if(!m)put('crow0',w*.8,453,1.8)
}
function counter(s:Stage,m:boolean){
  return {x:m?257:745,y:423+4*s.beat(.7,.8),k:m?.68:1.11}
}
function post(s:Stage,p:number,x:number,y:number){
  const {c,m}=s
  if(!p)return
  const k=m?.8:1.15
  const u=m?342:984,v=m?132:120
  box(c,'#5c2926',u-15,v-74,32,244);box(c,'#ba6c35',u-9,v-74,22,238)
  dot(c,'#281e2f',u,v-36,6)
  const a=x+(u-x)*p,b=y+(v-y)*p
  // Clip the opening's hand away when the tally hangs on the nail.
  line(c,'#381e2a',3,a,b-16,a,b-41)
  dot(c,'#312238',a,b,31*k)
  dot(c,'#cab293',a+2,b-2,28*k)
  dot(c,'#494654',a+4,b-2,23*k)
  box(c,'#21172a',a-15*k,b-9*k,39*k,15*k)
  for(let j=0;j<4;j++)box(c,'#ffe79c',a+(-12+9*j)*k,b-7*k,5*k,10*k)
  line(c,'#fdf0d1',3*k,a-17*k,b-19*k,a-5*k,b-25*k,a+5*k,b-24*k)
}
function checkIn(s:Stage,holes:boolean){
  const {m,c,host,beat,spot,person}=s
  const left=m?14:167,width=m?362:862,step=width/places
  const upper=m?345:334,lower=m?449:444
  const hole=rows[1].indexOf(waiting[1])
  const tx=left+step*(hole+.5)
  const inspect=holes?beat(.09,.34):0,withdraw=holes?beat(.48,.61):0
  const hang=holes?1:beat(.02,.22)
  const book=holes?0:beat(.21,.47)
  const crouch=inspect-withdraw
  const k=(m?.66:.81)+crouch*.09
  const x=holes?tx-(m?70:108)+(m?137:336)*(1-inspect):m?239:753
  const y=holes?291+194*crouch-12*withdraw+4*Math.sin(36*inspect):292
  if(!holes){
    const to=beat(.03,.39)
    const hand=beat(.22,.34),sx=m?119:407,sy=243+36*to,z=m?1:1.28
    const x=sx+to*(m?15:66)
    person('junior',x-49*z,sy-11*z,z*.84,{walk:to<1?to*90:undefined})
    person('teacher',x,sy,z,{walk:to<1?to*90:undefined})
    if(hand<1){
      const u=left+.5*step,v=lower-1.4*step
      flag(c,checkout[4].flag,(x-21*z)*(1-hand)+u*hand,(sy-129*z)*(1-hand)+v*hand,z*(1-hand)+step*.018*hand)
    }
  }
  post(s,hang,x+108*k,y-286*k)
  const stride=holes?Math.sin(Math.PI*(inspect*6+withdraw*4)):0
  host(x,y,k,holes?beat(.68,.86):.18,.78*(1-beat(.63,.77)),0,0,true,stride)
  const ax=x+47*k,ay=y-201*k
  if(!holes){
    reach(c,ax,ay,ax+43*k,ay-69*k+105*hang,k)
    if(book)spot(x-(m?3:42),y-67,(m?.86:.88)*book,()=>ledger(c,-1,checkout))
  }
  for(const u of [left+6,left+width-18])box(c,'#532624',u,upper,17,172)
  rows.forEach((row,j)=>{
    const count=holes?places:Math.ceil(beat(j?.34:.13,.76+j*.09)*places)
    spot(left,0,1,()=>rail(c,width,j?lower:upper,row[0].flag,row.map(r=>r.back),count))
  })
  if(holes){
    const poke=beat(.32,.39)-beat(.48,.56)
    const u=ax+41*k+(tx-ax-41*k)*poke
    const v=ay+86*k+(lower-ay-86*k-17)*poke
    reach(c,ax,ay,u,v,k)
    line(c,'#ffb867',7*k,u,v,u,v+21*poke)
  }
}
function phones(s:Stage,restart:boolean){
  const {m,w,c,beat,person,t,windowAt,spot}=s
  const k=m?1.13:1.73
  windowAt(w*.5,m?166:213,m?.76:.96,'draw',restart?beat(.02,.37)*11:0,checkout)
  const {lateFlags}=outcome('counting',restart?4:3,t)
  for(const [i,map] of lateFlags.entries()){
    const move=restart?beat(.18+i*.07,.67+i*.09):0
    const x=(m?[59,170,273]:[229,496,809])[i]+move*(m?28:115)
    const y=(m?[325,398,300]:[328,388,315])[i]+move*(m?61:49)
    const lift=restart?1-beat(.14,.33):beat(.06,.29)
    const walk=move>0&&move<1?move*160:undefined
    const z=i===1?1.08*k:k
    person(['scout','dad','teen'][i],x,y,z,{map:restart&&t>.09&&t<.2?undefined:map,walk,raised:lift,aim:i===1?.11:-.08})
    const u=x+31*z,v=y-(47+33*lift)*z
    spot(u,v,z,()=>{
      line(c,'#23152a',2,-7,-19,-7,-27)
      box(c,'#151429',-10,-22,20,27);box(c,'#ffe7b9',-8,-19,16,21)
      if(!restart){
        c.strokeStyle='#a73928';c.lineWidth=3
        c.beginPath();c.arc(0,-9,5,7*t,7*t+4.6);c.stroke()
      }else line(c,'#0d5349',2,0,-1,0,-13,-5,-10,0,-13,5,-10)
    },.12)
    if(restart&&t>.12){
      const beam=c.createRadialGradient(u,v,0,u,v,126*z)
      beam.addColorStop(0,'#ffffc9b8');beam.addColorStop(1,'#ffdc6100')
      c.fillStyle=beam;c.beginPath();c.moveTo(u,v);c.lineTo(u+112*z,v+58*z);c.lineTo(u+12*z,v+133*z);c.fill()
      dot(c,'#fffbc9',u,v,5*z)
    }
    if(i===2){
      const wake=restart?beat(0,.24):0
      const hx=x-(m?13:6)*z+34*wake,hy=y+(m?119:124)-63*wake
      if(wake<1){
        dot(c,'#3920369c',hx+31*z,hy+12*z,54*z,9*z)
        dot(c,'#51212a',hx+57*z,hy+4*z,23*z,12*z)
        dot(c,'#b53e20',hx+57*z,hy+2*z,21*z,9*z)
      }
      spot(hx,hy,.86*z,()=>person('boy',0,0,1,{walk,wave:move>.8?.65:0,noShadow:true}),1.4*(1-wake))
      if(!wake){
        for(let j=0;j<3;j++)dot(c,'#fff5db',hx+(54+j*8)*z,hy-(31+14*j+6*Math.sin(12*t))*z,(2+j)*z)
      }
    }
  }
}
export function counting(s:Stage,i:number){
  const {shot}=outcome('counting',i,s.t)
  s.field('dusk',i>=3?200:i<2?211:256)
  if(shot==='hat')missingHat(s)
  else if(shot==='holes'||shot==='list')checkIn(s,shot==='holes')
  else phones(s,shot==='restart')
  s.foreground()
  if(shot==='holes')s.flyToGate(Math.max(0,(s.t-.87)*3.8))
  if(shot==='wait')s.flyToGate(.494+s.t*2.24)
}
