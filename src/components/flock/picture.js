import {cue} from './story.js'
import {ease} from './math.js'
import {frame} from './scene.js'
import {sprites,shadows,animal} from './sheep.js'
import {gateLayer} from './gate.js'

export function picture(canvas,scene,match,assets,pages){
  const {W,H,margin}=scene
  const {land,fence,people,boxes}=assets
  const ctx=canvas.getContext('2d',{alpha:false})
  const sheepArt=sprites(ctx,pages)
  let z,offset,leaf,shade
  function size(width,height,ratio){
    const aspect=Math.max(W/H,Math.min((W+2*margin)/H,width/height))
    canvas.height=Math.min(Math.round(height*ratio),Math.round(H*1.5))
    canvas.width=Math.round(aspect*canvas.height)
    z=canvas.height/H
    offset=(canvas.width/z-W)/2
    leaf=gateLayer(ctx,scene,Math.max(z,1.25),false)
    shade=gateLayer(ctx,scene,Math.max(z,1.25),true)
  }
  function player(p,shadow=false){
    const [sx,sy,w,h,x,y,d]=boxes[(shadow?'s':'')+p.key]
    ctx.save()
    ctx.translate(p.X,p.Y)
    ctx.scale(p.k,p.k)
    if(shadow)ctx.globalAlpha=.56
    else if(p.rotation){ctx.translate(0,-14);ctx.rotate(p.rotation);ctx.translate(0,14)}
    ctx.drawImage(people,sx,sy,w,h,x,y,w/d,h/d)
    ctx.restore()
  }
  function draw(state){
    const {sheep,people:cast,angle,lamp}=frame(scene,match,state)
    // Move in for the tentative first bite, then pull back before the rush.
    const close=ease(cue.message+.3,cue.walk+.7,state.time)*(1-ease(cue.follow,cue.notice+.32,state.time))
    const zoom=1+(scene.phone ? .56:.72)*close
    const left=(offset-(zoom-1)*(scene.phone?108:365))/zoom
    const scale=z*zoom
    ctx.setTransform(scale,0,0,scale,left*scale,0)
    ctx.drawImage(land,-margin,0)
    shade(angle,lamp)
    for(const p of cast)player(p,true)
    shadows(ctx,sheep)
    const company=[...cast,...sheep].sort((a,b)=>a.depth-b.depth)
    function paint(p){
      if(p.role)player(p)
      else animal(ctx,p,sheepArt,scale,left)
    }
    const behind=p=>p.behind||p.role==='farmer'||p.role?.startsWith('fan')
    for(const p of company)if(behind(p))paint(p)
    ctx.drawImage(fence,-margin,0)
    leaf(angle,lamp)
    for(const p of company)if(!behind(p))paint(p)
  }
  return {draw,size}
}
