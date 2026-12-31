// From the root, with art/node.js set up, run node src/components/maze/art/day.js.
// Cut the two distant views from the same field as the opening.
import {createCanvas,loadImage} from './node.js'
import {writeFileSync} from 'node:fs'
import {sharp,render} from './contact.js'
import {visitor,wardrobe,spaniel,buggy} from './visitors.js'
import {keeperFace} from './keeper.js'
import {actions,nap,sitting} from './acting.js'
import {at,g,line} from './brush.js'
import {lateVisitors} from '../season.ts'
import {prepare} from '../field.ts'
import {projection,ring} from '../maze.ts'
import {sprite} from '../walkers.ts'
import tiles from '../plates/tiles.json' with {type:'json'}
const file=name=>new URL('../day/'+name,import.meta.url).pathname
const cast=await loadImage(new URL('../plates/cast.webp',import.meta.url).pathname)
if(!process.argv.includes('--poses'))for(const tall of [false,true]){
  const {w,h,project}=projection(tall)
  const canvas=createCanvas(w,h),c=canvas.getContext('2d'),put=sprite(c,cast,tiles)
  let layers=[],sheet
  for(const bit of prepare(tall,'noon')){
    if(bit.floor)c.drawImage(bit.floor,0,0)
    if(bit.row)layers.push(bit.row)
    if(bit.sheet)sheet=bit.sheet
    if(bit.live)layers.push(...bit.live.filter(p=>!p.wind))
  }
  const center=ring(0,0)
  layers.push({...project(-39,0),key:'gate'},{...project(center.d,center.u),key:'tower'})
  for(const p of layers.sort((a,b)=>a.y-b.y)){
    if(p.key)put(p.key,p.x,p.y,p.s)
    else if(p.img)c.drawImage(p.img,0,p.top,w,p.img.height/p.scale)
    else{
      c.save();c.setTransform(p.fat,0,-p.tilt*p.size,p.size,p.x,p.y)
      c.drawImage(sheet,p.bx,p.by,122,246,-28,-114,56,118);c.restore()
    }
  }
  await sharp(canvas.toBuffer('image/png')).resize(tall?740:1550).webp({quality:78}).toFile(file(tall?'portrait.webp':'valley.webp'))
}
const boxes={},drawings=[],width=2048
let x=0,y=0,height=0
function add(key,body,k=1.52,dx=-90,dy=-104,span=184,high=120){
  const w=Math.ceil(span*k),h=Math.ceil(high*k)
  if(x+w>width){x=0;y=height}
  boxes[key]=[x,y,w,h,dx,dy,k]
  drawings.push(g('',body,at(x-k*dx,y-k*dy,k)))
  x+=w+3;height=Math.max(height,y+h+3)
}
for(const [key,body] of Object.entries(actions))add(key,body,1.31,-130,-368,338,410)
add('pleased',keeperFace(0,.5,false,true),2,-70,-96,160,160)
add('nap',nap,2.55)
add('sit',sitting,2.4)
for(let i=-3;i<=3;i++){
  add('pull'+i,visitor('mum',{alone:true,phone:true,down:.95,yaw:i/3,flag:true,arrow:true}),2.25)
  if(i>=0)add('pram'+i,buggy(false,i/3),2.25)
}
for(let i=0;i<=5;i++){
  add('left'+i,visitor('dad',{down:i/5,flag:true,phone:true,arrow:true}),2.15)
  if(i)add('touch'+i,visitor('dad',{down:.13,flag:true,touch:i/5}),1.9)
}
add('alarm',visitor('mum',{down:-.35}),2)
for(const role of ['elder','teacher','teen'])for(let j=0;j<=2;j++){
  add(role+'rail'+j,visitor(role,{placing:j/2,down:.31+.23*j}),1.74)
}
add('alert',visitor('kid',{down:-.35}),1.9)
add('watch',visitor('elder',{down:-.31,flag:true}),1.9)
for(const who of ['dad','mum','elder','friend','boy','student','runner','mate','jog','aunt','uncle']){
  let role=who
  if(who==='aunt'){role='mum';wardrobe.mum=['oak',1,'long',2,'bag']}
  if(who==='uncle'){role='elder';wardrobe.elder=['blue',1,'curls',4,'glass']}
  const fast=['runner','mate','jog'].includes(who)
  if(fast)wardrobe[who]=who==='mate'?['blue',2,'bun',0,'']:who==='runner'?['ivory',0,'sweep',1,'']:['brick',1,'curls',0,'']
  const large=who==='dad'||who==='mum'
  const pose=(yaw,stride=0)=>visitor(role,{yaw,stride,flag:['dad','elder','runner','jog','student','uncle'].includes(who),phone:['dad','friend'].includes(who),down:.17})+
    (fast?line('M-9 -73L11 -76','#ffe3a7',4):'')
  const couple=who==='elder'||who==='friend'
  if(!fast&&who!=='aunt'&&who!=='uncle')for(let i=-3;i<=3;i++){
    if(couple)add(who+'t'+i,pose(i/3),3.3,-45,-99,92,110)
    else add(who+'t'+i,pose(i/3),large?2:1.55)
  }
  if(couple||who==='mum')for(let i=0;i<8;i++){
    const drawing=pose(1,(i+.2)*Math.PI/4)
    if(couple)add(who+'walk'+i,drawing,3.3,-44,-99,96,110)
    else add(who+'walk'+i,drawing,2)
  }
  if(who==='mum')for(let i=0;i<=6;i++)add('mumlook'+i,visitor('mum',{down:i/6}),2)
  if(large)for(let i=0;i<8;i++)add(who+'b'+i,pose(-1,(i+.2)*Math.PI/4),2)
  if(fast||who==='aunt'||who==='uncle'){
    // The aunt stops after 51 units, just before the last stride.
    const steps=who==='aunt'?7:8
    for(let i=0;i<steps;i++)add(who+'w'+i,pose(1,(i+.2)*Math.PI/4))
    if(!fast)add(who+'w8',pose(1))
  }
}
add('runnerBoot',visitor('runner',{kick:1}),1.9)
for(const {other} of lateVisitors){
  for(let i=0;i<=8;i++){
    const stride=i===8?0:Math.PI*(i+.2)/4
    add(other+'w'+i,visitor(other,{stride}),i===8?2:1.48,-41,-97,86,108)
  }
}
for(const role of ['dad',...lateVisitors.map(pair=>pair.leader)]){
  for(let j=0;j<=(role==='dad'?0:5);j++)add(role+'up'+j,visitor(role,{flag:true,raise:(j+.01)/5,down:.88-j*.17}),2,-41,-97,86,108)
  for(let i=0;i<8;i++)add(role+'torch'+i,visitor(role,{flag:true,raise:.04,stride:Math.PI*(i+.2)/4}),1.43,-41,-97,86,108)
}
for(let i=-3;i<=3;i++)add('dogt'+i,spaniel(.6,0,1,i/3),1.72)
for(let i=0;i<8;i++)add('dogb'+i,spaniel(.6,0,Math.sin(i*Math.PI/4),-1),1.52)

// The corrected map must stay on the same phone throughout the turn.
const leftMap={flag:true,phone:true,arrow:true,down:.17}
for(let i=-3;i<=3;i++)add('correctedt'+i,visitor('dad',{...leftMap,yaw:i/3}),2)
for(let i=0;i<=8;i++){
  const stride=i===8?0:(i+.2)*Math.PI/4
  if(i<8)add('correctedb'+i,visitor('dad',{...leftMap,yaw:-1,stride}),2)
  add('retreat'+i,visitor('dad',{stride,flag:true,phone:true,tucked:true,leaves:true,down:-.28}),1.85)
}

for(let i=-3;i<=3;i++)add('peek'+i,visitor('dad',{
  gaze:i/3,flag:true,phone:true,tucked:true,leaves:true,down:-.16
}),2.45,-42,-105,98,115)
const png=await render(drawings.join(''),width,height).png().toBuffer()
await sharp(png).webp({quality:70,effort:6,alphaQuality:76}).toFile(file('poses.webp'))
writeFileSync(file('poses.json'),JSON.stringify(boxes)+'\n')
