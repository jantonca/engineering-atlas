import type {Tickets} from './game.ts'
import type {Stage} from './stage.ts'
import {board,box,dot,line,path,flag} from './timber.ts'
import {outcome,draw,visitorsAtExit} from './season.ts'
import {ramp} from './maze.ts'

function clicks(s:Stage,cost:boolean){
  const {m,c,t,beat,spot,person,put,host,corn,straw}=s
  const back=cost?beat(0,.54):0
  const x=(m?(cost?193:205):638)+(m?74:177)*back,y=492-30*back
  const k=(m?.94:1.24)-(m?.29:.41)*back
  const clicks=cost?[.79]:visitorsAtExit
  const click=Math.max(...clicks.map(time=>1-ramp(0,.056,Math.abs(time-t))))
  const joy=cost?.72+.23*click:clicks.reduce((v,time)=>v+.31*beat(time-.03,time+.067),0)
  s.field('noon',cost?274+80*back:122)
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
    const groups=[['runner','mate',draw.Runners],['teen','kid',draw.Teenagers],['elder','friend',draw.Grandparents]] as const
    groups.forEach(([lead,other,map],i)=>{
      const p=(t-clicks[i])/.264
      if(p<-.82||p>1.55)return
      const z=(m?1.08:1.58)*(1+.25*p)
      const emerge=ramp(-.82,-.22,p),depart=ramp(.01,1.4,p)
      const u=(m?102:350)-(1-emerge)*(m?202:373)-depart*(m?60:144)
      const v=320+p*215+depart*41
      dot(c,'#4f283575',u,v,26*z,4*z)
      dot(c,'#4f283575',u-38*z,v-45*z,20*z,3*z)
      person(other,u-38*z,v-45*z,z*.88,{walk:270*p+41,noShadow:true})
      person(lead,u,v,z,{map,walk:p*270,noShadow:true})
    })
    // A bank across the bend masks the arrivals until they reach the exit.
    const end=m?33:183
    for(let i=Math.floor(s.left/6);i<end/6;i++){
      corn(i*6,261+8*Math.cos(i*41),m?1.08:1.52,i)
    }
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
  host(x,y,k,0,.18+.25*click,click,joy)
  spot(x-23*k,y-344*k,k,()=>{
    path(c,'#c56b1c','M0 12L-18 -17L5 2L-1 -17L23 6L38 -6L26 17Z')
    path(c,'#ffdd6d','M-16 -15L4 8L2 -9L13 6L38 -9L27 12L9 13Z')
    path(c,'#ffe691','M33 12Q53 0 58 13Q46 7 39 17Z')
  })
}
function morning(s:Stage){
  const {c,m,spot,act,windowAt,t}=s
  s.field('morning',250,true)
  box(c,'#53619a40',s.left,s.top,s.right-s.left,s.bottom-s.top)
  windowAt(m?167:203,m?79:141,m?.31:.62,'draw')
  spot(m?227:695,m?177:183,m?.85:1.3,()=>board(c))
  const n=Math.min(3,Math.floor(t/.18)),stroke=n===3?0:Math.sin(t*130)
  act(n===3?'written':'write'+n,(m?74:362)+5*stroke,(m?403:467)+3*Math.cos(t*143),m?.83:1.055)
}
export function horn(s:Stage,x:number,y:number,k:number,n:number){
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
function alarm(s:Stage,tickets?:Tickets){
  const runners=tickets?.breaker==='Runners'
  const {c,m,w,beat,t,corn,person,windowAt,spot,pose,put}=s
  s.field('morning',176,true)
  const warn=beat(.32,.4),start=beat(.07,.255),peek=beat(.51,.605),leave=beat(.765,.915)
  const back=peek*(m?.5:.56)+leave*(m?.5:.44)
  const inside=start-back,z=m?1.19:1.57,entry=w*.52
  const boot=beat(.245,.34)-beat(.454,.57)
  const gateX=m?92:256,gateY=m?107:158,k=m?.41:.65
  const baskets=tickets?.gate.booth==='basket'
  windowAt(gateX,gateY,k,baskets?(warn>.5?'oldOnly':'basket'):'draw',.33,tickets?.ledger)
  if(!baskets)spot(gateX,gateY,k,()=>{
    for(let i=0;i<3;i++){
      const f=1-beat(.36+i*.04,.5+i*.04)
      flag(c,'old',80+i*23,-100+i*4,1,i*.12)
      if(f)flag(c,'new',-29+18*i,-89*f,f,-.15+i*.15)
    }
  })
  horn(s,m?315:882,m?184:268,m?1:1.47,warn)
  const alert=warn>.5
  const rear=m?77:458,ry=m?192:213
  flag(c,tickets?.maps.Grandparents??'old',rear-19,ry-106,.82)
  if(alert)pose('watch',rear,ry,.84)
  else person('elder',rear,ry,.84,{yaw:.37})
  if(tickets)person('friend',rear+40,ry+9,.84)
  else if(alert)pose('alert',rear+40,ry+9,.84)
  else person('kid',rear+40,ry+9,.84)
  const mx=m?57:319,my=m?302:303
  if(runners)person('mate',mx,my,z,{walk:start*60,lean:alert?-.1:.12})
  else{
    if(tickets?.mother)flag(c,tickets.mother,mx-21*z,my-129*z,z)
    if(alert)pose('alarm',mx,my,z)
    else person('mum',mx,my,z,{look:.94})
    person('dog',entry+72*z,my+1,z*.65,{look:alert?1:0})
  }
  const x=entry-(16-4*inside)*z,y=my+6+(m?168:204)*inside
  dot(c,'#542f376b',x-7*z,my+10,28*z*(1-inside),4*z)
  const pole=x-21*z,tip=my-128*z+inside*54,sway=.034*Math.sin(t*63)
  const grip=Math.min(344,y-43*z)
  // His grip slides down the pole as he disappears into the corn.
  line(c,'#42212a',3.6*z,pole,tip+76*z,pole,grip)
  line(c,'#ffce79',1.5*z,pole,tip+76*z,pole,grip)
  flag(c,tickets?tickets.maps[tickets.breaker]:draw.Family,pole+98*z*Math.sin(sway),tip,1.07*z,sway)
  // A low ridge at the back of the breach hides him as he goes into
  // the crop. His phone stays against his chest on the way back.
  const bank=338
  c.save()
  c.beginPath()
  c.rect(s.left,s.top,s.right-s.left,bank-s.top);c.clip()
  if(runners)person('runner',x,y,z,{walk:inside*140,noShadow:true})
  else if(peek===1&&!leave){
    const glance=beat(.60,.657)-beat(.698,.761)
    pose('peek'+Math.round(3-6*glance),x,y,z)
  }else if(back>0)pose('retreat'+(back===1?8:Math.round(inside*16)%8),x,y,z)
  else person('dad',x,y,z,{walk:inside?inside*140:undefined,look:.78,noShadow:true})
  c.restore()
  const edge=451,spacing=m?5.3:6.4
  const gap=beat(.255,.415)
  for(let i=0;i<25*gap;i++)s.straw(entry+Math.sin(i*27)*z*16,421+29*Math.sin(7*i),z*.54,i)
  if(gap){
    spot(entry,bank,z,()=>{
      path(c,'#995423','M-47 28L-48 -15L-26 -13L-34 -21L-10 -9L5 -4L25 -9L33 -7L51 -14L49 46Z')
      path(c,'#e8a338','M-48 -15L-13 -6L18 -11L-5 1L28 -4L36 -14L44 -8L-20 11Z')
      for(let i=0;i<15;i++){
        const u=4.9*i-37,d=Math.cos(i*23.6),splay=Math.sin(i*8.21)
        line(c,i%2?'#723923':'#ffc956',1.6,u+12*d,-4+6*splay,u+4*splay,5+5*d,u-9*d,18+splay*7)
        line(c,'#ffe17c',1,u,-4+8*d,u+14*splay,6*d)
      }
    })
    for(let i=0;i<14;i++)s.straw(entry+(i-7)*4*z,bank+29+13*Math.cos(i*5),.46,i)
  }
  for(let j=Math.floor(s.left/spacing);j<=s.right/spacing;j++){
    const u=j*spacing,d=Math.abs(u-entry)/z
    const shake=d<55?.28*Math.sin(143*t+j)*inside:0
    if(d<22*gap)continue
    const tilt=shake+(d<47?Math.sign(u-entry)*gap*.41:0)
    corn(u,edge+11*Math.sin(j*7),z*.94,j,tilt)
  }
  if(boot>0)spot(entry-25*z,edge+12,z,()=>{
    c.beginPath();c.rect(0,-21,76,32);c.clip()
    if(runners)pose('runnerBoot',-56*(1-boot))
    else put('dad11k5',-56*(1-boot))
  })
}
function corrected(s:Stage,tickets?:Tickets){
  const {m,beat,c,person,pose,put,corn,windowAt,w}=s
  s.field('noon',144,true)
  windowAt(m?83:238,m?96:139,m?.37:.6,tickets?.gate.booth??'draw',tickets?beat(.01,.6)*19:0,tickets?.ledger)
  put('tower',m?328:865,m?184:198,m?.98:1.08)
  const k=m?1.694:1.86,edge=m?301:289
  const touch=beat(.326,.405)-beat(.452,.517)
  const x=w*(m?.36:.447),y=edge+54*k
  const spacing=m?6.5:7.4
  for(let i=Math.floor(s.left/spacing);i<=s.right/spacing;i++){
    const u=spacing*i
    const rustle=Math.abs(u-x-54*k)<19?.21*touch:0
    corn(u,edge+7*Math.cos(i*9),k*.84,i,rustle)
  }
  if(tickets?.breaker==='Runners'){
    const run=beat(.09,.97)*(m?174:520)
    person('mate',w*.19+run-47,y+37,k*.91,{walk:run+21,lean:.14})
    person('runner',w*.28+run,y,k,{walk:run,map:tickets.maps.Runners,lean:.1})
    return
  }
  // This leaf grows out of the wall. Its tip folds away from the
  // fingertip and springs back when he lets go.
  const bend=beat(.344,.411)-beat(.456,.529)
  s.spot(x+56*k,y-58*k,k,()=>{
    const dx=-7+9*bend,dy=4-6*bend
    const tip=`${dx} ${dy}`
    path(c,'#733b2a',`M31 3Q26 -54 4 -29Q-1 -20 ${tip}Q12 -36 20 -20L28 3Z`)
    path(c,'#bc7025',`M29 -4Q18 -55 3 -26L4 -19L1 -22L${tip}Q10 -23 16 -21L18 -26Z`)
    path(c,'#ffcd52',`M23 -22Q11 -46 ${tip}Q9 -22 14 -25L12 -27L16 -27Z`)
  })
  const look=1-beat(.091,.175)+beat(.205,.29)-beat(.306,.38)
  const turn=beat(.512,.648),go=beat(m?.596:.635,.938)
  const dad=x-go*(m?40:188),mum=x+(m?68:156)*k
  const map=tickets?.maps.Family??draw.Family
  if(turn===0){
    dot(c,'#401e3285',x-11*k,y+1,35*k,4*k)
    flag(c,map,x-21*k,y-129*k,k)
    pose(touch>0?'touch'+Math.ceil(touch*5):'left'+Math.round(look*5),x,y,k)
  }else person('corrected',dad,y,k,{map,yaw:1-turn*2,walk:go?go*188:undefined})
  const follow=beat(.66,.966)
  person('mum',mum+(m?19:0)*turn-(m?18:134)*follow,y+(m?32:26)*k,k*.93,{
    map:tickets?.mother,yaw:1-2*beat(.485,.665),walk:follow?follow*141:undefined,look})
  const run=beat(.55,.862)
  person('dog',x-(m?53:83)-run*(m?27:195),y+(m?55:49)*k,k*.56,{
    yaw:1-2*beat(.415,.55),walk:run?run*225:undefined,look:.73})
}
export function success(s:Stage,i:number,tickets?:Tickets){
  const {shot}=outcome('success',i,s.t)
  if(shot==='clicks'||shot==='cost')clicks(s,shot==='cost')
  else if(shot==='plan')morning(s)
  else if(shot==='horn')alarm(s,tickets)
  else corrected(s,tickets)
  s.foreground()
}
