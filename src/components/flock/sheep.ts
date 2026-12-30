import {tau,clamp,mix,randomStream} from './math.ts'
import type {Sheep} from './scene.ts'

type Ink=(d:string|Path2D,color:string)=>void
type Oval=(x:number,y:number,a:number,b:number,color:string)=>void
type Paint=(i:number,j:number,c:OffscreenCanvasRenderingContext2D,ink:Ink,oval:Oval)=>void
export type Sheets=ReturnType<typeof drawings>
const {sin,cos,sqrt,round,floor,PI}=Math
function pens(c:OffscreenCanvasRenderingContext2D){
  const ink:Ink=(d,color)=>{
    c.fillStyle=color
    c.fill(typeof d==='string'?new Path2D(d):d)
  }
  const oval:Oval=(x,y,a,b,color)=>{
    c.beginPath();c.ellipse(x,y,a,b,0,0,tau);c.fillStyle=color;c.fill()
  }
  return {ink,oval}
}
// Articulated sprite sheets. One drawing unit is 1/82 metre. The back,
// cheek, muzzle, ears and hooves each have their own projected contour.
function sheet(columns:number,rows:number,w:number,h:number,ratio:number,draw:Paint){
  const sw=Math.ceil(w*ratio),sh=Math.ceil(h*ratio)
  const page=new OffscreenCanvas(columns*sw,rows*sh)
  const c=page.getContext('2d')!
  const {ink,oval}=pens(c)
  for(let j=0;j<rows;j++)for(let i=0;i<columns;i++){
    c.setTransform(sw/w,0,0,sh/h,(i+.5)*sw,(j+.5)*sh)
    draw(i,j,c,ink,oval)
  }
  return {image:page.transferToImageBitmap(),sw,sh,w,h}
}

export function sprites(ctx:CanvasRenderingContext2D,pages:Sheets){
  function brush({image:page,sw,sh,w,h}:ReturnType<typeof sheet>){
    return function(i:number,j:number,x:number,y:number,k:number){
      ctx.drawImage(page,i*sw,j*sh,sw,sh,x-w*k*.5,y-h*k*.5,w*k,h*k)
    }
  }
  return Object.fromEntries(Object.entries(pages).map(([key,page])=>[key,brush(page)]))
}
const fleeces=[
  ['#fffbe1','#f9edcd','#e7d6b8','#bdb0b0','#79758c'],
  ['#fffbe9','#f7eddf','#e1d6cd','#b9b1ca','#77758c'],
  ['#fff2ce','#f3dfbd','#d9c4a5','#b69fa0','#75687c'],
  ['#bca89a','#806c68','#53464d','#383442','#211f30']]
const views=72
const view=(a:number,n=views)=>(round(a*n/tau)%n+n)%n

export function drawings(density:number){
  return parts((columns,rows,w,h,draw)=>sheet(columns,rows,w,h,density,draw))
}

// Only a handful of bearings appear in the close-up. Reuse the very same
// drawings at the camera resolution for those tiles, without enlarging all seven sheets.
export function closeUp(ctx:CanvasRenderingContext2D,density:number){
  return parts((columns,_rows,w,h,draw)=>{
    const tiles=new Map<number,OffscreenCanvas>()
    return (i:number,j:number,x:number,y:number,k:number)=>{
      const id=i+columns*j
      let tile=tiles.get(id)
      if(!tile){
        tile=new OffscreenCanvas(Math.ceil(w*density),Math.ceil(h*density))
        const c=tile.getContext('2d')!
        const {ink,oval}=pens(c)
        c.setTransform(tile.width/w,0,0,tile.height/h,tile.width/2,tile.height/2)
        draw(i,j,c,ink,oval)
        tiles.set(id,tile)
      }
      ctx.drawImage(tile,x-w*k*.5,y-h*k*.5,w*k,h*k)
    }
  })
}

function parts<T>(sheet:(columns:number,rows:number,w:number,h:number,draw:Paint)=>T){
  const stages=16
  const body=sheet(views/2,8,100,86,(i,j,c,ink)=>{
    const t=tau*(i+j%2*views/2)/views,s=sin(t),f=cos(t)
    const coat=floor(j/2),[hi,lit,mid,shade,low]=fleeces[coat],rand=randomStream(41+coat)
    // Project an ellipsoid with longer wool around the belly. Sample the
    // support in each screen direction, then join with irregular locks.
    const xx=26**2+(41**2-26**2)*s*s,xy=(41**2-26**2)*s*f*.60
    const yy=24.8**2+(41**2-26**2)*f*f*.36
    const at=(a:number,grow:number)=>{
      const x=cos(a),y=sin(a),r=sqrt(xx*x*x+2*xy*x*y+yy*y*y)
      return [(xx*x+xy*y)/r+x*grow,(xy*x+yy*y)/r+y*grow]
    }
    function contour(r:number,dx:number,dy:number,amount:number){
      let path=new Path2D()
      for(let j=0;j<19;j++){
        let a=tau*j/19,b=tau*(j+1)/19
        let [x,y]=at(a,0),[u,v]=at((a+b)*.5,amount*(.44+rand()*.7)),[e,h]=at(b,0)
        if(!j)path.moveTo(dx+r*x,dy+r*y)
        path.quadraticCurveTo(dx+r*u,dy+r*v,dx+r*e,dy+r*h)
      }
      return path
    }
    const wool=contour(1,0,0,7.3)
    ink(wool,low)
    c.save();c.clip(wool)
    ink(contour(1.04,-2,-5,5),shade)
    ink(contour(1.02,-4,-12,8),mid)
    ink(contour(1,-5,-20,8),lit)
    ink(contour(.94,-13,-29,7),hi)
    c.globalAlpha=.4
    let dark=new Path2D(),light=new Path2D()
    for(let n=0;n<92;n++){
      let y=rand()*72-36,x=rand()*86-43+xy*y/yy,r=rand()*2.5+1
      let path=n%3===0?dark:light
      if(y>3){
        path.moveTo(x-r,y);path.quadraticCurveTo(x,y+r*1.1,x+r,y-.7)
        path.quadraticCurveTo(x,y+r*2.25,x-r,y)
      }else{
        path.moveTo(x-r,y);path.quadraticCurveTo(x,y-r*1.5,x+r,y)
        path.quadraticCurveTo(x,y-r*.7,x-r,y+.7)
      }
    }
    ink(dark,low);ink(light,hi);c.restore()

    // Paired highlights and creases in the lower skirt, where locks hang longest.
    c.save(); c.clip(wool)
    for(let j=0;j<37;j++){
      const x=rand()*84-42,y=rand()*28+1,r=rand()*0.78+.45
      c.save();c.translate(x,y);c.scale(r,r)
      c.globalAlpha=.46
      ink('M-4 -1Q-2 2 2 0Q0 4 -4 -1',low)
      c.globalAlpha=.82
      ink('M-5 -4Q-2 -2 2 -4Q-1 1 -5 -4',hi)
      c.restore()
    }
    c.restore()
    if(f<.58){
      const x=-s*38,y=-f*17
      c.save();c.translate(x,y);c.globalAlpha=clamp((.58-f)*4)
      ink('M-6 -4Q-3 -11 4 -5Q10 2 4 15L1 13L-3 16Q-8 5 -6 -4',shade)
      ink('M-6 -4Q-5 -9 3 -6Q8 1 2 10L-1 9L-4 12Q-8 3 -6 -4',mid)
      ink('M-6 -1Q-5 -9 3 -6Q6 -2 4 3Q1 -3 -6 -1',lit)
      c.restore()
    }

    // Shoulder blades catch the light above the darker breast.
    if(f>-.18){
      c.save();c.translate(s*18,f*8-3)
      c.globalAlpha=clamp((f+.18)*2)
      ink('M-23 -2Q-24 -16 -14 -17Q-6 -20 1 -11L-9 -11Q-20 -9 -18 8ZM11 -14Q23 -15 23 2L18 8L15 -6Z',mid)
      ink('M-24 -3Q-23 -17 -12 -18L-5 -16Q-19 -16 -21 -4Z',hi)
      c.restore()
    }
  })
  function ears(i:number,ink:Ink,oval:Oval){
    const s=sin(i*tau/views),f=cos(i*tau/views),black='#211e29'
    function ear(side:number,flick=0){
      let x=side*f*9-s*3,y=-side*s*3-2
      let dx=side*f*18-s*15,dy=-side*s*4-f*2-1+side*1.5+flick
      if(Math.abs(dx)<6)dx=side*6
      const tx=x+dx,ty=y+dy
      ink('M'+x+' '+(y+4)+'Q'+(x+dx*.73)+' '+(y+dy*.46+4)+' '+tx+' '+ty+'Q'+(x+dx*.61)+' '+(y+dy*.57-8)+' '+x+' '+(y-4),black)
      ink('M'+x+' '+(y+2)+'Q'+(x+dx*.5)+' '+(y+dy*.46+2)+' '+(tx-dx*.15)+' '+ty+'L'+x+' '+(y-2),'#b78473')
      if(side*s<=0 && (side<0||s<0)){
        let bx=x+.62*dx,by=y+.62*dy
        ink('M'+(bx-2)+' '+by+'h4v4l-2 1l-2 -1Z','#ffc842');oval(bx,by+1,.68,.65,'#514140')
      }
    }
    return ear
  }
  // Independent ear twitches and bites let the sheep wait or graze with
  // the same planted hooves. Each has eight drawings per view.
  const twitch=sheet(36,16,70,44,(i,j,_c,ink,oval)=>{
    const n=i+(j%2)*36
    ears(n,ink,oval)(sin(n*tau/views)>=0?-1:1,floor(j/2)-3)
  })
  // The muzzle hides the bite beyond 120 degrees either side of the camera.
  const bite=sheet(17,8,36,24,(i,j,c,ink,oval)=>{
    const s=sin((i-8)*tau/24),phase=tau*j/8
    const jaw=1.3*cos(phase)+s
    c.translate(jaw,sin(phase))
    oval(0,0,5,2.4,'#1c1924')
    const w=3.3+cos(phase)*3
    ink('M-3 0l'+(-w)+' -2l6 4l-4 3l7 -5','#8eb740')
    ink('M1 0l'+(w+4)+' 3l-5 -3l3 6l-6 -5','#bfca4c')
  })

  const head=sheet(36,14,72,66,(i,j,c,ink,oval)=>{
    const a=(i+j%2*36)*tau/views,s=sin(a),f=cos(a),down=floor(j/2)/6
    const black='#211e29',brown='#514140',shine='#917365'
    const nx=s*(21-10*down),ny=7+f*(10-7*down)+10*down
    ears(i+j%2*36,ink,oval)(s>=0?1:-1,down*3)
    // The bridge, cheeks and eye sockets turn about the poll, independently
    // of the shoulders. At profile the far eye passes behind the bridge.
    const ridge=new Path2D()
    ridge.moveTo(-12,3)
    ridge.quadraticCurveTo(-13,-12,0,-10)
    ridge.quadraticCurveTo(11,-10,12,2)
    ridge.lineTo(nx+6,ny+3)
    ridge.quadraticCurveTo(nx,ny+10,nx-6,ny+4)
    ridge.closePath()
    if(f>-.66)ink(ridge,black)
    oval(0,1,11.9,11,black)
    oval(-1,-1,10.2,9.3,brown)
    if(f>-.66)ink('M-10 -2L'+(nx-5)+' '+ny+'L'+(nx+5)+' '+(ny-1)+'L8 -5Z',brown)
    if(f>-.66)ink('M-10 -5L2 -7L'+(nx-3)+' '+(ny-2)+'L'+(nx-5)+' '+(ny-4)+'L-5 3L-10 2Z',shine)
    if(f>-.68){
      oval(nx,ny,6.6,5.2,black)
      oval(nx-.5,ny-1.3,6,3.6,'#423239')
      ink('M'+(nx-4)+' '+(ny+3)+'q5 2 8 -.4l-4 2Z','#997363')
      for(const side of [-1,1]){
        oval(nx+side*3.7,ny-1.7,1.48,1.07,'#15121b')
        if(f-side*s*.93<.19)continue
        const x=s*6.5+side*f*7.8,y=f*3.2-side*s*1.5+down*1.5
        c.save();c.translate(x,y)
        ink('M-3 -.7Q0 -5 3 -1Q0 -2 -3 -.7',shine)
        ink('M-3 0Q-.7 -3.4 3 0L.2 2.3Z','#12121b')
        oval(0,0,1.86,1.28,'#ebb660');oval(.1,0,1.55,.62,'#17111d')
        oval(-.64,-.58,.48,.43,'#fffae8')
        c.restore()
      }
    }
    if(f<-.45){
      c.globalAlpha=clamp((-f-.45)*3.6)
      ink('M-13 -3Q-13 -9 0 -8Q14 -8 12 3L8 7L5 6L1 10L-6 7L-11 8Z','#e6cfad')
      ink('M-12 -4L11 -6L8 2L4 1L1 5L-6 3L-8 4Z','#fff2ce')
      c.globalAlpha=1
    }
    c.translate(-s*2,-f*3-3)
    ink('M-12 -2Q-14 -9 -8 -9Q-6 -15 0 -12Q7 -14 10 -7L11 -3L5 -4L2 0L-2 -2L-5 0L-8 -3Z','#d9bfa3')
    ink('M-11 -3Q-11 -10 -7 -9Q-4 -14 2 -11Q8 -12 9 -6L3 -7L1 -4L-2 -6L-6 -4L-8 -6Z','#fff6d6')
  })
  // Flat hoof at the bottom of each tile. In flight the carpus folds
  // forward and the rear hock folds back, more sharply during a trot.
  const legs=sheet(24,2*(1+stages*2),34,48,(i,j,_c,ink,oval)=>{
    const s=sin(i*tau/24),f=cos(i*tau/24),front=j%2
    const frame=floor(j/2)-1,q=frame<0?0:(frame%stages+.5)/stages
    const flex=sin(q*PI)*(frame>=stages?9:6)
    const b=s*(front?1:-1)*(2+flex),h=8+f*flex*(front?1:-1)*.45
    const path='M-5 -14L5 -14L'+(b+3.1)+' '+(h-2)+'l-.15 4L2 18H-2L'+(b-2.4)+' '+(h+1)+'Z'
    ink(path,'#241e29')
    ink('M'+(b-1.7)+' '+h+'L'+(b-.23)+' '+h+'L-.7 16H-1.6Z','#9a7963')
    ink('M-7 -17H7L'+(b+3.3)+' '+(h-5)+'l-3 4l-2 -2l-2 1Z','#aea2a5')
    ink('M-7 -17H3L'+(b+.5)+' '+(h-8)+'l-2 3l-2 -1Z','#d8c3a8')
    ink('M-2.6 15H2.6L'+(3.8+1.8*s)+' 19.8L'+(-3.8+1.8*s)+' 19.8Z','#191923')
    oval(-.4,16,1.85,1,'#836b5f')
  })

  const collar=sheet(3,4,46,48,(i,j,c,ink)=>{
    const [hi,lit,mid,shade,low]=fleeces[j]
    c.scale(1-i*.12,1-i*.13)
    ink('M-17 -6Q-15 -19 -4 -17Q6 -22 12 -12Q21 -7 16 4Q19 13 12 13L9 18L6 16L1 20L-4 16Q-10 19 -12 12Q-21 9 -17 -6',low)
    ink('M-17 -6Q-15 -19 -4 -17Q6 -22 12 -12Q19 -8 15 3Q15 12 9 11L6 15L3 13L-2 17Q-19 15 -17 -6',shade)
    ink('M-18 -5Q-16 -19 -5 -17Q6 -22 12 -12L14 -5L10 -6Q9 2 5 5L2 4Q-4 14 -11 11L-10 8Q-19 8 -18 -5',mid)
    ink('M-18 -4Q-16 -20 -6 -17Q5 -23 13 -12L6 -13L3 -9L0 -11Q-7 -11 -7 -3L-11 -4L-14 1Z',lit)
    ink('M-16 -9Q-11 -20 -5 -17Q6 -23 11 -13Q6 -17 2 -15L0 -16L-4 -13Q-10 -16 -16 -9',hi)
  })
  const contact=sheet(1,1,16,6,(_i,_j,_c,_ink,oval)=>oval(0,0,5.6,1.7,'rgba(10,27,37,.68)'))
  return {body,head,legs,twitch,bite,collar,contact}
}
export function shadows(ctx:CanvasRenderingContext2D,list:Sheep[]){
  // Cast each leg from its actual footprint. One fill keeps overlapping
  // silhouettes from compounding into a black patch at the entrance.
  ctx.beginPath()
  function blob(x:number,y:number,r:number,h:number){
    ctx.moveTo(x+r,y);ctx.ellipse(x,y,r,h,0,0,tau)
  }
  function band(x:number,y:number,X:number,Y:number,r:number,R:number){
    let u=X-x,v=Y-y,m=1/(sqrt(u*u+v*v)||1)
    u*=m;v*=m
    ctx.moveTo(x+v*r,y-u*r);ctx.lineTo(X+v*R,Y-u*R)
    ctx.lineTo(X-v*R,Y+u*R);ctx.lineTo(x-v*r,y+u*r);ctx.closePath()
  }
  for(const p of list){
    const {X,Y,k,fx,fy,headX,headY,down,bob}=p
    ctx.save();ctx.translate(X,Y);ctx.scale(k,k)
    for(const f of p.feet)band(f.ox+1.23*f.h,f.oy+.34*f.h,f.rx+38,f.ry+10,2.2,5)
    const x=(42-bob)*1.23,y=(42-bob)*.34
    // Project the long axis of the fleece onto the sunlit turf.
    blob(x-19*fx,y-12*fy,30,17)
    blob(x,y,31,19)
    blob(x+19*fx,y+12*fy,30,17)
    const h=65-44*down-bob
    const u=headX+h*1.23,v=headY+h*1.34
    band(x+fx*22,y+fy*13,u,v,16,10);blob(u,v,14,9)
    ctx.restore()
  }
  ctx.fillStyle='rgba(9,34,42,.56)';ctx.fill()
}
type Brushes=ReturnType<typeof sprites>
export function animal(ctx:CanvasRenderingContext2D,p:Sheep,sprites:Brushes,z:number,offset:number,top=0){
  const {X,Y,k,theta,headX,headY,face,down,feet,bob,coat,fy,fx}=p
  const scale=z*k,left=z*(X+offset),base=z*(Y+top)
  ctx.save();ctx.setTransform(scale,0,0,scale,left,base)
  for(const f of feet)if(f.h<2)sprites.contact(0,0,f.ox+1,f.oy,1)
  for(const f of feet){
    const bx=f.ox,by=f.oy-f.h,dx=f.rx-bx,dy=by-f.ry+35-bob
    // The top follows the hip. Pin the bottom of the drawing to the
    // footprint, even when a turn changes the distance between them.
    ctx.setTransform(scale,0,-scale*dx/35,scale*dy/35,left+scale*bx,base+scale*by)
    sprites.legs(view(f.direction,24),f.tile,0,-19.8,1)
  }
  ctx.setTransform(scale,0,0,scale,left,base)
  const i=view(theta),j=view(face)
  function back(){
    sprites.body(i%36,2*coat+floor(i/36),0,-43+bob,1)
  }
  function neck(){
    const u=25*fx,v=16*fy-46+bob
    sprites.collar(0,coat,mix(u,headX,.23),mix(v,headY,.23),1.13)
    sprites.collar(1,coat,mix(u,headX,.62),mix(v,headY,.62),1)
    sprites.collar(2,coat,headX,headY,.88)
  }
  function muzzle(){
    sprites.head(j%36,2*round(clamp(down)*6)+floor(j/36),headX,headY,1.14)
    sprites.twitch(j%36,2*p.flick+floor(j/36),headX,headY,1.14)
    if(p.eat>.9&&cos(face)>-.52)
      sprites.bite((view(face,24)+8)%24,view(p.jaw,8),headX+12*sin(face),headY+23+3*cos(face),1)
    if(p.booked>.5){
      ctx.save()
      ctx.translate(headX+22*sin(face),headY+13+sin(p.jaw))
      ctx.fillStyle='#abc940'
      ctx.fill(new Path2D('M0 0Q3 10 -5 22Q0 11 -3 0M1 0Q10 7 8 24L2 5L1 18L-1 1L14 -4L4 2Z'))
      ctx.fillStyle='#ebec79'
      ctx.fill(new Path2D('M2 0Q5 16 0 22Q3 14 1 0M0 0Q-3 10 -9 12Q-3 8 -1 0'))
      ctx.restore()
    }
  }

  if(fy<-.45 && cos(face)<0){neck();muzzle();back()}
  else if(fy<.1){neck();back();muzzle()}
  else {back();neck();muzzle()}
  ctx.restore()
}
