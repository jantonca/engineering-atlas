// node src/components/flock/art/valley.js before prints.js
import {createCanvas,write} from './canvas.js'
import {valley,farms,tilt} from '../farm/valley.ts'
import {randomStream,tau} from '../math.ts'
import {project as P} from '../farm/map.ts'

const r=randomStream(7173),k=9
const canvas=createCanvas(valley.w*k,valley.h*k),c=canvas.getContext('2d')
c.translate(canvas.width/2,canvas.height/2);c.scale(k,k);c.lineCap=c.lineJoin='round'
function path(pts,col,w=0){
  c.beginPath()
  for(const p of pts)c.lineTo(...p)
  if(w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}
  else{c.fillStyle=col;c.fill()}
}
function spot(x,y,w,h,col,a=0){
  c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fillStyle=col;c.fill()
}
function pool(x,y,w,h,col,a=0){
  c.save();c.translate(x,y);c.rotate(a);c.scale(w,h)
  const g=c.createRadialGradient(0,0,0,0,0,1)
  g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00')
  spot(0,0,1,1,g);c.restore()
}
function tree(x,y,s){
  spot(x+s*1.38,y+s*.38,1.95*s,.62*s,'#0d273b79',.24)
  path([[x,y],[x,y-s]],'#402a24',s*.13)
  for(let j=0;j<48;j++){
    const a=j*2.4,d=Math.sqrt(r()),u=d*Math.cos(a),v=d*Math.sin(a)
    spot(x+s*u*.91,y+s*(v*.74-1.42),s*(.13+r()*.29),s*.23,
      ['#143432','#2b5234','#6b822b','#a7a934','#e7c652'][Math.min(4,Math.max(0,Math.floor(1.85-u*1.52-v*1.29+r()*.73)))])
  }
}
c.fillStyle='#7c9237';c.fillRect(-160,-73,320,146)
for(let j=0;j<126;j++)pool(r()*320-160,r()*146-73,12+r()*74,4+r()*38,
  ['#0e4559d6','#ffcf4bd2','#103738bc','#50762691'][j%4],r()*.77-.45)
function contour(h,d){
  return Array.from({length:163},(_,i)=>[i*2-162,h+d*Math.sin(i*.182+h)+1.4*Math.cos(i*.267-h)])
}
for(let j=0;j<70;j++){
  const x=r()*320-160,y=r()*146-73,w=10+r()*38
  path([[x,y],[x+w,y-4],[x+w-4,y+9],[x+6,y+13]],j%2?'#ffe46024':'#19383625')
}
for(let i=0;i<20;i++)path(contour(r()*144-72,3),'#ffe38718',.21+2*r())
for(let j=0;j<44000;j++)spot(r()*320-160,r()*146-73,r()*.42,.053,j%3?'#e3d46841':'#2e3c3145',-.22)
for(const h of [-43,-19,5,28,53]){
  const road=contour(h,2.91)
  path(road,'#1636318e',2.4);path(road,'#b79265',1.61);path(road,'#eace97',.82)
  for(const [x,y] of road)if(r()<.18)tree(x,y+1.51,.41+r()*1.15)
}
for(let j=0;j<32;j++){
  const x=r()*320-160,y=r()*140-70
  for(let i=0;i<24;i++)tree(x+Math.sin(i*.19)*3+i*.5,y+i*.92,.3+r()**3*1.8)
}
for(const [id,[u,v,s]] of farms.entries()){
  const h=[-43,-19,5,28].filter(n=>n<v).at(-1)
  const lane=contour(h,2.91)[Math.round((u-10)/2+81)]
  path([lane,[u-12,v-7],[u-7,v-3]],'#d7be83',.68)
  for(let i=0;i<14;i++)tree(u+13+r()*5,v-7+r()*11,.48+1.8*r())
  c.save();c.translate(u,v);c.rotate(tilt(id));c.scale(s,s)
  const world=(ps,col,w)=>path(ps.map(p=>P(...p)),col,w)
  const rect=(x,y,X,Y,col,w)=>world([[x,y],[X,y],[X,Y],[x,Y],[x,y]],col,w)
  pool(-9,1,28,13,'#232a2cb5')
  // Break the contours at different points along the slope.
  const lip=-22-r()*6
  world([[-13,-6],[lip+2,-9],[lip-3,2],[lip,11],[-10,9]],['#87ae3c','#b0bd43','#98b531'][Math.floor(r()*3)])
  world([[-13,-6],[8,-6],[9,6],[4,10],[-13,10]],'#d4b455')
  rect(-12,10,11,22,'#16745a')
  for(let i=0;i<10;i+=2)rect(-12+i*2.3,10,-9.7+i*2.3,22,'#80a65b73')
  rect(-11.2,11,10.3,21,'#fff6cd',.14)
  rect(-.57,11,-.57,21,'#fff6cd',.126)
  for(const x of [-11.2,10.3])rect(x,13.5,x*.73,18.5,'#fff6cd',.13)
  world(Array.from({length:26},(_,i)=>[-.57+1.86*Math.cos(tau*i/25),16+1.86*Math.sin(tau*i/25)]),'#fff7d2',.145)
  pool(-12,-1,20,8,'#ffe14766',-.14)
  for(let j=0;j<265;j++)spot(...P(-21+r()*27,-6+15*r()),.22,.075,j%2?'#fff7ad74':'#673c282f')
  function hedge(x,y,X,Y){
    const n=Math.ceil(Math.hypot(X-x,Y-y)*1.7)
    for(let i=0;i<=n;i++)tree(...P(x+(X-x)*i/n,y+(Y-y)*i/n),.21+r()*.54)
  }
  hedge(-13,-6,8,-6);hedge(8,-6,9,8);hedge(-13,-6,-13,-1)
  hedge(-13,5,-13,10);hedge(-13,10,-3,10);hedge(3,10,9,10)
  hedge(lip,11,-13,10);hedge(lip+2,-9,lip-3,2)
  for(let i=0;i<3;i++)tree(...P(10+r()*2,-6+r()*8),.9+r()*1.48)
  for(let i=0;i<4;i++)tree(...P(lip+r()*6,12+r()*7),1+r()*1.62)
  // Gable and two slate roof planes, aligned with the real barn.
  world([[-11,-2],[-4,-2],[2,1],[4,-5],[-8,-7]],'#16272c9e')
  world([[-11,-2],[-5,-2],[-5,-2,3],[-8,-2,5],[-11,-2,3]],'#b74c29')
  for(const side of [-1,1]){
    const edge=-8+3.48*side
    world([[edge,-1.5,3],[edge,-8,3],[-8,-8,5.4],[-8,-1.5,5.4]],side===1?'#243242':'#557781')
    world([[edge,-1.5,3],[-8,-1.5,5.4]],'#ffe9ac',.25)
  }
  world([[-9.6,-2],[-9.6,-2,2.12],[-6.4,-2,2.12],[-6.4,-2]],'#412928')
  world([[-9.6,-2],[-9.6,-2,2.12],[-6.4,-2,2.12],[-6.4,-2]],'#fff2c1',.16)
  c.restore()
}
for(let j=0;j<18;j++)pool(r()*280-140,r()*108-54,12+r()*42,3+r()*6,'#fff2d259',-.19)
for(let i=0;i<5;i++)pool(-119+i*55,-37+22*(i%4),67,20,'#ffe09344',-.21)
write(canvas,'valley',68)
