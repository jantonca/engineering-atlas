import {ramp} from './maze.js'
const {sin,cos,PI:pi}=Math
const ink='#24202d'
export function flags(ctx){
function ellipse(x,y,w,h,c){
  ctx.fillStyle=c
  ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,2*pi);ctx.fill()
}
function segment(x,y,a,b,c,width){
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b)
  ctx.lineWidth=width;ctx.strokeStyle=c;ctx.stroke()
}
function shape(c,...pts){
  ctx.beginPath()
  for(let i=0;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1])
  ctx.closePath()
  ctx.fillStyle=c;ctx.fill()
}

function flag(a,t,x,y,aim){
  const {p,phase,pace}=a
  const fresh=p.map==='new'
  const lag=sin(pi*(phase-.24))
  // Raise the pole after clearing the lintel.
  const gate=fresh?1-ramp(-6,36,a.d):0
  const tilt=(p.kind==='scout'?-.41:p.kind==='dad'?(a.d>400?-.22:-.06):.012)+.034*lag*pace+aim*.31-.26*gate
  const h=(p.kind==='dad'?112:127)-55*gate
  const xx=x+h*sin(tilt),yy=y-h*cos(tilt)+1.5*lag*pace
  segment(x-17*sin(tilt),y+17,xx,yy,ink,2.7)
  segment(x+.6,y,xx+.6,yy,'#ffbf67',.95)
  ellipse(xx,yy-1,2.1,2.1,ink)
  ctx.save()
  ctx.translate(xx,yy)
  ctx.rotate(aim*.18)
  const w=sin(t*5-p.id+.25*lag)
  const end=3*w-3*lag*pace
  const n=fresh?1:.9
  ctx.scale(n*(1+.037*w),n)
  function cloth(c,h){
    ctx.beginPath();ctx.moveTo(0,0)
    ctx.bezierCurveTo(16,-6-w*2,26,7+w*3,50,fresh?end:14+end)
    if(fresh){
      ctx.lineTo(36,12+end*.68);ctx.lineTo(51,25+end)
      ctx.bezierCurveTo(31,31+w*3,14,19-w*3,0,h)
    }else ctx.quadraticCurveTo(20,21-w*3,0,h)
    ctx.closePath();ctx.fillStyle=c;ctx.fill()
  }
  cloth(fresh?'#0b585c':'#44152d',28)
  ctx.translate(0,-2)
  cloth(fresh?'#28cbb8':'#92154d',26)
  if(fresh){
    shape('#00a69d',0,0,18,0,16,23,0,26)
    shape('#007f82',16,23,25,16+w*2,42,25+end)
    ctx.beginPath();ctx.moveTo(1,1);ctx.bezierCurveTo(16,-5-w*2,26,8+w*3,49,end+1)
    ctx.strokeStyle='#c7f8d6';ctx.lineWidth=2.2;ctx.stroke()
  }else{
    shape('#ba2b57',0,0,24,4,49,14+end,19,11)
    segment(1,0,16,1,'#eb8164',1.6)
  }
  ctx.restore()
}
return flag
}
