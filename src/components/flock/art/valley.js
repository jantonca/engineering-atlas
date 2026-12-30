// node src/components/flock/art/valley.js before prints.js
import {createCanvas,write} from './canvas.js'
import {valley,farms,tilt} from '../farm/valley.ts'
import {randomStream,tau} from '../math.ts'
import {project as P} from '../farm/map.ts'

const r=randomStream(7173),k=8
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
c.fillStyle='#7c9237';c.fillRect(-160,-93,320,186)
for(let j=0;j<126;j++)pool(r()*320-160,r()*186-93,12+r()*74,4+r()*38,
  ['#0e4559d6','#ffcf4bd2','#103738bc','#50762691'][j%4],r()*.77-.45)
function contour(h,d){
  return Array.from({length:163},(_,i)=>[i*2-162,h+d*Math.sin(i*.182+h)+1.4*Math.cos(i*.267-h)])
}
for(let j=0;j<70;j++){
  const x=r()*320-160,y=r()*186-93,w=10+r()*38
  path([[x,y],[x+w,y-4],[x+w-4,y+9],[x+6,y+13]],j%2?'#ffe46024':'#19383625')
}
for(let i=0;i<20;i++)path(contour(r()*144-72,3),'#ffe38718',.21+2*r())
for(let j=0;j<44000;j++)spot(r()*320-160,r()*186-93,r()*.42,.053,j%3?'#e3d46841':'#2e3c3145',-.22)
// The brook cuts across the valley floor. The high pasture catches
// the last sun, while the hollow beyond the bridge is already in shade.
pool(2,-38,53,25,'#193842f8',.24)
for(let j=0;j<7;j++)pool(2,-44-j,38-j*1.4,12-j*.44,'#ffcd5880',.21)
const stream=Array.from({length:325},(_,j)=>{
  const x=j-162
  return [x,30+.135*x+6*Math.sin(x*.055+.52)+3.6*Math.sin(x*.095)]
})
for(const [w,col] of [[7,'#39603180'],[4,'#253d39'],[3.35,'#b8c06e'],[2.9,'#376167'],[2.16,'#70aea0'],[1.16,'#b3d2be']])path(stream,col,w)
for(const [x,y] of stream){
  spot(x,y+r()-.5,.25+r(),.069,'#fff8c7c4',.14)
  if(r()<.29)tree(x,y+3,.55+r()**2*1.8)
}
function lane(points,w=1){
  const curve=[]
  for(let j=1;j<points.length;j++){
    const a=points[j-2]??points[0],b=points[j-1],e=points[j],d=points[j+1]??e
    for(let k=0;k<24;k++){
      const t=k/24
      curve.push(b.map((v,i)=>v+(e[i]-v)*t*t*(3-2*t)+t*(1-t)*((1-t)*(e[i]-a[i])-t*(d[i]-v))*.5))
    }
  }
  path(curve,'#172d278e',w*1.98);path(curve,'#aa834e',w*1.48);path(curve,'#e6c68e',w*.83)
  for(const [x,y] of curve)if(r()<.102)tree(x,y+.91,.45+r()**2*1.37)
}
lane([[-165,-21],[-127,-17],[-82,-25],[-70,-19],[-73,-6],[-47,1],[-11,-2],[-8,-24],[18,-22],[33,-19],[63,-30],[105,-23],[119,-31],[160,-32]])
lane([[-70,-19],[-57,-26],[-31,-30],[-15,-47],[-3,-44]],.72)
lane([[-47,1],[-44,18],[-37,28],[-63,46],[-85,58],[-90,94]],.85)
lane([[-8,-24],[5,-14],[35,-19],[47,3],[42,21],[57,27],[86,21],[116,20]],.9)
lane([[42,21],[6,30],[-37,28]],.64)
lane([[-127,-17],[-137,3],[-116,15],[-76,23],[-63,46]],.62)
lane([[86,21],[93,37],[126,51],[155,74]],.71)
for(let j=0;j<32;j++){
  const x=r()*320-160,y=r()*140-70
  for(let i=0;i<24;i++)tree(x+Math.sin(i*.19)*3+i*.5,y+i*.92,.3+r()**3*1.8)
}
for(const [id,[u,v,s]] of farms.entries()){
  const turn=[[-127,-17],[-57,-26],[-3,-44],[33,-19],[105,-23],[-82,-25],[-8,-24],[-11,-2],[33,-19],[63,-30],[105,-23],[-116,15],[-47,1],[42,21],[47,3],[116,20],[-76,23],[-37,28],[6,30],[93,37]][id]
  path([turn,[u-11,v-7],[u-7,v-3]],'#d7be83',.68)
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
  // The same cross-braced doors and loft window as the near barn.
  const trim='#ffdfa3'
  for(const d of [-1,1]){
    world([[-8+d*1.56,-1.92,.08],[-8,-1.92,1.99]],trim,.14)
    for(let j=1;j<=5;j++)world([[-8,-1.5-j,5.4],[-8+d*3.47,-1.5-j,3]],d>0?'#162333':'#8d9992',.098)
  }
  world([[-8,-1.95,0],[-8,-1.95,2.12]],trim,.14)
  world([[-11,-1.87,2.51],[-5,-1.87,2.51]],trim,.17)
  world([[-8.82,-1.84,2.84],[-7.18,-1.84,2.84],[-7.18,-1.84,4.21],[-8.82,-1.84,4.21]],'#271c26')
  world([[-8,-1.8,2.84],[-8,-1.8,4.21]],trim,.17)
  world([[-8.82,-1.8,3.46],[-7.18,-1.8,3.46]],trim,.16)
  world([[-8,-1.5,5.4],[-8,-8,5.4]],'#efe1b5',.19)
  c.restore()
}
for(let j=0;j<18;j++)pool(r()*280-140,r()*108-54,12+r()*42,3+r()*6,'#fff2d259',-.19)
for(let i=0;i<5;i++)pool(-119+i*55,-37+22*(i%4),67,20,'#ffe09344',-.21)
write(canvas,'valley',68)
