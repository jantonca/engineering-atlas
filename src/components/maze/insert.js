import {ramp} from './maze.js'
import {pose,shadow} from './walkers.js'
import {stamp} from './corn.js'

// Low angle from the first bend. A dense outer row holds for an extra
// beat. The toe clears this row before the rest of the family emerges.
export function insert(ctx,art,put,walk,scene,w,h,tall){
  const {actors,t}=scene
  const zoom=tall?Math.min(w/257,h/361):Math.min(h/288,w/578)
  const follow=ramp(4.12,6.62,t)
  const left=w*(tall?.535:.623)-(133+(tall?188:158)*follow)*zoom
  const top=h*(tall?.735:.721)
  function reset(){ctx.setTransform(zoom,0,0,zoom,left,top)}
  function body(p){
    reset()
    ctx.translate(p.d,-p.u*.59+(p.kind==='dog'?24:0))
    ctx.scale(p.size,p.size)
  }
  ctx.setTransform(1,0,0,1,0,0)
  const back=Math.max(h/1200,w/1700)
  ctx.drawImage(art.close,(w-1800*back)*.5-follow*.044*w,(h-1200*back)*.52,1800*back,1200*back)
  reset()
  put('gate',-58,-14,1.23)
  function row(j){
    reset()
    for(let i=0;i<8;i++){
      const n=i*7+j*2.76
      const d=200+i*6.3+3*Math.cos(n)
      const delay=.06*Math.cos(n*4)+.037*i+.12*j
      const age=t-delay
      const shake=ramp(4,4.36,age)-ramp(4.6,5.24,age)
      const push=ramp(4.35,4.88,age)
      const snap=ramp(4.77,5.31,age)
      const settle=ramp(5.24,5.61,age)
      const dir=j===0||i%3===0?-1:1
      const a=Math.sin(n)*.19+.034*Math.sin(3*t+n)+.115*shake*Math.sin(23*t+n)+
        dir*(push*.33+snap*1.29+settle*.49+.1*Math.sin(settle*Math.PI))
      ctx.save()
      ctx.translate(d,j*23-44+Math.sin(n)*7)
      if(snap>0){
        stamp(ctx,'M-3 1L-3 -18L0 -8L4 -19L2 1Z','#9b4218')
        stamp(ctx,'M0 0L4 -19L2 0Z','#ffcd4d')
      }
      ctx.rotate(a)
      ctx.scale(.84-snap*.52,1+Math.cos(n)*.14-.59*snap)
      if((j+i)%3===0)put('ear'+(i%2),0,0,.79)
      else ctx.drawImage(art.sheet,(i+j)%8*122,(4+i%4)*246,122,246,-32,-144,64,149)
      ctx.restore()
    }
  }
  const family=actors.filter(p=>p.id===0)
  for(const p of family){body(p);shadow(ctx)}
  row(0)
  row(1)
  for(const p of [family[1],family[0],family[2]]){
    body(p)
    walk(p,t)
  }
  row(2)
  row(3)
  const dad=family[0]
  if(dad.kick){
    body(dad)
    ctx.save()
    ctx.beginPath()
    ctx.rect(15+26*(1-dad.kick),-32,69,41)
    ctx.clip()
    put(pose(dad))
    ctx.restore()
  }
  reset()
  // At the snap a few pieces of husk describe short ballistic arcs.
  for(let i=0;i<20;i++){
    const f=ramp(4.65+i%7*.14,5.85+i%7*.14,t)
    if(f===0||f===1)continue
    ctx.save()
    ctx.translate(215+f*(Math.sin(i*14)*89+36),-65+80*f-325*f*(1-f))
    ctx.rotate(i+f*5)
    ctx.scale(.74,.64)
    stamp(ctx,'M-2 0L-6 -11L2 -3L1 -7L10 9Z',i%2?'#ffda57':'#ffef9d')
    ctx.restore()
  }
  // A few leaves in the near bank frame the close shot.
  for(let i=-12;i<18;i++){
    ctx.save()
    ctx.translate(189+i*29,222+Math.sin(i)*16)
    ctx.rotate(.32*Math.sin(i)+.03*Math.sin(t*3+i))
    ctx.drawImage(art.sheet,Math.abs(i%8)*122,4*246,122,246,-45,-156,90,155)
    if(i%3===0)put('ear'+Math.abs(i%2),0,0,1)
    ctx.restore()
  }
}
