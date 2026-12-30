// Field coordinates follow the line between the gate and the exit.
// d measures distance travelled, u is positive on the far bank.
export const clamp=(x:number)=>Math.max(0,Math.min(1,x))
export function ramp(a:number,b:number,x:number) {
  const f=clamp((x-a)/(b-a))
  return f*f*(3-2*f)
}
const rad=Math.PI/180
const radii=[0,207,337,477,608]
const bends=[[],[[-156,58],[83,186]],[[-118,9],[28,158],[180,227]],[[-166,-54],[-39,60],[85,171]]]
const joins=[[0,1,181],[0,1,-63],[1,2,2],[1,2,112],[1,2,-133],[2,3,-26],[2,3,141],[2,3,-88],[2,3,41],[3,4,-140],[3,4,58]]
const polar=(r:number,a:number):[number,number]=>[r*1.47*Math.cos(a*rad),r*Math.sin(a*rad)]
const [x0,y0]=polar(578,-140), [x1,y1]=polar(580,70)
export const length=Math.hypot(x1-x0,y1-y0)
const X=(x1-x0)/length,Y=(y1-y0)/length
function field(x:number,y:number){
  return {d:(x-x0)*X+(y-y0)*Y,u:(x-x0)*Y-(y-y0)*X}
}
export function ring(i:number,a:number){return field(...polar(radii[i],a))}
const roads=joins.map(([m,n,a])=>[...polar(radii[m],a),...polar(radii[n],a)])
const tips=bends.flatMap((row,i)=>row.flat().map(a=>polar(radii[i],a)))
export function open(d:number,u:number){
  if(d<65&&Math.abs(u)<125||d>length-57&&Math.abs(u)<356)return true
  const x=x0+d*X+u*Y,y=y0+d*Y-u*X
  const r=Math.hypot(x/1.47,y)
  if(r<88)return true
  const a=Math.atan2(y,x/1.47)/rad
  for(let i=1;i<4;i++){
    if(Math.abs(r-radii[i])>50)continue
    for(const [l,h] of bends[i])if(a>=l&&a<=h||a+360>=l&&a+360<=h)return true
  }
  for(const [tx,ty] of tips)if(((x-tx)/1.47)**2+(y-ty)**2<2500)return true
  for(const [p,q,e,f] of roads){
    const v=e-p,w=f-q,t=clamp(((x-p)*v+(y-q)*w)/(v*v+w*w))
    if((x-p-v*t)**2+(y-q-w*t)**2<52**2)return true
  }
  return false
}
export const width=(d:number,u:number)=>60+4*Math.sin(.054*d+Math.sign(u))+4*Math.cos(.125*d+.05*u)
export function projection(tall:boolean){
  const w=tall?1400:2180,h=tall?1330:870
  const project=(d:number,u:number)=>{
    if(tall){
      const t=d/length-.5,s=.81/(1-.52*t)
      return {x:w/2-120+(u+95*t)*s,y:683+.746*length*t*s,s}
    }
    const x=x0-80+d*X+u*Y,y=y0-112+d*Y-u*X
    const s=1/(1-y*.00088)
    return {x:w/2+x*s,y:346+.59*y*s,s}
  }
  function inverse(x:number,y:number){
    if(tall){
      const s=.81+(y-683)*.52/(.746*length)
      const t=(y-683)/(.746*length*s)
      return {d:(t+.5)*length,u:(x-w/2+120)/s-95*t}
    }
    const s=1+(y-346)*.00088/.59
    return field(80+(x-w/2)/s,112+(y-346)/(.59*s))
  }
  return {w,h,tall,project,inverse}
}
