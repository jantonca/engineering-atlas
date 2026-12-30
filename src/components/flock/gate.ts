import type {Field} from './field.ts'
import {mix,tau} from './math.ts'
const {min,round,sin,cos}=Math
// Isolate the antialiasing of the thin rails from the drawing order of
// the flock. After the swing, the leaf and its shadow stay cached.
export function gateLayer(ctx:CanvasRenderingContext2D,scene:Field,z:number,shadow:boolean){
  const image=document.createElement('canvas')
  image.width=Math.ceil(660*z);image.height=Math.ceil(410*z)
  const surface=image.getContext('2d')!
  const [x,y]=scene.ground(scene.gap,0)
  const left=round((x-300)*z)/z,top=round((y-180)*z)/z
  let angle:number|undefined,lit:boolean|undefined
  return (a:number,lamp:boolean)=>{
    if(angle!==a||lit!==lamp){
      lit=lamp
      angle=a
      surface.setTransform(z,0,0,z,-left*z,-top*z)
      surface.clearRect(left,top,image.width/z,image.height/z)
      leaf(surface,scene,angle,shadow,lamp)
    }
    ctx.drawImage(image,left,top,image.width/z,image.height/z)
  }
}
function leaf(ctx:CanvasRenderingContext2D,scene:Field,a:number,shadow:boolean,lamp:boolean){
  function stroke(x:number,y:number,u:number,v:number,w:number,color:string){
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v)
    ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke()
  }
  function ellipse(x:number,y:number,w:number,h:number,color:string|CanvasGradient){
    ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,tau);ctx.fill()
  }
  const {ground,gap}=scene
  const G=(s:number,z:number)=>ground(gap-2*gap*cos(a)*s,2*gap*sin(a)*s,z)
  const [x,y,k]=G(0,0)
  function bar(s:number,h:number,b:number,d:number,w:number){
    const [u,v,m]=G(s,shadow?0:h),[U,V,n]=G(b,shadow?0:d)
    if(shadow)stroke(u+m*h,v+m*h*.29,U+n*d,V+n*d*.29,w*.72,'#122b30')
    else {
      stroke(u,v,U,V,w+2.7,'#9e331a');stroke(u,v-1,U,V-1,w,'#ff5707')
      stroke(u,v-w*.42,U,V-w*.42,1.7,'#ffb451')
    }
  }
  ctx.save();ctx.lineCap='round'
  if(shadow)ctx.globalAlpha=.48
  for(let i of [0,.5,1])bar(i,.1,i,1.47,i===.5?4:8)
  bar(0,.13,1,1.45,5)
  for(let h of [.15,.58,1,1.45])bar(0,h,1,h,h===.15||h>1?8:5)
  if(!shadow){
    if(lamp){
      const r=k/56
      const light=ctx.createRadialGradient(x+3*r,y-92*r,0,x+3*r,y-92*r,14*r)
      light.addColorStop(0,'#ffb632');light.addColorStop(.4,'#ff8f1666');light.addColorStop(1,'#ff971200')
      ellipse(x+3*r,y-92*r,14*r,14*r,light)
      ellipse(x+3*r,y-92*r,4.5*r,3.8*r,'#ffab19')
    }
    const [u,v]=G(.72,1.47),[m,n]=ground(gap-.36,-.79,1.49)
    stroke(x+12,y-k*1.18,m,n,9,'#1c2d36')
    stroke(u,v,u,v-10,10,'#293544')
    const f=min(.92,74/Math.hypot(u-m,v-10-n))
    const bx=mix(m,u,f),by=mix(n,v-10,f)
    stroke(m,n,u,v-10,14,'#182431')
    stroke(m,n,u,v-10,8,'#8e9da5')
    stroke(m,n-2,u,v-12,4,'#fffde1')
    stroke(m,n,bx,by,19,'#162232')
    stroke(m,n-2,bx,by-2,11,'#546679')
    stroke(m,n-4,bx,by-4,5,'#e4e9db')
    for(let [X,Y] of [[m,n],[u,v-10]]){
      ellipse(X,Y,7,7,'#152231');ellipse(X-1,Y-1,4,4,'#c4d1cb');ellipse(X,Y,2,2,'#33414c')
    }
  }
  ctx.restore()
}
