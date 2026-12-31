import {box,dot,flag,line,ledger} from './timber.ts'
import {outcome,draw,shortcut,returnVisit,type Group} from './season.ts'
import type {Tickets} from './game.ts'
import type {Stage} from './stage.ts'

function arrivals(s:Stage,mix:boolean,tickets?:Tickets){
  const handout=!!tickets
  const {m,c,beat,person,windowAt,w,t}=s
  const k=m?.93:1.34,scale=m?.61:.84
  windowAt(w*.5,m?148:190,scale,mix?'draw':'basket',beat(.01,.56)*19)
  const log=tickets?.maps??outcome('assignment',Number(mix),t).maps
  // Each party takes a different route away from the two baskets or drum.
  function party(group:Group,role:string,u:number,v:number,i:number){
    const side=log[group]==='old'?-1:1
    const order=i*(mix?.135:.21)
    const pick=handout?beat(.025+order,.293+order):mix?beat(.01+i*.083,.126+i*.083):beat(.005+i*.054,.22+i*.04)
    const start=mix?w*.5-51*scale:w*.5+side*109*scale
    const run=['Runners','Teenagers','Joggers'].includes(group)
    const go=mix||handout?0:beat(run?.62:.75,run?.99:1.35)
    const x=w*.5+side*u+(run?(m?222:423):51)*go
    const y=v-22*go
    const travel=handout?pick:beat(.03+i*.035,.30+i*.029)
    const xx=x+(handout?-side*(m?29:103):(mix?-1:-side)*(m?13:40))*(1-travel)
    const walk=travel<1||go>0?(m?18:51)*travel+240*go:undefined
    const jump=run?Math.abs(Math.sin(t*20+i))*(m?12:22)*(1-go):0
    if(pick<1&&pick>0){
      const arc=Math.sin(pick*Math.PI)
      flag(c,log[group],start+(xx-21*k-start)*pick,(m?107:128)*(1-pick)+(y-129*k-jump)*pick-(handout?78:22)*arc,k*(.67+.33*pick+(handout?.68*arc:0)),-.29*arc)
    }
    const map=pick===1?log[group]:undefined
    if(group==='Family'||group==='Cousins'){
      person(group==='Family'?'mum':'aunt',xx-(m?84:99)*k,y-33*k,k*.95,{walk})
      if(!mix)person('dog',xx+45*k,y+12,k*.68,{walk,look:.81})
    }else if(group==='Grandparents')person('friend',xx+44*k,y+7*k,k*.96,{walk})
    else if(group==='Runners')person('mate',xx+53*k,y-9*k-jump*.45,k*.96,{walk:170*t,lean:.27})
    else if(group==='Teenagers')person('kid',xx-39*k,y+19*k,k*.8,{walk,lean:-.18})
    person(role,xx,y-jump,k,{walk:run?167*t:walk,map,look:.64,lean:run?.12+.15*Math.sin(19*t):0})
  }
  if(!mix){
    party('Grandparents','elder',m?121:361,m?282:270,1)
    party('Runners','runner',m?65:253,m?262:278,0)
    party('Teenagers','teen',m?123:405,m?434:437,3)
    party('Family','dad',m?65:168,m?443:445,2)
  }else{
    party('Runners','runner',m?121:403,m?251:276,1)
    party('Neighbours','uncle',m?130:365,m?241:271,0)
    party('Grandparents','elder',m?126:360,m?352:441,2)
    party('Joggers','jog',m?63:285,m?317:421,3)
    party('Family','dad',m?132:158,m?463:391,4)
    party('Cousins','teacher',m?46:110,m?465:377,5)
  }
}
function together(s:Stage,tickets?:Tickets){
  const {m,c,w,t,beat,person,windowAt,pose,spot}=s
  windowAt(w*.5,145,m?.62:.8,'draw')
  const pull=beat(.015,.245)-beat(.49,.68),go=beat(.66,.94)
  const k=m?1.3:2.04,x=w*.46+go*w*.12,y=m?353:349
  const mother=x-(55+22*pull)*k,father=x+(42+30*pull)*k
  const dog=x+(80-94*pull)*k,chair=x-4*k,turn=beat(.02,.19)-beat(.47,.65)
  const walk=go?go*144:undefined
  if(turn>0){
    const yaw=Math.round(3-6*turn)
    dot(c,'#36233577',mother,y,24*k,4*k)
    flag(c,tickets?.mother??'old',mother-19*k,y-(45+87*turn)*k,k*turn,.015)
    line(c,'#472131',3*k,mother+8*k,y-42*k,chair-21*k,y-40*k)
    pose('pull'+yaw,mother,y,k)
    dot(c,'#3623356e',chair,y+2*k,23*k,4*k)
    pose('pram'+Math.round(3-3*turn),chair,y-5*k,.72*k)
  }else person('mum',mother,y,k,{walk,look:.68})
  const lean=.21*pull
  person('dad',father,y+5*k,k,{walk,map:tickets?.maps.Family??draw.Family,look:1,lean})
  const sit=t>.155&&t<.59
  const dogY=y+54*k
  c.strokeStyle='#422130';c.lineWidth=2.2*k;c.beginPath()
  c.moveTo(father-(21-43*lean)*k,y-38*k)
  c.quadraticCurveTo((father+dog)*.5-9*k,y+(60-67*pull)*k,dog+(sit?0:8*k),dogY-21*k)
  c.stroke()
  if(sit)spot(dog,dogY,k*.54,()=>{dot(c,'#38223a85',-7,0,43,6);pose('sit')})
  else person('dog',dog,dogY,k*.52,{walk:go?go*165:pull*150,look:.6})
}
function drinks(s:Stage){
  const {m,c,beat,spot,person,windowAt}=s
  const k=m?1.21:1.86
  // On the phone follow the family to the drinks and pan back to the book.
  const out=beat(.02,.227),returning=beat(.306,.638)
  const pan=m?134*(out-returning):0
  windowAt(m?189+pan:687,m?173:245,m?.79:1.17,'book')
  const gone=beat(.02,.25)-beat(.28,.63)
  const perch=beat(.14,.28)-beat(.51,.66)
  if(perch)s.put('crow'+Number(Math.sin(s.t*28)>.3),(m?167+pan:635)-130*(1-perch),(m?168:238)-118*(1-perch),m?1.18:1.75)
  const x=m?285-95*out-93*returning:299-gone*420
  const y=m?365+35*out+22*returning:364
  const yaw=1-2*(beat(0,.085)-beat(.2,.38))
  const walk=m?(out>0&&out<1||returning>0&&returning<1?95*out+93*returning:undefined)
    :gone>0?gone*310:undefined
  person('mum',x-60*k,y-32*k,k,{walk,yaw})
  person('dad',x,y,k,{walk,map:returnVisit.flag,yaw,look:.76,raised:s.t>.26?0:undefined})
  person('dog',x+30*k,y+44*k,k*.56,{walk,yaw})
  const take=beat(.255,.38)
  if(pan>0){
    const edge=pan-12
    for(const post of [edge-19,edge-103]){
      dot(c,'#461e3780',post-32,544,49,6)
      box(c,'#572a2c',post-8,434,16,109)
      box(c,'#af5730',post-2,434,8,106)
    }
    box(c,'#622736',edge-136,430,144,24)
    box(c,'#b55723',edge-136,426,144,19)
    box(c,'#f6af55',edge-136,426,144,7)
    for(let i=0;i<3;i++){
      const u=edge-87+i*18
      box(c,'#973327',u,405,16,21)
      dot(c,'#ffdc9e',u+8,405,8,3)
      line(c,'#ffda8a',2,u+1,411,u+15,411)
    }
  }
  const cup=m?take:1
  if(m||s.t>.26)spot((pan-28)*(1-cup)+(x+24*k)*cup,422*(1-cup)+(y-40*k)*cup-25*Math.sin(cup*Math.PI),k,()=>{
    dot(c,'#923527',10,-5,7);dot(c,'#ffbe69',10,-5,4)
    box(c,'#b33318',-8,-14,18,17);dot(c,'#ffe5ad',1,-14,10,3);dot(c,'#683229',1,-14,8,2)
    for(let i=0;i<2;i++)line(c,'#fff6c7b8',2,i*7,-19,i*7-4,-26,i*7,-32)
  })
  const zoom=beat(.35,.66)
  const base=(m?.79:1.17)*.83
  spot((m?260+pan:792)+zoom*(m?4:-30),(m?172:244)+zoom*(m?103:59),
    base+(1.46*(m?.83:1.59)-base)*zoom,()=>{
      c.scale(1,.68+.32*zoom)
      ledger(c,zoom===1?0:-1)
    })
}
function shortcutPath(s:Stage,tickets?:Tickets){
  const breach=!!tickets
  const {w,m,beat,person,put,corn,straw}=s
  const k=m?1.624:1.64,bend=m?48:115
  const entry=w*.49,edge=m?310:breach?291:248
  const pass=beat(.025,.30),sneak=breach?beat(.737,.972):beat(.5,.88)
  const d=breach?beat(.365,.626):beat(.02,.32)
  const gap=breach?beat(.142,.357):beat(0,.18)
  const breakThrough=(group:Tickets)=>{
    const step=beat(.065,.612)
    const start=entry+(m?20:0)
    const u=start+step**3*(s.right-start+216),v=edge-85+step*(m?218:239)
    const size=k*.88,walk=step*343
    const map=group.maps[group.breaker]
    if(group.breaker==='Runners'){
      person('mate',u-48*size,v-24,size*.97,{walk:walk+22,lean:.17})
      person('runner',u,v,size,{walk,map,lean:.12})
      return
    }
    person('mum',u-79*size,v-31,size*.9,{walk,map:group.mother})
    person('dad',u,v,size,{walk,map,leaves:step>.22})
    person('dog',u+39*size,v+47,size*.6,{walk,leaves:step>.24})
  }
  for(let i=0;i<27*(breach?beat(.17,.45):1);i++)straw(entry+Math.sin(i*1.18)*53+15,85+367*(i/27),.38,i)
  for(let i=0;i<41*gap;i++)straw(entry+Math.sin(i*1.18)*72,edge-7+37*Math.sin(i*17.5),.86,i)
  const x=entry+(m?20:0)+(breach?(m?293:325):(m?83:214))*(d-1)+sneak*bend
  const y=(m?278:edge)+sneak*(m?195:177)
  const yaw=1-2*(breach?beat(.589,.661)-beat(.689,.749):beat(.28,.375)-beat(.41,.52))
  const walk=d<1||sneak>0?d*155+sneak*232:undefined
  const couple=()=>{
    person('friend',x-46*k,y-12*k,k,{walk,yaw})
    person('elder',x,y,k,{walk,map:tickets?.maps.Grandparents??shortcut.flag,yaw,lean:.18*sneak})
  }
  if(y<edge+8)couple()
  if(tickets&&gap<.77)breakThrough(tickets)
  const pitch=m?6.5:6
  for(let i=Math.floor(s.left/pitch);i<=s.right/pitch;i++){
    const a=i*pitch
    if(Math.abs(a-entry)<gap*(m?110:135))continue
    const sway=breach?Math.sign(a-entry)*.51*Math.sin(Math.PI*gap)*Math.max(0,1-Math.abs(a-entry)/180):0
    corn(a,edge+14*Math.cos(i*7),k*(breach?.8:.91),i,sway)
  }
  if(y>=edge+8)couple()
  if(tickets&&gap>=.77&&s.t<.612)breakThrough(tickets)
  if(!breach&&pass<1)person('dad',entry+pass*w*.79,edge-3+187*pass,k,{walk:pass*340,map:draw.Family,leaves:true})
  put('crow'+Number(s.t>.55),m?59:269,m?436:398,1.4)
}
export function assignment(s:Stage,i:number,tickets?:Tickets){
  s.field('morning',s.m?186:203,true)
  const {shot}=outcome('assignment',i,s.t)
  if(shot==='together')together(s,tickets)
  else if(shot==='return')drinks(s)
  else if(shot==='shortcut')shortcutPath(s,tickets)
  else arrivals(s,shot==='lottery',tickets)
  s.foreground()
}
