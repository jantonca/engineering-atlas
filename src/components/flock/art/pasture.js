import {createCanvas,write} from './canvas.js'
import {project as P,world,crossings,far,wires} from '../farm/map.ts'
import {randomStream,tau} from '../math.ts'

// Replay the same seed for the larger plate so every board and shadow lines up.
for(const detail of [false,true]) {
const k=detail?176:44
const canvas=createCanvas((detail?13:world.width)*k,(detail?10:world.height)*k),c=canvas.getContext('2d')
c.translate(detail?13*k:canvas.width/2,detail?7*k:canvas.height/2);c.scale(k,k)
c.lineJoin=c.lineCap='round'
const r=randomStream(408),range=(a,b)=>a+r()*(b-a),pick=a=>a[Math.floor(r()*a.length)]
function paint(pts,color,w){
  c.beginPath();for(const p of pts)c.lineTo(...p)
  if(w){c.strokeStyle=color;c.lineWidth=w;c.stroke()}
  else{c.fillStyle=color;c.fill()}
}
const path=(pts,color,w)=>paint(pts.map(p=>P(...p)),color,w)
const rect=(x,y,a,b,col,w)=>path([[x,y],[a,y],[a,b],[x,b],[x,y]],col,w)
function oval(x,y,a,b,col,rot=0){
  c.beginPath();c.ellipse(x,y,a,b,rot,0,tau);c.fillStyle=col;c.fill()
}
function wash(x,y,a,b,...colors){
  const g=c.createLinearGradient(x,y,a,b)
  colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col))
  return g
}
function pool(x,y,a,b,tint,alpha,rad=0){
  c.save();c.translate(x,y);c.rotate(rad);c.scale(a,b)
  const g=c.createRadialGradient(0,0,0,0,0,1)
  g.addColorStop(0,tint);g.addColorStop(1,tint+'00')
  c.globalAlpha=alpha;oval(0,0,1,1,g);c.restore()
}
// Rolls of distant pasture, dry stubble, flowering clover and cut turf.
rect(-80,-80,80,80,wash(-12,-27,0,29,'#256452','#90b740','#51853d','#195452'))
for(let i=0;i<35;i++)pool(range(-42,42),range(-25,23),range(5,29),range(1,10),i%2?'#fff67b':'#00344a',.37,range(-.65,.24))
rect(13,-9,60,10,wash(15,-7,25,4,'#416f38','#829942','#3a7939'))
rect(-13,-9,13,10,wash(0,-7,4,8,'#c0bd6d','#e8df97','#c6c777','#a79e4e'))
rect(-60,10,60,65,wash(3,5,6,20,'#52843b','#389b51','#006555','#164b42'))
for(let i=-8;i<=4;i++)rect(10+i*4,11.4,14+i*4,60,i%2?'#f3ff6326':'#003c421c')
rect(-38,11.4,10,40,'#fcf6cd',.092)
rect(4,12.4,10,26,'#fcf6cd',.09);rect(7.8,14.6,10,21.4,'#fcf6cd',.09)
path([[-14,11.4],[-14,40]],'#fcf6cd',.09)
path(Array.from({length:70},(_,i)=>[-14+4.9*Math.cos(i*.1),18+4.9*Math.sin(i*.1)]),'#fcf6cd',.09)
// Bare ground where the animals wait and under each fence.
for(const {x,y} of [...crossings,far,{x:-7.9,y:-2.6},{x:7,y:6}]){
  pool(...P(x,y),4,2.5,'#a47145',.91)
  for(let j=0;j<260;j++)oval(...P(x+range(-3,3)*r(),y+range(-2.1,2.1)),r()*.28,.066,pick(['#71473523','#ffeb9b55','#efe9893d']),-.16)
}
// The contour of the hill catches sunlight in uneven bands above the road.
for(let j=0;j<7;j++){
  c.beginPath();c.moveTo(-49,-21+j*1.2)
  c.bezierCurveTo(-32,-27+j, -22,-8+j*.38, 4,-17+j*.98)
  c.bezierCurveTo(19,-24+j*1.2,28,-10+j*.4,47,-17+j)
  c.lineTo(45,-38);c.lineTo(-49,-38)
  c.fillStyle=j%2?'#10444813':'#02403012';c.fill()
}
for(let i=0;i<45000;i++){
  const x=range(-39,39),y=range(-45,42),[u,v]=P(x,y)
  const dry=Math.abs(x)<13&&y<10&&y>-9,meadow=!dry&&y<10
  const a=range(.017,.12)
  if(i%6===0)oval(u,v,a*2,.022,pick(['#dede712a','#2340231e']),-.22)
  paint([[u,v],[u+range(-.046,.074),v-a*(meadow?1.6:.7)]],pick(['#32462448','#faffb16b','#ffed9a30']),.018)
  if(meadow && i%4===0){
    const clover=x>13&&y>-9
    for(let j=0;j<4;j++)oval(u+range(-.24,.24),v+r()*.11,.035,.029,clover?pick(['#f8b4d1','#fff9bb','#c97399']):pick(['#ffe65c','#d6dc79','#f6eeaf']))
  }
}
rect(-80,-14.64,80,-9.36,wash(0,-10,1,-5,'#384b59','#637780','#334859','#465963'))
for(let y of [-14.4,-9.62]){
  path([[-70,y],[70,y]],'#ede6c6',.058)
  path([[-70,y-.28],[70,y-.28]],'#24364f82',.19)
}
for(let x=-54;x<54;x+=3.5)rect(x,-12.06,x+1.7,-11.94,'#fdf3cfce')
for(let i=0;i<2500;i++){
  let x=range(-44,44),y=range(-14.6,-9.38)
  path([[x,y],[x+r()*.48,y]],i%2?'#09183730':'#a5c2bd33',.025)
}
pool(-14,-11,14,6,'#072952',.52,.2);pool(14,5,19,7,'#003548',.38,-.4)
pool(2,-8,9,5,'#ffe799',.28,-.2)

function fence(x,y,a,b){
  let n=Math.ceil(Math.hypot(a-x,b-y)/1.98)
  for(const z of [.38,.86]){
    const A=P(x,y),B=P(a,b)
    paint([A,B].map(([u,v])=>[u+z,v+z*.28]),'#2033388c',.066)
    path([[x,y,z],[a,b,z]],'#583d32',.106)
    path([[x,y,z+.06],[a,b,z+.06]],'#e2bf7b',.035)
  }
  for(let i=0;i<=n;i++){
    const u=x+(a-x)*i/n,v=y+(b-y)*i/n,[X,Y]=P(u,v)
    paint([[X,Y],[X+1.28,Y+.34]],'#152d3599',.12)
    paint([[X,Y],[X,Y-.96]],'#4b322f',.139)
    paint([[X-.038,Y-.06],[X-.038,Y-.939]],'#b57449',.05)
    oval(X,Y-.97,.082,.048,'#ffe39c')
  }
}
for(let y of [-15,-9,10]){
  const gap=y===10?2.6:3.9
  fence(-52,y,-gap,y)
  if(y===10){fence(gap,y,5.92,y);fence(7.36,y,52,y)}
  else fence(gap,y,52,y)
}
for(let x of [-13,13]){
  let gap=x<0?2.6:2.5
  fence(x,-9,x,2-gap);fence(x,2+gap,x,10)
}
for(const cable of wires){
  path(cable.map(([x,y])=>[x,y,.67]),'#27212c',.061)
  path(cable.map(([x,y])=>[x,y,.71]),'#c4b9a5',.018)
}
function foliage(x,y,s,tall=false){
  const [X,Y]=P(x,y),z=tall?s*1.83:s*.64
  const shadow='#0d294574'
  c.beginPath()
  for(let i=0;i<40;i++){
    const t=i*2.4,d=s*(.71+.2*Math.cos(i*7)),u=X+z*1.18+1.26*d*Math.sin(t),v=Y+z*.39+.67*d*Math.cos(t)
    c.moveTo(u,v);c.ellipse(u,v,.5*s,.263*s,t*.03,0,tau)
  }
  c.fillStyle=shadow;c.fill()
  if(tall)for(let i=0;i<70;i++){
    const t=i*2.4,d=s*(.95+.48*r())
    oval(X+z*1.18+1.25*d*Math.sin(t),Y+z*.39+.67*d*Math.cos(t),.021*s+r()*.083*s,.014*s+r()*.037*s,shadow,.34)
  }
  if(tall){
    for(let j of [-1,1]){
      paint([[X,Y-z*.26],[X+j*.36,Y-z*.43],[X+j*s*.64,Y-z*.93]],'#392f2f',.14)
      paint([[X+z*.31,Y+z*.1],[X+z*.91,Y+z*.31+j*s*.45]],'#1523408c',.135)
    }
    paint([[X,Y],[X+z*1.6,Y+z*.45]],'#11293266',.24)
    paint([[X,Y],[X-.05,Y-z*.61],[X+.4,Y-z]],'#423330',.29)
    paint([[X-.11,Y],[X-.2,Y-z*.65],[X-.65,Y-z*.75]],'#97704b',.094)
  }
  oval(X,Y-z,s*.81,s*.77,'#163d37')
  const sets=['#153845','#19483d','#21563a','#35692f','#628731','#84a23d','#b4c84a','#dbe872']
  for(let i=0;i<46;i++){
    const a=i*2.4,d=Math.sqrt(r())*1.03,dx=d*Math.cos(a)*(1+.165*Math.sin(a*4+X)),dy=d*Math.sin(a)*(1+.19*Math.sin(a*5+X))
    const u=X+dx*s,v=Y-z+dy*s*.78,b=s*range(.14,.34)
    const index=Math.floor(Math.max(0,Math.min(4.99,2.1-1.85*dy-1.68*dx+r()-.3)))
    oval(u,v,b,b*.94,sets[index])
    for(let j=0;j<21;j++){
      let t=r()*tau,h=Math.sqrt(r()),l=h*Math.cos(t),m=h*Math.sin(t)
      oval(u+b*l,v+b*m,b*range(.12,.39),b*range(.1,.32),sets[index+(m+l<-.6?3:m+l<.14?2:1)],t)
    }
  }
}
for(let i=-42;i<=42;i+=.82)if(Math.abs(i)>8)foliage(i,-16,.68+r()*.58)
for(let i=-38;i<=38;i+=.71)if(Math.abs(i)>3&&Math.abs(i-6.65)>1.34)foliage(i,10.25,.54+r()*.56)
for(let x of [-13.4,13.6])for(let y=-8;y<10;y+=1.26)if(Math.abs(y-2)>3.16)foliage(x,y,.6+r()*.41)
for(let [x,y,s] of [[-19,-18,2.8],[-13,-16,2],[-10,-16,2.7],[13,-17,3.5],[17,-16,2.5],[24,-8,3.4],[-17,-5,3.1],[-14,-4.6,2.55],[13,-4,2.9],[19,11,2.7],[20,12,3.45],[-30,12,2.05],[-32,12,2.3],[26,-18,4.1],[-9,12,1.54],[-6,12,1.75]])foliage(x,y,s,true)
// The gable faces the flock. The open door and its two leaves are separate.
function barn(){
  c.save();c.translate(...P(-.9,1.4))
  path([[-10,-4],[-4,-4],[.7,-2.3],[-.4,-6.4],[-3,-8]],'#15263961')
  path([[-10,-4],[-4,-4],[-4,-4,3],[-7,-4,5.2],[-10,-4,3]],'#853e34')
  for(let i=0;i<26;i++){
    let x=-10+i*6/26
    path([[x,-4],[x,-4,2.93+(3-Math.abs(x+7))*.69]],pick(['#bd5535','#a0412d','#ae482f','#c9643a']),.18)
  }
  const cream='#ffeab8'
  for(let x of [-9.91,-4.09])path([[x,-4],[x,-4,3]],cream,.15)
  path([[-10,-4,2.92],[-4,-4,2.92]],cream,.14)
  for(let s of [-1,1]){
    const edge=-7+3.35*s
    path([[edge,-8.9,3],[-7,-8.9,5.4],[-7,-3.68,5.4],[edge,-3.68,3]],s<0?'#627b80':'#233748')
    for(let j=0;j<22;j++){
      const y=-8.85+j*.24
      path([[edge,y,3],[-7,y,5.4]],s<0?'#9ead9e':'#526578',.04)
    }
    path([[edge,-3.68,3],[-7,-3.68,5.4]],cream,.179)
  }
  path([[-7,-3.66,5.4],[-7,-8.92,5.4]],'#ebd9ac',.136)
  path([[-7.6,-4,3.2],[-6.4,-4,3.2],[-6.4,-4,4.03],[-7.6,-4,4.03]],'#222c32')
  for(let x of [-7.6,-7,-6.4])path([[x,-4,3.2],[x,-4,4.03]],cream,.068)
  for(let h of [3.2,3.63,4.03])path([[-7.6,-4,h],[-6.4,-4,h]],cream,.069)
  path([[-9,-4],[-9,-4,2.63],[-5,-4,2.63],[-5,-4]],'#21232b')
  path([[-9,-4],[-9,-4,2.63],[-5,-4,2.63],[-5,-4]],cream,.117)
  path([[-5,-4,1.66],[-4.27,-4,1.66],[-4.27,-4,.72],[-5,-4,.72]],'#283044')
  path([[-4.98,-4,1.63],[-4.34,-4,1.63],[-4.34,-4,.84],[-4.98,-4,.84]],'#94a7ad')
  path([[-4.87,-4,1.48],[-4.46,-4,1.48]],'#eff3dc',.083)
  path([[-4.9,-4,1.34],[-4.51,-4,1.34]],'#344151',.08)
  c.restore()
}
barn()
rect(6,5.6,10,7.32,'#17353677')
for(let x of [6,8.8])path([[x,5.5],[x,6.7],[x,6.7,.72],[x,5.5,.72]],'#526672')
path([[6,6.7],[8.8,6.7],[8.8,6.7,.72],[6,6.7,.72]],'#354654')
path([[6,5.5,.72],[8.8,5.5,.72],[8.8,6.7,.72],[6,6.7,.72],[6,5.5,.72]],'#4d8b99')
path([[6,5.5,.72],[8.8,5.5,.72],[8.8,6.7,.72],[6,6.7,.72],[6,5.5,.72]],'#ffedbf',.078)
path([[6.2,6.45,.72],[7.7,6.45,.72]],'#c9e8ec',.08)
// Weathered spouting, conduit and the edge of the slate roof.
path([[-4.55,-2.35,3],[-4.55,-7.5,3]],'#19283a',.11)
path([[-4.55,-2.35,3.07],[-4.55,-7.5,3.07]],'#a0abb2',.048)
path([[-5.25,-2.6,1.3],[-4.9,-2.6,1.3],[-4.9,-2.6,.67],[-4,-9,.67]],'#302b37',.07)
path([[-4.94,-2.6,.72],[-4.04,-9,.72]],'#c4b9a5',.025)
for(let i=0;i<340;i++){
  let x=range(-27,27),y=pick([-15,-9,10])+range(-.35,.3)
  if(y<-8&&x>-13&&x<-4||Math.abs(x)<4||Math.abs(x-6.5)<1.1)continue
  for(let j=0;j<8;j++)path([[x,y],[x+range(-.15,.14),y,range(.075,.33)]],pick(['#51562e','#7a872e','#c6bd51','#fcf2a7']),.026)
}
for(let i=0;i<105000;i++)oval(range(-42,42),range(-28,28),r()*.031,.015,i%2?'#ffffff2b':'#1508291f')
write(canvas,detail?'barn':'land',detail?87:79)
}
