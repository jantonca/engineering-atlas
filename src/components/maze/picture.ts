import {projection,ring,ramp,length} from './maze.ts'
import {crop,fringe,husks} from './corn.ts'
import {sprite,shadow,walkers,keeper,pose} from './walkers.ts'
import {earth,sunlight} from './light.ts'
import {camera} from './insert.ts'
import {frame,clearExit,cue,walls,type Walker,type State} from './play.ts'
import type {Field} from './field.ts'
import type {Tiles} from './walkers.ts'
type Subject={
  x:number;y:number;s:number;depth:number
} & ({p:Walker}|{object:string}|{ear:{side:number;age:number;i:number}})

export function picture(canvas:HTMLCanvasElement,tall:boolean,art:Field&{cast:ImageBitmap},tiles:Tiles){
  const view=projection(tall)
  const {project,w,h}=view
  const ctx=canvas.getContext('2d',{alpha:false})!
  const put=sprite(ctx,art.cast,tiles)
  const walk=walkers(ctx,put)
  const rows=[...art.rows,...art.live].sort((a,b)=>a.y-b.y)
  let tx:number,ty:number,z:number,pitch:number,span:number
  function matrix(a=1,b=0,c=0,d=1,x=0,y=0){
    ctx.setTransform(z*a,z*b,z*c,z*d,tx+x*z,ty+y*z*pitch)
  }
  const ground=earth(art.live,h,art.colors)
  const plant=crop(ctx,art.sheet,matrix)
  function size(width:number,height:number,density:number){
    span=Math.max(tall?718:1610,Math.min(w,h*width/height))
    canvas.height=Math.round(Math.min(h*1.42,height*density))
    canvas.width=Math.round(canvas.height*span/h)
  }
  function* layers(state:State,staged=false){
    const waiting=state.turned&&state.clock!==undefined&&clearExit(state.clock)
    const scene=frame(state.time,state.turn,tall,state.clock,waiting)
    const {actors,t,cut,woman}=scene
    const {left,top,height,width,zoom,detail,keeperX,joy}=camera(view,span,state)
    z=canvas.height/h*zoom
    tx=-left*z
    // A higher view opens a little more ground between rows. Scale
    // distances on the ground, keeping vertical figures upright.
    pitch=1+(tall?.32:.68)*detail
    ty=-z*(top*pitch+height*.59*(pitch-1))
    // As we move in, drop the extra height used to keep the distant
    // silhouettes legible. All feet and stalks stay on their own roots.
    const scale=1-.51*detail
    matrix(1,0,0,pitch)
    const near=ramp(.12,.9,detail)
    if(near<1)ctx.drawImage(art.floor,0,0)
    if(near)ground(ctx,w,near,cut)
    // Let the broad wash of light take over from the separate stalks
    // only as the third wall fills the leading edge of the lane.
    const trail=ramp(walls[2][0]-27,walls[2][0]+48,cut)
    if(trail){
      ctx.save()
      ctx.beginPath()
      for(const [d,u] of [[-12,-150],[-12,150],[cut,150],[cut,-150]]){
        const p=project(d,u)
        ctx.lineTo(p.x,p.y)
      }
      ctx.closePath()
      ctx.clip()
      ctx.globalAlpha=trail
      ctx.drawImage(art.lane,0,0)
      ctx.restore()
    }
    if(staged)yield
    const cast:Subject[]=actors.filter(p=>t>=cue.close||p.map==='old').map(p=>{
      const {x,y,s}=project(p.d,p.u)
      const old=p.map==='old'
      // The lead walker has to clear the roots before his boots show.
      // Followers are walking on the straw in the opening he has made.
      const following=14*ramp(-16,22,p.d)
      const feet=old?76*scale:p.kind==='dad'?-17*p.kick:p.kind==='dog'?0:
        p.kind==='mum'?following:78*ramp(-16,45,p.d)*(1-detail)+following*detail
      const depth=y+s*feet
      const scout=p.kind==='scout'?1.14+(tall?.66:.13)*(ramp(8,9.45,t)-ramp(11.65,12.87,t)):1
      return {p,x,y,s:s*p.size*scale*scout*(old&&p.kind!=='scout'?.98:1),depth}
    })
    const lastWall=walls.at(-1)![1]
    for(let i=0;i<10;i++){
      const side=i%2?1:-1
      const d=lastWall-i*10,age=cut-d
      if(age< -53)continue
      const {x,y,s}=project(d,side*(62+8*Math.cos(i*5)))
      cast.push({x,y,s,depth:y+54,ear:{side,age,i}})
    }
    for(const a of cast){
      if(!('p' in a))continue
      matrix(a.s,0,0,a.s,a.x,a.y)
      shadow(ctx)
    }
    const gate=project(-39,0)
    const center=ring(0,0)
    const tower=project(center.d,center.u)
    cast.push({...gate,s:gate.s*scale,object:'gate',depth:gate.y+12},{...tower,object:'tower',depth:tower.y+68})
    cast.sort((a,b)=>a.depth-b.depth)
    function actor(a:Subject){
      matrix(a.s,0,0,a.s,a.x,a.y)
      if('ear' in a)fringe(ctx,put,a.ear.side,a.ear.age,a.ear.i)
      else if('object' in a)put(a.object)
      else {
        ctx.globalAlpha=t<cue.end?ramp(-135,-62,a.p.d):ramp(-825,-565,a.p.d)
        if(!a.p.id)ctx.globalAlpha*=ramp(cue.close,1.24,t)
        // His planted foot stays inside the wall until the leaves part.
        // Only the leading boot gets its own pass over the front row.
        if(a.p.kick){
          ctx.save()
          ctx.beginPath()
          ctx.rect(-80,-180,180,191-36*a.p.kick)
          ctx.clip()
          walk(a.p,t)
          ctx.restore()
        }else walk(a.p,t)
        ctx.globalAlpha=1
      }
    }
    let i=0,n=0
    for(const p of rows){
      while(i<cast.length&&cast[i].depth<p.y)actor(cast[i++])
      if('img' in p){
        matrix(1,0,0,pitch)
        ctx.drawImage(p.img,0,p.top,p.img.width/p.scale,p.img.height/p.scale)
        if(staged&&++n%5===0)yield
      }else if(p.x>left-130&&p.x<left+width+130&&p.y>top-70&&p.y<top+height+190){
        plant(p,t,cut,detail*(p.detail??0))
      }
    }
    while(i<cast.length)actor(cast[i++])
    // The toe clears the outer row a beat before the man.
    const toe=cast.find(a=>'p' in a&&a.p.kick>0)
    const boot=tall?5.05:5.17
    if(t>boot&&toe&&'p' in toe){
      const size=toe.s*(tall?1+.42*(1-ramp(5.37,5.67,t)):1)
      matrix(size,0,0,size,toe.x,toe.y)
      ctx.save()
      ctx.beginPath()
      ctx.rect(10,-25,68,36)
      ctx.clip()
      put(pose(toe.p),-49*(1-ramp(boot,tall?5.32:5.54,t)))
      ctx.restore()
    }
    if(detail>0&&t>4.5){
      matrix(1,0,0,pitch)
      husks(ctx,project,t,detail)
    }
    matrix(1,0,0,pitch)
    if(near){
      ctx.globalAlpha=near
      sunlight(ctx,w,h,art.colors)
      ctx.globalAlpha=1
    }
    if(near<1){
      ctx.globalAlpha=1-near
      ctx.drawImage(art.glow,0,0)
      ctx.globalAlpha=1
    }
    for(const [d,u] of [[.36,-50],[.49,-54],[.71,-48],[.84,43]]){
      if(cut<d*length+104)continue
      const {x,y,s}=project(d*length,u)
      matrix(u>0?-s:s,0,0,s,x,y)
      // Give passing walkers the patch of ground the crow was pecking.
      let space=90
      for(const a of cast){
        if('p' in a&&a.p.map==='new')space=Math.min(space,Math.hypot(x-a.x,y-a.y+40*a.s)/s)
      }
      ctx.globalAlpha=ramp(32,70,space)
      put('crow'+Number(Math.sin(t*4+u)>.44))
      ctx.globalAlpha=1
    }
    const k=(tall?.72:.87)*(1+joy*.14)
    matrix(k,0,0,k,keeperX,h*.946)
    keeper(ctx,put,woman,t)
  }
  return {size,layers,draw:(state:State)=>layers(state).next()}
}
