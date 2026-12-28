import { remaining } from '../motion.ts'
import { rng } from './brush.js'
import { tour } from './tour.js'
import { answers,wet } from '../counts.ts'

export const racks=[[765,579,1,14],[157,615,.59,9],[1193,146,.44,11]]
const rand=rng(107)
const dry=[[706,569,82],[625,630,80],[1244,457,61],[1193,396,62],[237,532,62],[544,593,56],[607,353,51],[661,347,54]]
function size(y){return 28+.034*y+.000045*y*y}
function fillCurrent(n,currents){
 let attempts=0
 while(n>0 && attempts++<10000){
   const [x0,y0,x1,y1,bend,spread]=currents[Math.floor(rand(0,currents.length))]
   let t=rand(), x=x0+(x1-x0)*t, y=y0+(y1-y0)*t+bend*4*t*(1-t)+(rand()+rand()-1)*spread
   const w=size(y)*rand(.8,1.17)
   if(x<w*.55+2||x>1598-w*.55||y<w*.55+3||y>994-w*.885)continue
   if(((x-972)/380)**2+((y-561+.16*(x-965))/264)**2<1)continue
   if(x>225&&x<435&&y>375&&y<553 || x>1160&&x<1345&&y>48&&y<158)continue
   if(dry.some(([u,v,d])=>Math.hypot(x-u,(y-v)*1.25)<(w+d)*.425))continue
   dry.push([x,y,w])
   n--
 }
}
fillCurrent(137,[
 [-20,901,1230,-45,-55,123],[0,779,1150,-58,30,135],[115,700,1075,-5,4,91],
 [60,825,1570,173,-145,129],[579,386,1640,42,-71,143]
])
fillCurrent(41,[[1010,30,1600,531,-58,72],[1285,-100,1550,804,25,236],[1180,80,1688,606,54,89]])
fillCurrent(30,[[405,1016,1670,522,67,180],[20,734,990,1058,-6,137],[860,950,1680,304,90,80]])
// Anchor the nearer crossings by eye. Leave a gap where the sky catches the water.
const foreground={
  211:[51,685,67],32:[56,593,71],14:[339,559,60],147:[1312,510,63],149:[1425,672,72],
  198:[1113,310,49],8:[92,736,78],16:[160,798,101],26:[117,648,76],125:[180,710,67],110:[208,615,69],
  29:[242,683,71],194:[231,757,69],197:[238,885,126],10:[293,590,59],94:[325,748,79],
  41:[296,655,78],187:[362,842,118],214:[413,901,95],202:[439,799,85],199:[537,866,105],
  51:[398,663,72],192:[636,894,118],210:[523,721,93],201:[1518,892,115],212:[586,800,84],
  200:[717,812,95],191:[811,891,119],213:[678,720,86],215:[953,881,99],186:[1035,910,94],
  189:[1144,867,119],195:[1189,739,77],208:[1235,808,100],190:[1279,576,69],196:[1351,854,122],
  203:[1294,693,81],205:[1460,824,96],207:[1340,638,74],188:[1367,711,86],206:[1398,773,71],
  209:[1419,602,70],173:[1489,747,92],183:[1543,668,75],159:[1543,562,78]
}
for(const [i,p] of Object.entries(foreground))dry[i]=p


// Leave the clearing, racks and text free throughout each stride.
function clear(x,y,w){
  if(x<.47*w||x>1600-.47*w||y<w*.46||y>992-.76*w)return false
  if(x<555 && y<410 || x<390&&y<650 || x<465&&y<545 || x<660&&y<320)return false
  if(x>1140&&x<1375&&y<172&&y>45)return false
  return ((x-974)/360)**2+((y-560+.16*(x-964))/252)**2>1
}

export function crossing(){
  if(tour.length!==wet||dry.length!==answers)throw Error('Check the number of people')
  const crowd=[]
  const r=rng(1820)
  // Place the large umbrellas first, then fit the streams from the back of the square.
  for(const [x0,y0,w0] of dry.slice().sort((a,b)=>b[2]-a[2])){
    for(let k=0;;k++){
      if(k>5000)throw Error('Crowd too dense')
      const x=Math.round(k===0?x0:k>80?r(485,1580):x0+r(-75,75))
      const y=Math.round(k===0?y0:k>80?r(22,620):y0+r(-48,48))
      const w=Math.round(k>80?size(y)*r(.81,1.1):w0)
      if(!clear(x,y,w)||crowd.some(p=>Math.hypot(x-p.x,(y-p.y)*1.22)<(w+p.w)*.44))continue
      crowd.push({x,y,w})
      break
    }
  }
  return crowd
}

const round=n=>Math.round(n*100)/100
export function routes(){
  const r=rng(781)
  const placed=[]
  const times=Array.from({length:69},(_,i)=>i/10)
  const run=({x,y})=>x>450&&x<750&&y<340
  const positions=crossing()
  const runner=positions.find(run)
  const pending=[runner,...positions.filter(p=>p!==runner)]
  while(pending.length){
    const anchor=pending.shift()
    const {x,y,w}=anchor
    const distances=racks.map(([a,b,s,n])=>Math.hypot(x-a-13.5*n*s,y-b+3.8*n*s))
    const distance=Math.min(...distances)
    const [a,,s,n]=racks[distances.indexOf(distance)]
    const toRack=Math.sign(a+13.5*n*s-x)||1
    const turn=round(r(1.43,2.21))
    const open=round(Math.min(5.85,Math.max(turn+.42,1.8+distance*.0077+r(-.32,.32))))
    const leave=round(Math.min(1.36,6.52-open,r(.91,1.6)))
    const coat=anchor===runner?11:Math.floor(r(0,11))
    const future=pending.filter(q=>Math.abs(q.x-x)<w*2.5&&Math.abs(q.y-y)<q.w+w)
    for(let k=0;;k++){
      const grade=[-.35,0,.35][Math.floor(r(0,3))]
      const speed=(anchor===runner?2:r(.72,1.52))*(k<14?1:k<26?.72:k<58?.52:.4)
      const walk=round(Math.max(.36,speed)*(r()>.5?1:-1))
      const p={x,y,w,coat,turn,toRack,open,leave,walk,grade}
      const near=placed.filter(q=>Math.abs(q.x-x)<(q.w+w)*2.5&&Math.abs(q.y-y)<q.w+w)
      const path=times.map(t=>{
        const dx=remaining(p,t)*w
        return [x-dx,y+.73*w-grade*dx]
      })
      const safe=path.every(([u,v],i)=>{
        if(u<.2*w||u>1600-.2*w||v<.9*w||v>998)return false
        if(u<535 && v<412 || u<388 && v<550)return false
        if(tour.some(([tx,ty,s])=>Math.hypot(u-tx,(v-ty)*1.45)<w*.27+s*24))return false
        if(racks.some(([x,y,s,n])=>u>x-24*s-.24*w&&u<x+27*s*n+24*s+.24*w&&Math.abs(v-y+.28*(u-x))<.18*w+10*s))return false
        if(future.some(q=>Math.hypot(q.x-u,(q.y+.73*q.w-v)*1.52)<(q.w+w)*.26))return false
        return !near.some(q=>Math.hypot(q.path[i][0]-u,(q.path[i][1]-v)*1.52)<(q.w+w)*.245)
      })
      if(!safe && k<100)continue
      if(!safe)throw Error('Blocked route at '+x+','+y)
      placed.push({...p,path})
      break
    }
  }
  return placed.sort((a,b)=>a.y+a.w*.73-b.y-b.w*.73).map(({path,...p})=>p)
}
