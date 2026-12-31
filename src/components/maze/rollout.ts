import type {Stage} from './stage.ts'
import {projection,ring,length} from './maze.ts'
import {release} from './decision.ts'
import {box,dot,line,path,flag,plank} from './timber.ts'
import {sprite} from './walkers.ts'
import {glow} from './rope.ts'

// Short walks on the actual arcs. Keep the entrance, the exit and the
// tower clear. The index is the order in which the groups get the new map.
export const routes=(m:boolean)=>m?[
  [2,100,83],[3,-166,-159],[3,-100,-85],[1,133,112],[1,-39,-14],
  [2,-114,-102],[2,128,118],[1,87,70],[3,-133,-117],[3,104,93]
]:[
  [3,112,98],[2,-13,7],[2,151,129],[1,49,29],[2,-115,-95],
  [3,165,145],[2,92,76],[1,-153,-131],[3,16,2],[2,56,39]
]
export function trail(m:boolean,i:number,t:number){
  const [r,a,b]=routes(m)[i],p=ring(r,a+(b-a)*t)
  return {...p,...projection(m).project(p.d,p.u)}
}
export function signpost(s:Stage,x:number,y:number,k:number){
  s.spot(x,y,k,()=>{
    const {c}=s
    path(c,'#38183766','M-108 65L83 65L-18 93L-216 85Z')
    for(const post of [-97,84]){
      box(c,'#491e28',post,0,13,66)
      box(c,'#e18643',post,0,4,65)
    }
    plank(c,-144,-32,288,67)
    box(c,'#14322f',-137,-24,274,50)
    for(const u of [-128,128])dot(c,'#edc687',u,0,3)
  })
}
export function whole(s:Stage){
  const {m,c,w,left,right,top,bottom,beat,t,spot,person}=s
  const view=projection(m)
  const {banks,tiles}=s.art.props!
  const fringe=sprite(c,banks!,tiles)
  const z=m?.507:.588
  const dx=w*.5-view.w*z*.5,dy=m?-110:510-view.h*z
  const plate=s.art.field
  // Paint the open country outside the original crop using its own
  // banks of corn. Keep the projected gate and tower in their old seats.
  box(c,'#c68651',left,top,right-left,bottom-top)
  c.drawImage(plate,dx,dy,view.w*z,view.h*z)
  if(top<dy)c.drawImage(plate,0,0,plate.width,55,dx,top,view.w*z,dy-top)
  const limit=dy+view.h*z
  if(bottom>limit){
    const floor=c.createLinearGradient(0,limit-44,0,bottom)
    floor.addColorStop(0,'#c0774300');floor.addColorStop(44/(bottom-limit+44),'#c07743');floor.addColorStop(1,'#8a4631')
    c.fillStyle=floor;c.fillRect(left,limit-44,right-left,bottom-limit+44)
  }
  for(const side of [-1,1]){
    const x=side<0?dx:w-dx,gap=dx-left
    if(gap>0)spot(x,0,1,()=>{
      c.scale(-side,1)
      const strip=Math.min(plate.width*.12,gap*plate.width/view.w/z)
      c.drawImage(plate,side<0?0:plate.width-strip,0,strip,plate.height,-gap,dy,gap,view.h*z)
    })
  }
  const atGate=view.project(-39,0)
  spot(dx+atGate.x*z-(m?-27:36),dy+atGate.y*z+5,m?.42:.59,()=>{
    for(let i=-1;i<=1;i++)flag(c,'old',12*i,-66+i*7,.59,.15*i)
    path(c,'#713529','M-30 -23H34L26 7H-22Z')
    for(let j=0;j<3;j++)line(c,'#ffb449',4,-28+j*2,-20+10*j,32-2*j,-21+j*10)
  })
  const center=ring(0,0),tower=view.project(center.d,center.u)
  spot(dx+tower.x*z-8,dy+tower.y*z-116*tower.s*z,m?.31:.5,()=>{
    path(c,'#65202c','M0 -4L-62 -23V21L0 4Z')
    path(c,'#ffb330','M0 -3L-61 -16V16L0 3Z')
    dot(c,'#ffdf8a',-60,0,7,22);dot(c,'#88371e',-61,0,5,17)
  },-1)
  const exit=view.project(length,0)
  glow(s,dx+exit.x*z,dy+exit.y*z,m?92:152,'#ffca6e93')
  const light=c.createLinearGradient(0,dy,0,bottom)
  light.addColorStop(0,'#ffeeae45');light.addColorStop(.36,'#ffae6100');light.addColorStop(1,'#54254148')
  c.fillStyle=light;c.fillRect(left,top,right-left,bottom-top)
  glow(s,right,top,530,'#fff5ad8e')
  const roles=['elder','teen','runner','dad','student','teacher','mate','jog','scout','uncle']
  const walkers=roles.map((role,i)=>{
    // End the near-right walk before the visitor reaches the raised counter.
    const progress=m&&i===4?t*.43:t
    return {...trail(m,i,progress),role,i,progress}
  }).sort((a,b)=>a.y-b.y)
  for(const {role,i,progress,x,y,s:size} of walkers){
    const u=dx+x*z,v=dy+y*z
    const k=Math.min((v-6)/136,(m?.42:.43)+size*(m?.337:.34))
    dot(c,'#2a173472',u-8*k,v+1,27*k,5*k)
    if(!m&&i%3===0)person(i?'kid':'friend',u-28*k,v+4,k*.86,{walk:85*t+i*9,noShadow:true})
    person(role,u,v,k,{walk:progress*96+i*21,noShadow:true,map:i<release(t)?'new':'old'})
    // The nearest leaves hide the walkers' feet, as in the opening.
    fringe('bank'+Number(m)+'-'+i,dx,dy,z)
  }
  const look=beat(.015,.166)-beat(.28,.39)
  const check=beat(.31,.405)-beat(.438,.55)
  const joy=beat(.44,.65)
  signpost(s,m?95:659,m?451:440,m?.61:.89)
  s.host(m?266:897,m?492:486,m?.632:.864,look,check,beat(.47,.5)-beat(.54,.63),joy)
}
