import {projection,ring,ramp,length} from './maze.js'
import {crop,fringe} from './corn.js'
import {sprite,shadow,walkers,keeper} from './walkers.js'
import {insert} from './insert.js'
import {frame,cue,walls} from './play.js'

export function picture(canvas,tall,art,tiles){
  const {project,w,h}=projection(tall)
  const ctx=canvas.getContext('2d',{alpha:false})
  const put=sprite(ctx,art.cast,tiles)
  const walk=walkers(ctx,put)
  const rows=art.rows.concat(art.live).sort((a,b)=>a.y-b.y)
  let tx,ty,z,span
  function matrix(a=1,b=0,c=0,d=1,x=0,y=0){
    ctx.setTransform(z*a,z*b,z*c,z*d,tx+x*z,ty+y*z)
  }
  const plant=crop(ctx,art.sheet,matrix)
  function size(width,height,density){
    span=Math.max(tall?718:1610,Math.min(w,h*width/height))
    canvas.height=Math.round(Math.min(h*1.42,height*density))
    canvas.width=Math.round(canvas.height*span/h)
  }
  function* layers(state,staged=false){
    const scene=frame(state.time,state.turn,tall)
    const {actors,t,cut,woman}=scene
    if(t>=cue.close&&t<cue.back){
      insert(ctx,art,put,walk,scene,canvas.width,canvas.height,tall)
      return
    }
    const pull=t<cue.close?0:1-ramp(cue.back,10.71,t)
    const zoom=(tall?2.25:2.65)**pull
    const focus=project(cut,0)
    z=canvas.height/h*zoom
    tx=Math.max(canvas.width-z*w,Math.min(0,canvas.width/2-z*(w/2+(focus.x-w/2)*pull)))
    ty=Math.min(0,canvas.height/2-z*(h/2+(focus.y-h*.56)*pull))
    matrix()
    ctx.drawImage(art.floor,0,0)
    if(cut>0){
      ctx.save()
      ctx.beginPath()
      for(const [d,u] of [[-12,-150],[-12,150],[cut,150],[cut,-150]]){
        const p=project(d,u)
        ctx.lineTo(p.x,p.y)
      }
      ctx.closePath()
      ctx.clip()
      ctx.drawImage(art.lane,0,0)
      ctx.restore()
    }
    if(staged)yield
    const cast=actors.filter(p=>t>=cue.close||p.map==='old').map(p=>{
      const {x,y,s}=project(p.d,p.u)
      const old=p.map==='old'
      // Sort newcomers by their feet under the lintel. Further along the
      // path, let their upper bodies show above the nearer standing row.
      const depth=y+s*(old?76:78*ramp(-16,45,p.d))
      return {p,x,y,s:s*p.size*(p.kind==='scout'?1.14:old?.98:1),depth}
    })
    const lastWall=walls.at(-1)[1]
    for(let i=0;i<10;i++){
      const side=i%2?1:-1
      const d=lastWall-i*10,age=cut-d
      if(age< -53)continue
      const {x,y,s}=project(d,side*(62+8*Math.cos(i*5)))
      cast.push({x,y,s,depth:y+54,ear:{side,age,i}})
    }
    for(const a of cast){
      if(!a.p)continue
      matrix(a.s,0,0,a.s,a.x,a.y)
      shadow(ctx)
    }
    const gate=project(-39,0)
    const center=ring(0,0)
    const tower=project(center.d,center.u)
    cast.push({...gate,object:'gate',depth:gate.y+12},{...tower,object:'tower',depth:tower.y+68})
    cast.sort((a,b)=>a.depth-b.depth)
    function actor(a){
      matrix(a.s,0,0,a.s,a.x,a.y)
      if(a.ear)fringe(ctx,put,a.ear.side,a.ear.age,a.ear.i)
      else if(a.object)put(a.object)
      else {
        ctx.globalAlpha=ramp(-825,-565,a.p.d)
        walk(a.p,t)
        ctx.globalAlpha=1
      }
    }
    let i=0,n=0
    for(const p of rows){
      while(i<cast.length&&cast[i].depth<p.y)actor(cast[i++])
      if(p.img){
        matrix()
        ctx.drawImage(p.img,0,p.top,p.img.width/p.scale,p.img.height/p.scale)
        if(staged&&++n%5===0)yield
      }else plant(p,t,cut)
    }
    while(i<cast.length)actor(cast[i++])
    matrix()
    ctx.drawImage(art.glow,0,0)
    for(const [d,u] of [[.36,-50],[.49,-54],[.71,-48],[.84,43]]){
      if(cut<d*length+104)continue
      const {x,y,s}=project(d*length,u)
      matrix(u>0?-s:s,0,0,s,x,y)
      put('crow'+Number(Math.sin(t*4+u)>.44))
    }
    const k=tall?.72:.87
    matrix(k,0,0,k,w/2+(tall?185:Math.min(span*.316,620)),h*.946)
    keeper(ctx,put,woman,t)
  }
  return {size,layers,draw:state=>layers(state).next()}
}
