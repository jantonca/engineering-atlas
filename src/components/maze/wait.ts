import type {Tickets} from './game.ts'
import type {Stage} from './stage.ts'
import {watch} from './watch.ts'
import {vines,beds} from './crops.ts'
import {board,box,dot,line,path} from './timber.ts'
import {glow,meadow,measure} from './rope.ts'
import {planLift,evening,lit,readingAt} from './waiting.ts'

function toast(s:Stage,later:boolean,capped:boolean){
  const {m,c,prop,beat,t,spot}=s
  const down=later?readingAt(t).position/5:capped?beat(.57,.95):0
  const lift=beat(.07,.57)
  const j=later||capped&&t>=.57?5+Math.round(down*6+2*(later?beat(.636,.735):beat(.921,.965))):Math.round(5*lift)
  const x=m?236:700,y=m?195:201,k=m?.425:.546
  dot(c,'#42233870',x-23,y+2,68,6)
  spot(x,y,k,()=>{
    box(c,'#764029',99,-56,72,57);box(c,'#e79544',96,-59,78,10)
    for(let a=0;a<3;a++)line(c,'#b55c32',9,105,-39+15*a,165,-39+15*a)
    prop('toast'+j)
    if(j>=5&&j<11){
      const pop=later?1:capped?beat(.54,.71):beat(.596,.815)
      const grab=j===10?.76:j===9?.5:0
      const u=182+48*Math.sin(Math.PI*pop)-40*pop-97*grab
      const v=-361-68*Math.sin(pop*Math.PI)+286*pop*pop-176*grab
      spot(u,v,1,()=>{
        box(c,'#712d22',-11,-17,22,24);box(c,'#edb54e',-11,-18,14,19)
        dot(c,'#ffdf82',0,-19,13,4)
      },.22+6*pop)
      if(j===5&&pop)for(let i=0;i<13;i++){
        const a=i*5.6+t*2
        dot(c,'#fffaca',186+37*Math.sin(a)*pop,-372-48*Math.cos(a)*pop,2+i%5)
      }
    }
  })
}
function parade(s:Stage,later:boolean,capped:boolean,tickets?:Tickets){
  const {m,beat,t,c,left,right,top,bottom}=s
  meadow(s,false)
  const days=later?readingAt(t).position:0
  const level=later?.33+.15*Math.sin(days*6.28):0
  if(later){
    c.save();c.globalAlpha=level
    box(c,'#3c1c53',left,top,right-left,bottom-top)
    c.restore()
    glow(s,right,132,245,'#ff7a2d98')
  }
  if(!m)beds(s,860,112,Math.max(230,right-860),84,.7+days*.06,days/5)
  const visitors=tickets?.parade??[['runner','new'],['mate','old'],['teen','new'],['student','old']] as const
  const go=later?t*.68:beat(.1,.96)*.12
  for(let j=0;j<(m?2:4);j++){
    const x=m?322+go*14+j*29:861+((go+j*.15)%1)*187
    const [role,map]=visitors[j]
    s.person(role,x,153+j%2*18,m?.46:.63,{walk:go*270+25*j,map})
  }
  toast(s,later,capped)
  measure(s,'wait',Number(later))
}
// Light order is a permutation of the field, so a second look never adds a
// second face to the same pumpkin.
function patch(s:Stage){
  const {m,t,c,prop,beat,top,left,right,bottom,w}=s
  s.field('dusk',132)
  const g=c.createLinearGradient(0,top,0,bottom)
  g.addColorStop(0,'#171443e0');g.addColorStop(.35,'#56283dc9');g.addColorStop(1,'#170f33e8')
  c.fillStyle=g;c.fillRect(left,top,right-left,bottom-top)
  const progress=beat(.15,.93),night=evening(t)
  const x=(m?45:159)+(m?240:735)*progress
  const y=m?163:177,k=m?.226:.358
  glow(s,x+45,y-60,168,'#ff912cbb')
  dot(c,'#19102d8a',x-40,y,67,6)
  prop('lamp'+Math.round(Math.sin(progress*41)),x,y,k)
  glow(s,x+k*162,y-k*145,67,'#fff17dc7')
  const cols=m?10:17,rows=Math.ceil(100/cols)
  for(let i=0;i<100;i++){
    const row=Math.floor(i/cols),j=i%cols,d=row/(rows-1)
    const spread=(m?35:59)*(1+.057*d)
    const u=m?24+vines[i].x*342:w*.5+spread*(j-(cols-1)/2+.125*Math.sin(i*32)+.29*Math.sin(17*row))
    const v=m?194+vines[i].y*299:206+d*287+Math.sin(i*415)*(m?7:15)+Math.cos(j+row*.54)*(m?9:17)
    const size=(m?.45:.71)*(1+.21*d+.15*Math.sin(i*3.46))
    const order=(i*37+13)%100,on=order<lit[night]
    if(on)glow(s,u,v-15*size,size*69,'#ffbb2de3')
    s.spot(u,v,size,()=>{
      c.scale(.92,1.21+.16*Math.cos(21*i))
      prop('fruit'+(on?3+order%2:i%3))
    },.31*Math.sin(i*2.707))
  }
}
function plan(s:Stage){
  const {m,c,beat,spot,act,windowAt,right,left}=s
  meadow(s,true)
  const far=beat(.45,.77),lift=planLift(s.t,m)
  beds(s,left,302-lift,right-left,230,far,far)
  windowAt(m?87:216,(m?128:176)-lift,m?.427:.74,'draw',s.t*4)
  // Leave a strip of bare earth between the board and the front beds.
  const n=m?3:6,span=(right-left)/n
  for(let a=0;a<n;a++)for(let j=0;j<2;j++){
    const v=m?336+87*j:398+44*j
    const x=left+a*span
    line(c,'#431d31',5,x,v+15,x+span,v+15)
    line(c,'#efaa5e',2,x,v+13,x+span,v+13)
    for(let b=0;b<10;b++)dot(c,'#291932',x+(b+.5)*span/10,v+11,4,2)
  }
  beds(s,left,454,right-left,m?112+45*far:55+13*far,beat(.18,.42),far)
  spot(m?252:705,(m?151:171)-lift,m?.734:1.33,()=>{
    path(c,'#361a3a50','M-137 159L-192 180L-166 181L-114 165ZM113 160L38 182L65 182L136 166Z')
    board(c,4)
    for(const x of [-125,124])dot(c,'#341b2c99',x,165,17,3)
  })
  act(beat(.1,.3)>.8?'written':'write2',m?79:378,(m?301:371)-lift,m?.48:.81)
}
export function wait(s:Stage,i:number,capped=false,tickets?:Tickets){
  if(i<2)parade(s,i===1,capped,tickets)
  else if(i===2)patch(s)
  else if(i===3)plan(s)
  else watch(s)
}
