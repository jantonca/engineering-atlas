import {projection,open,width,length,clamp} from './maze.js'
import {light,wash} from './light.js'
import {nursery,surface,stamp} from './corn.js'
const {sin,cos}=Math
function stream(){
  let seed=241
  return ()=> (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296
}
function soil(q,colors,rnd){
  const {width:w,height:h}=q.canvas
  const dirt=q.createLinearGradient(0,0,0,h)
  colors.soil.forEach((color,i)=>dirt.addColorStop(i/2,color))
  q.fillStyle=dirt
  q.fillRect(0,0,w,h)
  for(let i=0;i<17000;i++){
    const x=rnd()*w,y=rnd()*h
    q.setTransform(.28+rnd()*1.58,0,0,.4+rnd(),x,y)
    stamp(q,'M-2 1L4 -.6L0 .5Z',rnd()>.5?'#ffe1a94b':'#3816374d')
  }
  q.resetTransform()
}
// The same strip of light crosses soil and corn. Soil shows through
// between the walls. Split stumps only appear where plants grew.
function litter(view,rnd){
  const {w,h,project,tall}=view
  const q=surface(w,h)
  for(let d=0;d<length;d+=4){
    for(let u=-68;u<=68;u+=5){
      const edge=width(d,u)-Math.abs(u)
      if(edge<0)continue
      const {x,y,s}=project(d,u)
      q.fillStyle=open(d,u)?'rgba(255,197,100,'+.162*clamp(edge/15)+')':edge<9?'#d87e25':'#ffdf88'
      q.fillRect(x-4*s,y-4*s,s*8,s*8)
    }
  }
  for(let i=0;i<8950;i++){
    const d=rnd()*length,u=(rnd()-.5)*136
    const edge=width(d,u)-Math.abs(u)
    const path=open(d,u)
    if(edge<0||path&&rnd()>.47)continue
    const {x,y,s}=project(d,u)
    q.setTransform(s,0,0,s,x,y)
    q.rotate((tall?-.08:-.91)+(rnd()-.5)*.92)
    q.scale(rnd()>.5?1:-1,(.29+.72*rnd())*(path?.55:1))
    if(!path&&rnd()>.84){
      stamp(q,'M0 1L4 49L1 43L-2 -3ZM0 27Q-8 17 -14 17L3 34L17 47L1 27Z',edge<15?'#883a22':'#da8029')
      stamp(q,'M0 -2L3 44L1 44L-1 1ZM0 26L-14 16L-7 18L2 27L13 30L16 42L13 37L1 31Z',edge<15?'#ffa42b':'#fffbd4')
      stamp(q,'M3 11Q8 7 17 20L6 15L4 23Z',edge<15?'#bd5a22':'#f8b946')
    }else stamp(q,'M0 2L-1 18L3 29L1 24Z',['#fff9d2','#ffdf83','#fffbd4','#ee9d32','#fff0b2'][Math.floor(rnd()*5)])
  }
  return q.canvas
}
// Cache shallow bands. The live plants use exactly the same nursery,
// lighting and spacing as their neighbours until the moment of impact.
export function* prepare(tall,time='dusk'){
  const view=projection(tall),colors=light[time],rnd=stream()
  const {w,h,inverse,project}=view
  const floor=surface(w,h),shadow=surface(w,h)
  soil(floor,colors,rnd)
  const sheet=nursery()
  yield {glow:wash(w,h,colors)}
  yield {lane:litter(view,rnd)}
  const rows=new Map(),live=[]
  for(let y=0;y<h+240;){
    const p=inverse(w/2,y),{s}=project(p.d,p.u)
    for(let x=-40*s;x<w+40*s;x+=12.1*s){
      const a=x+rnd()*9*s,b=y+rnd()*7*s
      const {d,u}=inverse(a,b)
      if(open(d,u))continue
      const front=open(d+20,u-20)||open(d+16,u+4)
      const wave=.15*sin(.018*d+.015*u)+.072*cos(.048*u-.012*d)+.076*sin(.036*d-.008*u)
      const tone=clamp(.55+wave+.31*rnd()+.24*(a/w-b/h))
      const col=Math.floor(rnd()*8)+(front?0:8)
      const p={x:a,y:b,s,d,u,bx:col*122,by:Math.round(tone*7)*246,tilt:(rnd()-.5)*.19,
        size:s*(.86+rnd()*.22),fat:s*(.86+rnd()*.39),noise:rnd(),phase:rnd()*7}
      if(open(d-41,u-60)||open(d-17,u-28)){
        shadow.setTransform(s,0,0,s,a,b)
        stamp(shadow,'M0 -7L-84 12L-92 17L-108 14L-99 20L-121 29L-111 32L-114 36L-58 32L0 6Z',colors.shadow)
      }
      const edge=Math.abs(u)-width(d,u)
      if(edge<49&&d>0&&d<length){
        p.bank=edge>=0
        p.skew=(rnd()-.5)*15+Math.abs(u)*.07+6
        live.push(p)
      }else{
        const key=Math.floor(b/(tall?22:32))
        if(!rows.has(key))rows.set(key,[])
        rows.get(key).push(p)
        if(p.noise<.013&&b>52*s)live.push({...p,wind:true})
      }
    }
    y+=7.8*s
  }
  floor.globalAlpha=.72
  floor.drawImage(shadow.canvas,0,0)
  yield {floor:floor.canvas}
  const scale=tall?1.12:1
  for(const plants of rows.values()){
    plants.sort((a,b)=>a.y-b.y)
    const bottom=plants.at(-1),top=Math.floor(plants[0].y-bottom.s*145)
    if(top>h)continue
    const q=surface(w*scale,(bottom.y+bottom.s*8-top)*scale)
    for(const p of plants){
      const {x,y,tilt,fat,size,bx,by}=p
      q.setTransform(fat*scale,0,-tilt*size*scale,size*scale,x*scale,(y-top)*scale)
      q.drawImage(sheet,bx,by,122,246,-28,-114,56,118)
    }
    yield {row:{y:bottom.y,top,scale,img:q.canvas}}
  }
  yield {close:closePlate(sheet,colors,rnd)}
  yield {sheet}
  yield {live}
}

// The insert looks along the first cross path, at the same opening
// from the side. Draw the far side of the path beyond the moving wall.
function closePlate(sheet,colors,rnd){
  const q=surface(1800,1200)
  soil(q,colors,rnd)
  for(let row=0;row<22;row++){
    for(let x=-30;x<1880;x+=23){
      const y=160+row*23+rnd()*26
      const scale=2+row*.048
      q.setTransform(scale,0,rnd()-.5,scale,x+rnd()*20,y)
      q.drawImage(sheet,Math.floor(rnd()*8)*122,(2+Math.floor(rnd()*6))*246,122,246,-28,-114,56,118)
    }
  }
  q.setTransform(1,0,0,1,0,0)
  const haze=q.createLinearGradient(0,0,0,1200)
  haze.addColorStop(0,'#ffcc7abc')
  haze.addColorStop(.53,'#7f493d38')
  haze.addColorStop(1,'#25152eaa')
  q.fillStyle=haze
  q.fillRect(0,0,1800,1200)
  return q.canvas
}
