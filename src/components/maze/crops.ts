import type {Stage} from './stage.ts'

// Choose gaps in the vines, rather than assigning a pumpkin to a row.
// The same positions and light order are used at every reading.
function growPatch(){
  let seed=171
  const pick=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)+.5)/2**32
  const points:{x:number;y:number}[]=[]
  for(let i=0;i<100;i++){
    let x=0,y=0,best=-1
    for(let trial=0;trial<96;trial++){
      const u=pick(),v=pick()
      let gap=1
      for(const p of points)gap=Math.min(gap,(u-p.x)**2+(v-p.y)**2)
      if(gap>best){best=gap;x=u;y=v}
    }
    points.push({x,y})
  }
  return points.sort((a,b)=>a.y-b.y)
}
export const vines=growPatch()

// These beds show the relative area needed. Fixed roots are revealed from
// the front to the horizon, so older flags never jump to make room.
export function beds(s:Stage,x:number,y:number,w:number,h:number,growth:number,far:number){
  if(!growth)return
  const {c,prop}=s
  const cols=Math.ceil(w/63),rows=6
  for(let j=rows-1;j>=0;j--){
    const d=j/(rows-1),depth=(1-d)**1.55
    const reveal=j<2?growth:Math.min(1,Math.max(0,far*rows-j+2))
    if(!reveal)continue
    const n=Math.ceil(cols*(1+1.48*d))
    for(let i=0;i<n;i++){
      const seed=i*175+j*83,f=(i+.5+.23*Math.sin(seed))/n
      const path=.48+.085*Math.sin(d*5.7)
      if(Math.abs(f-path)<.048*(1.28-d)||Math.abs(f-.14-d*.09)<.025||Math.abs(f-.84+.11*d)<.019)continue
      const a=x+w*f,b=y-h*(1-depth)+Math.cos(seed*19)*h*.04*(1-d)
      const k=Math.min(1.06,h/122)*(.27+.8*depth)*(.86+.21*Math.cos(seed))
      const pop=Math.min(1,Math.max(0,reveal*2-f))
      if(pop)prop('pennant'+(seed%6),a,b,k*pop)
    }
  }
  // On the right of the noon scene the mist disperses before the first bed.
  if(x>s.left){
    if(!far)return
    const haze=c.createRadialGradient(x+w*.64,y-h,0,x+w*.64,y-h,w*.7)
    haze.addColorStop(0,'#fae2bcb0');haze.addColorStop(1,'#fae2bc00')
    c.save();c.globalAlpha=far;c.fillStyle=haze;c.fillRect(s.left,s.top,s.right-s.left,s.bottom-s.top);c.restore()
    return
  }
  const mist=c.createLinearGradient(0,y-h-45,0,y-10)
  mist.addColorStop(0,'#ffe8c900');mist.addColorStop(.21,'#fae2bcad')
  mist.addColorStop(.69,'#f3c58826');mist.addColorStop(1,'#f5daae00')
  c.save();c.globalAlpha=far;c.fillStyle=mist;c.fillRect(x,y-h-45,w,h+48);c.restore()
}
