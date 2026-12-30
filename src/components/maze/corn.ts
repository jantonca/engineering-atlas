import {clamp,ramp,type projection} from './maze.ts'
import {collapse,contact,walls} from './play.ts'
const {sin,cos,PI:pi}=Math
import type {Sprite} from './walkers.ts'
type Context=CanvasRenderingContext2D
type Matrix=(a:number,b:number,c:number,d:number,x:number,y:number)=>void
export type Plant={
  x:number;y:number;s:number;d:number;u:number;bx:number;by:number;tilt:number
  size:number;fat:number;noise:number;phase:number;detail?:number;wind?:boolean;bank?:boolean;skew?:number
}
export function surface(w:number,h:number){
  return new OffscreenCanvas(Math.ceil(w),Math.ceil(h)).getContext('2d')!
}
const color=(a:number[],b:number[],t:number)=>a.map((c,i)=>Math.round(c+(b[i]-c)*clamp(t)))
const rgb=(a:number[])=>'rgb('+a.join(',')+')'
const parts:Record<string,Path2D>={}
export function stamp(q:Context|OffscreenCanvasRenderingContext2D,d:string,c:string){
 q.fillStyle=c;q.fill(parts[d]??=new Path2D(d))
}
// Three different leaf habits: narrow and upright, broad and folded,
// curled and drooping. The warm upper surface folds over a cool underside.
const leaves=[
 ['M0 1C-5 -2 -6 -13 -14 -17C-6 -16 2 -9 0 1','M0 0Q-4 -12 -14 -17Q-4 -15 0 0'],
 ['M0 0C-7 -4 -9 -14 -21 -6C-15 -17 -4 -11 0 0','M0 0Q-8 -15 -21 -6C-15 -17 -3 -12 0 0'],
 ['M1 1C-9 -4 -14 -7 -15 8C-21 -10 -9 -12 1 1','M1 1Q-14 -14 -16 0C-17 -10 -7 -10 1 1'],
 ['M0 0C-8 2 -10 -15 -24 -16C-9 -18 -7 -7 0 0','M0 0Q-14 -16 -24 -16Q-11 -18 0 0'],
 ['M0 1C-9 -13 -15 -5 -21 -13C-14 -10 -11 -17 -4 -9Z','M0 0C-9 -17 -14 -7 -21 -13C-10 -10 -9 -20 0 0']
]
const sunlight=[[36,31,52],[73,42,46],[122,67,39],[155,83,36],[177,92,33],[203,128,36],[232,160,62],[249,185,75],[255,215,118],[255,234,160]]
const shade=[[23,22,44],[32,28,56],[42,37,67],[50,44,72],[56,49,80],[71,62,86],[80,68,83],[98,77,76],[124,89,58],[169,119,62]]
const palette=Array.from({length:13},(_,i)=>shade.map((a,k)=>rgb(color(a,sunlight[k],i/12))))
const olive=Array.from({length:13},(_,i)=>shade.map((a,k)=>rgb(color(a,sunlight[k].map((v,j)=>v*[.75,.93,.87][j]),i/12))))
function stalk(q:OffscreenCanvasRenderingContext2D,m:number,k:number,style:number,variant:number,leafTone:string[][]){
 const c=leafTone[m],a=leafTone[k]
 stamp(q,'M-4 -4L-9 -31L-1 -41L7 -29L5 -9Z',c[2])
 stamp(q,'M-1.4 1L-.6 -59L1 2Z',c[2])
 stamp(q,'M.4 0L-.6 -50L1 0Z',c[8])
 stamp(q,'M-1 -8L2 -9L1 -7ZM-2 -19L1 -21L2 -19Z',a[4])
 for(let i=0;i<6;i++){
 let leaf=leaves[[2,1,4,1,0,3,2,4,1,2,3,0,1,2,1,3,4,0,2,2,3,1,1,0][style*6+i]]
 q.save();q.translate(0,-10-i*7.15)
 let f=i%2?variant:-variant
 q.scale(f*(1.09-i*.054),1)
 stamp(q,leaf[0],(i<4?c:a)[i<4?i:3+style%2])
 stamp(q,leaf[1],(i<4?c:a)[Math.min(9,2+i+(f==-1?1:0))])
 q.restore()
 }
 if(style!==2){
 q.save();q.scale(variant,1)
 stamp(q,'M0 -19Q-3 -32 -8 -36Q-4 -23 0 -19',c[1])
 stamp(q,'M-2 -21Q-3 -32 -7 -35Q-11 -40 -11 -35Q-11 -30 -2 -21',a[6])
 if(style===1){
 stamp(q,'M-10 -35L-7 -34L-8 -33L-10 -34ZM-9 -32L-6 -31L-6 -30L-9 -31ZM-8 -29L-5 -28L-6 -27Z',a[8])
 }
 stamp(q,'M-1 -19Q-7 -24 -11 -33Q-9 -23 -1 -19',a[5])
 q.restore()
 }
 stamp(q,'M0 -45Q1 -57 6 -60L2 -50L0 -47M0 -48L-6 -57L-2 -55Z',a[5])
 stamp(q,'M-1 -49L-1 -61L0 -69L.4 -53L4 -64L1 -51L-1 -50L-5 -61Z',a[8])
}

// Flattened plants have snapped shafts, folded leaves and exposed pith.
// Leave gaps in the foliage so that the earth shows between the stems.
function straw(q:OffscreenCanvasRenderingContext2D,i:number){
  const skin=['#b76e30','#e09945','#dc9042','#a95d28'][i%4]
  const pith=['#ffde8a','#f9cc74','#ffe7a0','#f4ae53'][i%4]
  stamp(q,'M3 1L-1 -35L-4 -61L-5 -62L-4 -31L0 2Z','#55243686')
  stamp(q,'M-2 1L-2 -31L-6 -61L-4 -58L-4 -64L-2 -60L1 -31L2 -1Z',skin)
  stamp(q,'M-2 1L-2 -31L-6 -61L-4 -58L0 -31L0 -2Z',pith)
  stamp(q,'M-2 -17L2 -18L2 -16L-2 -15ZM-3 -33L1 -34L1 -32L-3 -31Z','#8b4925')
  if(i%3){
    stamp(q,'M0 -17L-8 -24Q-17 -30 -17 -43L-10 -34L-11 -39L-6 -30Z',skin)
    stamp(q,'M0 -17L-8 -24Q-17 -30 -17 -43L-9 -29Z',pith)
  }
  if(i%2){
    stamp(q,'M-2 -34Q7 -56 18 -54L14 -51L17 -51L6 -44Z',pith)
    stamp(q,'M-2 -34Q8 -48 17 -51L9 -45L7 -39Z',skin)
  }
  if(i%5<2){
    stamp(q,'M8 -9L3 -21L4 -25L12 -17L13 -3L10 -8L10 -6Z',pith)
    stamp(q,'M4 -25L12 -17L13 -3L9 -15Z',skin)
  }
}
export function nursery(){
  const sheet=surface(16*122,10*246)

  // One texture atlas for the complete field, including falling plants.
  for(let i=0;i<144;i++){
    const light=Math.floor(i/16)
    sheet.setTransform(2.35,0,0,3.34,(i%16)*122+61,light*246+238)
    if(light===8){
      const gold=['#dc9029','#ffc446','#ffdb69','#fff5c3','#efa735','#ffda65','#ffea87','#fff5b6','#fff9de','#ffffe9']
      stalk(sheet,0,0,i%4,i%8<4?-1:1,[gold])
    }else stalk(sheet,Math.max(0,light-3-(i%16<8?4:0)),light+5,i%4,(i%8<4)?-1:1,i%3?palette:olive)

  }
  for(let i=0;i<16;i++){
    sheet.setTransform(2.9,0,0,3.4,i*122+61,9*246+235)
    straw(sheet,i)
  }
  return sheet.canvas
}
export function crop(ctx:Context,sheet:ImageBitmap,matrix:Matrix){
function plant(p:Plant,t:number,f:number,detail:number){
  const scale=1-.30*detail
  let a=p.tilt+.043*sin(2.9*t-.019*p.x+p.y*.012)+.012*sin(t*5+p.phase)
  const v=p.size*scale,thickness=p.fat*(.48+.52*scale)
  if(p.wind){
    matrix(p.fat,0,-v*a,v,p.x,p.y)
    ctx.drawImage(sheet,p.bx,p.by,122,100,-28,-114,56,48)
    return
  }
  const sign=p.u>0?1:-1,delta=f-p.d
  if(p.bank){
    a+=sign*ramp(-38,24,delta)*(.51+p.noise*.42)+sin(t*23+p.phase)*.12*ramp(-55,-17,delta)*(1-ramp(0,60,delta))
  }else if(p.skew!==undefined&&delta>-90){
    const age=contact(f,p.d,p.skew)
    const {push,snap,land}=collapse(age)
    a=p.tilt+(a-p.tilt)*(1-push)
    a+=sin(24*t+p.phase)*ramp(-75,-28,age)*(1-push)*.137
    a+=sign*(.42*push+1.16*snap+(.18+p.noise*.67)*land+.12*sin(pi*land))
    if(push>0){
      // Bend above the first joint. As weight comes onto the stalk,
      // the fibres split and the crown drops beside the standing stub.
      const joint=15*v*(1-.87*land)
      const dx=sin(a),dy=cos(a)
      const k=thickness*(1-land*.52),len=v*(1-.57*snap)
      if(snap>0&&(land<1||p.noise<.31)){
        const stub=v*(1-detail*p.noise)
        matrix(stub,0,-sign*.21*stub,stub,p.x,p.y)
        stamp(ctx,'M-2 3L-3 -16L0 -8L3 -19L2 2Z','#a66023')
        stamp(ctx,'M0 2L-1 -9L4 -20L2 1Z','#ffd470')
      }
      matrix(k*dy,k*dx*.65,-len*dx,len*dy,
        p.x+sign*push*v*3,p.y-joint)
      if(snap<1)ctx.drawImage(sheet,p.bx,p.by,122,210,-28,-99,56,101)
      if(snap>0&&detail<1){
        ctx.globalAlpha=snap*(1-detail)
        ctx.drawImage(sheet,p.bx,8*246,122,210,-28,-99,56,101)
        ctx.globalAlpha=1
      }
      if(snap>0&&detail){
        // Continue through the fall, landing at a slightly different
        // angle and length for every root in the path.
        const angle=a+land*(p.noise-.42)*1.35
        const c=cos(angle),s=sin(angle)
        const long=v*(.9+.32*sin(p.phase)-.34*land)
        matrix(v*c,v*s*.63,-long*s,long*c*.7,p.x,p.y-joint)
        ctx.globalAlpha=snap*detail
        ctx.drawImage(sheet,Math.floor(p.noise*16)*122,9*246,122,246,-21,-69,42,72)
        ctx.globalAlpha=1
      }
      return
    }
  }
  const c=cos(a),s=sin(a)
  matrix(thickness*c,thickness*s*.72,-v*s,v*c,p.x,p.y)
  ctx.drawImage(sheet,p.bx,p.by,122,246,-28,-114,56,118)
}

  return plant
}

// Ripe ears on both banks of the break. The outer stalks catch the
// light only as the crown turns over. Hide them in the standing crop.
export function fringe(ctx:Context,put:Sprite,side:number,age:number,index:number){
  const push=ramp(-53,-12,age)
  const snap=ramp(-19,22,age)
  const settle=ramp(20,57,age)
  const angle=.08*sin(index*7)+side*(.32*push+snap*(index%3?.58:.32)+settle*.19)
  ctx.globalAlpha=push
  ctx.rotate(angle)
  put('ear'+index%2,0,0,.83+.09*sin(index*3)-settle*.08)
  ctx.globalAlpha=1
}

// Pieces of dry leaf spin out of the first wall, then lie on the path.
// Their landing points stay fixed as the camera moves back.
export function husks(ctx:Context,project:ReturnType<typeof projection>['project'],t:number,detail:number){
  const [start,end]=walls[0]
  ctx.save()
  ctx.globalAlpha=detail*.8
  for(let i=0;i<50;i++){
    const age=t-4.54-.12*(i%9)
    if(age<=0)continue
    const f=clamp(age/(.58+(i%4)*.11))
    const d=start+(end-start)*(i%11)/10+f*(9+sin(i*43)*47)
    const u=cos(i*11)*(24+f*54)
    const {x,y,s}=project(d,u)
    ctx.save()
    ctx.translate(x,y-s*4*f*(1-f)*(20+18*cos(i*23)))
    ctx.rotate(i+f*4)
    ctx.scale(s*.52,s*.65)
    stamp(ctx,'M0 1L-2 -4L1 -11L1 -4L5 -8Z',i%2?'#ffca57':'#ffea9c')
    ctx.restore()
  }
  ctx.restore()
}
