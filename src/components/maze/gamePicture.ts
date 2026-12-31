import type {Stage} from './stage.ts'
import {stage} from './stage.ts'
import {board,box,dot,line,flag} from './timber.ts'
import {assignment} from './assignment.ts'
import {success,horn} from './success.ts'
import {screen} from './evening.ts'
import {counting} from './counting.ts'
import {wait} from './wait.ts'
import {cord,glow,meadow} from './rope.ts'
import type {Season,Step} from './game.ts'
import {beats,waiting,lateVisitors} from './season.ts'
import {ramp} from './maze.ts'

// The four controls hang directly below their stations. On a narrow
// screen, the selected station fills the frame.
export function stations(s:Stage,active:number){
  const {m,c,spot,windowAt,act,top,bottom,left,right}=s
  s.field('morning',229)
  const gap=(right-left)/4
  for(let j=0;j<4;j++){
    if(m&&j!==active)continue
    const x=m?195:left+gap*(j+.5),k=m?1.17:Math.min(1.21,gap/269)
    const y=m?252:211
    if(j===0)windowAt(x,y,.61*k,'draw',.37)
    if(j===1)horn(s,x+7,y+46*k,1.24*k,0)
    if(j===2){
      act('read',x-36*k,y+56*k,.589*k)
      s.person('student',x+55*k,y+67*k,1.31*k,{map:'old'})
    }
    if(j===3)spot(x,y-34*k,k*.606,()=>{
      board(c)
      for(let i=0;i<4;i++){
        const u=i*71-137
        line(c,'#fff1ba',3,u,-43,u+56,-43,u+56,33,u,33,u,-43)
        line(c,'#fff1ba',4,u,-19,u+56,-19)
        dot(c,'#fff1ba',u+16,-47,6);dot(c,'#fff1ba',u+41,-47,6)
        line(c,'#73d4b9',6,u+11,3,u+24,16,u+48,-8)
      }
    })
  }
  const g=c.createLinearGradient(0,m?293:263,0,m?383:342)
  g.addColorStop(0,'#31172800');g.addColorStop(1,'#311728ed')
  c.fillStyle=g;c.fillRect(left,top,right-left,bottom-top)
}

function record(s:Stage,a:Season){
  const {c,spot,w}=s
  meadow(s,true)
  spot(w/2,169,1.24,()=>board(c))
  const x=w/2
  flag(c,'new',x,273,1.56)
  if(a.estimate){
    const half=162
    const zero=x-half*4/3.5,pole=x-half*2/3.5
    box(c,'#fff5de',zero,341,6,134)
    box(c,'#542331',pole,342,8,126)
    for(let i=0;i<6;i++)box(c,'#ffdb45',pole,342+20*i,8,11)
    for(const u of [x-half,x+half]){
      box(c,'#6a3428',u-7,374,14,52);dot(c,'#ffc35d',u,374,9,4)
    }
    cord(s,x-half,x+half,415,4,1.2)
  }else{
    dot(c,'#4923357d',x-38,423,121,16)
    s.prop('coil0',x-85,435,1.44)

  }
}
function reality(s:Stage,a:Season){
  const {c,m,w,top,left,right,bottom,person,windowAt}=s
  const {maps,mother,ledger}=a.tickets
  const width=right-left,h=bottom-top
  const size=Math.max(width/s.art.field.width,h/s.art.field.height)
  const fw=size*s.art.field.width,fh=size*s.art.field.height
  c.drawImage(s.art.field,(w-fw)/2,(510-fh)/2,fw,fh)
  const earth=c.createLinearGradient(0,251,0,399)
  earth.addColorStop(0,'#c4814600');earth.addColorStop(1,'#be7641')
  c.fillStyle=earth;c.fillRect(left,251,width,bottom-251)
  if(a.broken){
    const center=w*.455
    line(c,'#bc7541',m?70:84,center-42,135,center+86,540)
    line(c,'#e4a94f',m?48:62,center-42,135,center+86,540)
    for(let i=0;i<100;i++)s.straw(center-47+1.29*i+21*Math.sin(i*5),127+i*4,.47,i)
  }
  const x=w*.5
  if(a.fresh.lost){
    box(c,'#211941ad',left,top,width,h)
    windowAt(x-34,158,.61,a.tickets.gate.booth,0,ledger)
    glow(s,x-41,167,163,'#ff982fbd')
    for(const [i,{leader,other}] of lateVisitors.entries()){
      const u=x-142+i*129,v=i===1?279:259
      const map=waiting[i].flag
      if(other==='sleepy'){
        s.pose('nap',u+66,v+11,1.12)
        flag(c,map,u+86,v-106,1.02)
      }else{
        person(other,u-42,v-7,.95)
        flag(c,map,u-23,v-142,1.1)
      }
      person(leader,u,v,1.1,{raised:1})
      screen(s,u+34,v-88,1.1,false)
    }
  }
  if(!a.issue){
    // The three of them stay with the pegs, considering both sides.
    const pole=x-73
    dot(c,'#64323773',x-67,380,156,13)
    s.prop('survey4',x+19,377,.756)
    line(c,'#fff1d0',7,x-155,312,x-155,491)
    box(c,'#542331',pole,274,9,191)
    for(let i=0;i<10;i++)box(c,'#ffdb45',pole,274+19*i,9,11)
    flag(c,'new',x,305,1.39)
    for(const side of [-1,1]){
      const u=x+side*132
      dot(c,'#64323773',u+side*69,431,93,14)
      s.prop(side<0?'low0':'high0',u,432,1.5)
      box(c,'#642730',u-7,373,15,64)
      dot(c,'#ffc35d',u,373,9,4)
    }
    cord(s,x-132,x+132,427,5,1.38)
    return
  }
  if(!a.plan.gate){
    if(!a.fresh.lost){
      person('elder',x-167,214,1.22,{map:maps.Grandparents,walk:22})
      person('friend',x-98,219,1.08,{walk:10})
      person('mum',x+43,280,1.17,{walk:22})
      person('dad',x+152,254,1.16,{map:maps.Family,walk:38})
      for(let i=0;i<64;i++){
        const v=i<26?x-243+i*8:x-38+(i-26)*8
        s.corn(v,(i<26?280:342)+11*Math.sin(i*7),.65,i)
      }
    }
    for(let i=0;i<2;i++){
      const u=x-193+133*i,y=434-i*32
      dot(c,'#5426348f',u-25,y+16,67,10)
      if(!i)flag(c,maps.Runners,u-44,y-225,1.41,-.1)
      s.prop('win'+i,u,y,1.78)
    }
  }else if(a.plan.gate===1){
    const u=x-(a.early||a.fresh.lost?123:0)
    person('mum',u-63,425,1.35,{yaw:-1,map:mother})
    person('dad',u+76,434,1.34,{map:maps.Family,look:1})
    s.pose('sit',u,463,.84)
  }else if(a.broken||a.early){
    person('elder',x-75,334,1.36,{map:maps.Grandparents,walk:38})
    person('friend',x-149,311,1.27,{walk:11})
    if(a.early)person('runner',x+11,314,1.07,{walk:24,map:maps.Runners})
    if(a.broken&&!a.early)person('dad',x+58,478,1.63,{map:maps.Family,leaves:true,walk:30})
  }
  if(a.early){
    dot(c,'#51253a82',x+103,465,147,17)
    s.prop('doze',x+124,465,.88)
    s.spot(x+33,467,.481,()=>s.prop('bottle'),-1.48)
  }else if(a.fresh.lost)s.host(x+121,489,.78,0,.41,.85,1)
}
export function picture(s:Stage,a:Season,step:Step,half:number){
  const {t,m,c,art}=s
  const frame=(p:number)=>stage(c,art,m,p,-s.left,-s.top)
  // A new season repeats the chosen gate rule, including a split family.
  function gate(progress:number){
    const {shot}=a.tickets.gate
    assignment(frame(shot==='together'?progress*.35:progress),beats.assignment.indexOf(shot),a.tickets)
  }
  if(step==='gate')gate(t)
  if(step==='wall'){
    if(a.broken)assignment(s,4,a.tickets)
    else if(t<.63)success(frame(.93*t/.63),3,a.tickets)
    else success(frame(.85*(t-.63)/.37),4,a.tickets)
  }
  if(step==='noon')wait(s,0,a)
  if(step==='count'){
    if(t<.43)counting(frame(.88*t/.43),a.plan.exit?2:0)
    else if(a.plan.exit&&t>.72)gate((t-.72)/.28)
    else counting(frame(.2+.58*ramp(.43,1,t)),3,a.tickets.gate.booth)
  }
  if(step==='end'){
    if(half===0)record(s,a)
    else reality(s,a)
  }
}
