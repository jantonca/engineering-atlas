import type {Stage} from './stage.ts'
import {horn} from './success.ts'
import {board,box,dot,line,path} from './timber.ts'
import {glow,meadow,measure} from './rope.ts'
import {planLift,evening,lit,readingAt} from './waiting.ts'

function toast(s:Stage,later:boolean,capped:boolean){
  const {m,c,prop,beat,t,spot}=s
  const cork=capped?0:later?1-beat(.08,.47):beat(.49,.74)
  const x=m?211:730,y=m?200:193,k=m?.352:.425
  dot(c,'#42233870',x-23,y,65,6)
  prop('toast'+Number(cork>.3),x,y,k)
  spot(x,y,k,()=>{
    const u=cork>.3?169:168
    spot(u+cork*85,-355-64*Math.sin(cork*Math.PI)-cork*30,1,()=>{
      box(c,'#712d22',-11,-17,22,24);box(c,'#edb54e',-11,-18,14,19)
      dot(c,'#ffdf82',0,-19,13,4)
    },.35+3*cork)
    for(let i=0;i<12*cork;i++){
      const a=i*5.6+t*2
      dot(c,'#fffaca',u+34*Math.sin(a),-353-43*Math.cos(a)*cork,2+i%5)
    }
  })
}
function parade(s:Stage,later:boolean,capped:boolean){
  const {m,beat,t,c,prop,left,right,top,bottom}=s
  meadow(s,false)
  const days=later?readingAt(t).position:0
  const level=later?.33+.15*Math.sin(days*6.28):0
  if(later){
    c.save();c.globalAlpha=level
    box(c,'#3c1c53',left,top,right-left,bottom-top)
    c.restore()
    glow(s,right,132,245,'#ff7a2d98')
  }
  const n=later?Math.floor(1+days*1.6):1
  for(let j=0;j<n;j++)prop('bed',(m?345:934)+(j%3-1)*(m?24:66),99-17*Math.floor(j/3),m?.19:.32)
  const go=later?t*.68:beat(.1,.96)*.12
  for(let j=0;j<(m?2:4);j++){
    const x=(m?314:861)+((go+j*.15)%1)*(m?54:187)
    s.person(['runner','mate','teen','student'][j],x,153+j%2*18,m?.46:.63,{walk:go*270+25*j,map:j%2?'old':'new'})
  }
  toast(s,later,capped)
  measure(s,'wait',Number(later))
}
// Jittered rows, with staggered spacing and a path behind them for the keeper.
// Light order is a permutation of the field, so a second look never adds a
// second face to the same pumpkin.
function patch(s:Stage){
  const {m,t,c,prop,beat,top,left,right,bottom,w}=s
  s.field('dusk',132)
  const g=c.createLinearGradient(0,top,0,bottom)
  g.addColorStop(0,'#171443e0');g.addColorStop(.35,'#56283dc9');g.addColorStop(1,'#170f33e8')
  c.fillStyle=g;c.fillRect(left,top,right-left,bottom-top)
  const progress=beat(0,.88),night=evening(t)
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
    const u=w*.5+spread*(j-(cols-1)/2+.125*Math.sin(i*32)+.29*Math.sin(17*row))
    const v=(m?191:206)+d*(m?303:287)+Math.sin(i*415)*(m?7:15)+Math.cos(j+row*.54)*(m?9:17)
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
  const {m,c,beat,spot,prop,act,windowAt,right,left}=s
  meadow(s,true)
  const far=beat(.45,.77),lift=planLift(s.t,m)
  // Pull back past the two racks. The board stays in front as the
  // space needed for the smaller effect reaches the far edge.
  if(far){
    for(let j=0;j<14;j++){
      const d=(j/13)**1.7
      const y=389-far*(1-d)*323
      const k=(m?.53:.88)*(.21+d*.82)
      for(const side of [-1,1]){
        const center=s.w*.49+side*(m?12:34)*d
        const count=Math.ceil((right-left)/(2*311*k))+1
        for(let n=0;n<count;n++)prop('bed',center+(side<0?-n-1:n)*k*321,y,k)
      }
    }
    const haze=c.createLinearGradient(0,51,0,389)
    haze.addColorStop(0,'#fcecbe00');haze.addColorStop(.1,'#fcecbec9');haze.addColorStop(.68,'#ffd3a424');haze.addColorStop(1,'#ffdea000')
    c.fillStyle=haze;c.fillRect(left,51,right-left,337)
  }
  if(far){
    const base=c.createLinearGradient(0,211-lift,0,369-lift)
    base.addColorStop(0,'#d4afa400');base.addColorStop(.67,'#d9b8a7');base.addColorStop(1,'#a5889400')
    c.fillStyle=base;c.fillRect(left,211-lift,right-left,158)
  }
  windowAt(m?87:216,(m?128:176)-lift,m?.427:.74,'draw',s.t*4)
  const x=m?252:705,y=(m?151:171)-lift
  spot(x,y,m?.734:1.33,()=>board(c))
  act(beat(.1,.3)>.8?'written':'write2',m?101:415,(m?301:371)-lift,m?.48:.81)
  for(let j=0;j<2;j++){
    const dy=m?352:369
    const v=dy+68*j
    const n=m?3:6
    for(let a=0;a<n;a++){
      const u=left+(right-left)*a/n
      line(c,'#431d31',5,u,v+15,u+(right-left)/n,v+15)
      line(c,'#efaa5e',2,u,v+13,u+(right-left)/n,v+13)
      for(let b=0;b<10;b++)dot(c,'#291932',u+b*(right-left)/n/10,v+11,4,2)
    }
  }
  const fill=beat(.18,.42)
  if(fill>0){
    const depth=2+Math.floor(far*(m?8:3))
    for(let j=depth;j>=0;j--){
      const d=j/11,k=(m?.72:.94)*(1-.77*d)
      const v=420-(m?183:136)*d
      // Each bank recedes into the same distant point, with a walking
      // aisle down the middle. Keep flags below the writing on the board.
      for(const side of [-1,1]){
        const center=s.w*.49+side*(m?20:34)*(1-d)
        const n=1+Math.ceil((right-left)/(2*310*k))
        for(let b=0;b<n;b++){
          if((b+.1)/n>fill)break
          const u=center+(side<0?-1-b:b)*321*k
          prop('bed',u,v,k)
        }
      }
    }
  }
}
function watch(s:Stage){
  const {m,act,spot,beat,c,left,top,right,bottom}=s
  s.field('dusk',m?280:271)
  const dusk=beat(.04,.66)
  c.save();c.globalAlpha=dusk*.48
  box(c,'#351451',left,top,right-left,bottom-top);c.restore()
  horn(s,m?106:299,m?258:313,m?1.18:1.52,0)
  spot(m?283:818,m?327:273,m?.517:1.03,()=>{
    board(c)
    const wave=9*Math.sin(s.t*19)
    path(c,'#372238','M-191 -94H187L198 131L84 109L-84 130L-194 119Z')
    path(c,'#842c40',`M-187 -112L173 -109L193 114L142 112L36 91L-73 119L-190 ${103+wave}Z`)
    path(c,'#bb4643','M-180 -105L170 -109L165 -79L-182 -76ZM-159 -78L-115 -81L-140 105L-175 104ZM78 -88L140 -82L156 106L94 92Z')
    line(c,'#fbab50',4,-185,94,-71,106,33,79,183,102)
    line(c,'#ff9366',3,-178,-100,168,-105)
  })
  const u=m?119:507
  act(dusk>.3?'shade':'search',u,473,m?.522:1.03)
  glow(s,right,153,m?170:388,'#ffce4989')
  s.foreground()
}
export function wait(s:Stage,i:number,capped=false){
  if(i<2)parade(s,i===1,capped)
  else if(i===2)patch(s)
  else if(i===3)plan(s)
  else watch(s)
}
