import type {Stage} from './stage.ts'
import {board,line,dot,path,flag,box} from './timber.ts'
import {meadow,measure,layout,glow} from './rope.ts'
import {exampleAt,release,slices} from './decision.ts'
import {horn} from './success.ts'
import {keeper} from './walkers.ts'

function close(s:Stage,i:number){
  const {c,m,beat,act,t}=s
  meadow(s,true)
  const {pole}=layout('decide',i,t,m)
  const walk=beat(.045,.61),step=Math.sin(walk*21)
  const u=i===0?pole+(m?178:442)*(1-walk):m?287:815
  const k=m?.34:.45
  if(i===0){
    act(walk===1?'read':step>0?'stride':'pace',u,214-Math.abs(step)*4,k)
  }else{
    if(i===2){
      const run=beat(.05,.62)
      for(let j=0;j<(m?4:9);j++)s.prop('bed',s.left+j*(m?118:160),102+run*25,m?.37:.5)
    }
    s.host(u,179,k,.15,i===2?beat(.11,.4):0)
  }
  if(i===1){
    for(let j=0;j<3;j++)dot(c,j===exampleAt(t)?'#fffad3':'#623948',s.w*.5+22*(j-1),97,5)
  }
  measure(s,'decide',i)
}
function slice(s:Stage){
  const {c,m,spot,beat,host}=s
  meadow(s,true)
  const go=beat(.025,.55)
  const u=m?79:271,v=m?272:356
  spot(u,v,m?.76:1.55,()=>{
    dot(c,'#42203180',-53,17,111,14)
    for(let i=0;i<slices-1;i++){
      const r=(i-9)*.074
      flag(c,i%2?'new':'old',(i-9)*9,-130+(i%5)*13,.82,r)
    }
    path(c,'#74362b','M-70 -55H76L58 19L-51 22Z')
    for(let i=0;i<8;i++)line(c,i%2?'#d87733':'#ffbe59',6,-69+i*2,-55+10*i,73-i*2,-57+10*i)
    for(let i=-3;i<=3;i++)line(c,'#854222',5,i*20,-58,i*16,18)
  })
  const x=(m?146:459)+(m?4:146)*go,y=352+78*go
  host(m?312:902,418,m?.43:.86,beat(.13,.52))
  // The messenger brings just one of the twenty slice flags.
  spot(x,y,m?1.41:1.92,()=>{
    dot(c,'#37283f65',-17,1,54,6)
    flag(c,'new',35,-108,.86)
    s.prop('outLow'+(go===1?3:Math.floor(go*16)%4))
  },.12*(1-go))
  s.foreground()
}
export function whole(s:Stage,rollout:boolean){
  const {m,c,top,bottom,left,right,beat,put,t}=s
  const w=right-left,h=bottom-top
  box(c,'#aa6846',left,top,w,h)
  const scale=Math.max(w/s.art.field.width,h/s.art.field.height)
  const fw=s.art.field.width*scale,fh=s.art.field.height*scale
  c.drawImage(s.art.field,left+(w-fw)*.5,top+(h-fh)*.5,fw,fh)
  const haze=c.createLinearGradient(0,top,0,bottom)
  haze.addColorStop(0,'#ebdeff75');haze.addColorStop(.55,'#ffc47c00');haze.addColorStop(1,'#80435766')
  c.fillStyle=haze;c.fillRect(left,top,w,h)
  glow(s,right,top,400,'#ffefa590')
  if(rollout){
    const x=m?96:221,y=m?159:210,k=m?.408:.704
    s.windowAt(x,y,k,'draw',beat(.35,.82)*17)
    horn(s,m?311:451,m?214:211,m?.817:1,0)
    if(t>.78)s.spot(m?286:820,m?31:61,m?.51:.78,()=>{
      c.scale(1,.41);board(c)
    })
    for(let i=0;i<8;i++){
      const row=Math.floor(i/4)
      const u=x+(i%4-1.65)*(m?42:79)+row*(m?8:31)
      const v=y+84+row*(m?94:128)+10*Math.sin(i*32)
      s.person(['runner','mum','friend','teen','dad','mate','elder','student'][i],u,v,m?.67:.95,
        {map:i<release(t)?'new':'old',walk:beat(.42,.88)*80+i*12})
    }
    s.spot(m?62:230,m?460:485,m?.72:1,()=>{
      for(let i=-1;i<=1;i++)flag(c,'old',17*i,-91+i*5,.85,i*.18)
      path(c,'#944126','M-41 -33H43L33 11H-30Z')
      for(let j=0;j<4;j++)line(c,'#ffbc57',5,-37+2*j,-30+j*11,40-2*j,-31+j*11)
    })
  }
  const look=rollout?beat(.012,.156)-beat(.264,.38):1
  const nod=rollout?Math.sin(Math.PI*beat(.32,.46)):0
  s.spot(m?266:800,484,m?.66:1.04,()=>keeper(c,put,{look,drop:0,raise:1,check:nod,click:0,joy:.55*beat(.41,.5)},t))
}
export function decide(s:Stage,i:number){
  if(i<3)close(s,i)
  else if(i===3)slice(s)
  else whole(s,true)
}
