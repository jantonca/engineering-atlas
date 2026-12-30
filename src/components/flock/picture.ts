import {cue} from './story.ts'
import {ease} from './math.ts'
import {frame} from './scene.ts'
import {sprites,shadows,animal,closeUp} from './sheep.ts'
import {gateLayer} from './gate.ts'

import type {Match} from './pitch.ts'
import type {Field} from './field.ts'
import type {Actor} from './cast.ts'
import type {Sheep} from './scene.ts'
import type {State} from './story.ts'
import type {Sheets} from './sheep.ts'

type Assets={land:ImageBitmap,fence:ImageBitmap,detail?:ImageBitmap,people:ImageBitmap,boxes:Record<string,number[]>}
export function picture(canvas:HTMLCanvasElement,scene:Field,match:Match,assets:Assets,pages:Sheets){
  const {W,H,margin}=scene
  const {land,fence,detail,people,boxes}=assets
  const ctx=canvas.getContext('2d',{alpha:false})!
  const sheepArt=sprites(ctx,pages)
  let detailArt:ReturnType<typeof closeUp>
  let zoomLimit:number,z:number,offset:number,leaf:ReturnType<typeof gateLayer>,shade:ReturnType<typeof gateLayer>
  function size(width:number,height:number,ratio:number){
    const aspect=Math.max(scene.phone?970/H:2.22,Math.min((W+2*margin)/H,width/height))
    canvas.height=Math.min(Math.round(height*ratio),Math.round(H*1.5))
    canvas.width=Math.round(aspect*canvas.height)
    z=canvas.height/H
    const span=canvas.width/z
    offset=(span-W)/2
    // The lead sheep is about 49 drawing units across in portrait.
    zoomLimit=scene.phone?span/196:2.3
    detailArt=closeUp(ctx,Math.max(2,Math.min(3.65,z*zoomLimit)))
    leaf=gateLayer(ctx,scene,Math.max(1.25,Math.min(3,z*zoomLimit)),false)
    shade=gateLayer(ctx,scene,Math.max(z,1.25),true)
  }
  function player(p:Actor,shadow=false){
    const [sx,sy,w,h,x,y,d]=boxes[(shadow?'s':'')+p.key]
    ctx.save()
    ctx.translate(p.X,p.Y)
    ctx.scale(p.k,p.k)
    if(shadow)ctx.globalAlpha=.56
    else if(p.rotation){ctx.translate(0,-14);ctx.rotate(p.rotation);ctx.translate(0,14)}
    ctx.drawImage(people,sx,sy,w,h,x,y,w/d,h/d)
    ctx.restore()
  }
  function* layers(state:State,staged=false){
    const {sheep,people:cast,angle,lamp}=frame(scene,match,state)
    if(staged)yield
    // Move in for the tentative first bite, then pull back before the rush.
    const close=ease(cue.message+.3,cue.walk+.7,state.time)*(1-ease(cue.follow,cue.notice+.32,state.time))
    // Equal steps in time change the scale by equal proportions. Move the
    // chalk and the sheep together along a straight line to the centre.
    const zoom=zoomLimit**close
    const travel=(zoom-1)/(zoomLimit-1)
    const left=(offset+travel*(W/2-zoomLimit*(scene.phone?193:743)))/zoom
    const top=travel*(H/2-zoomLimit*(scene.phone?496:218))/zoom
    const scale=z*zoom
    ctx.setTransform(scale,0,0,scale,left*scale,top*scale)
    ctx.drawImage(land,-margin,0)
    if(detail&&close>0){
      const {x,y,w,h}=scene.detail
      ctx.globalAlpha=ease(0,.5,close)
      ctx.drawImage(detail,x,y,w,h)
      ctx.globalAlpha=1
    }
    if(staged)yield
    shade(angle,lamp)
    for(const p of cast)player(p,true)
    shadows(ctx,sheep)
    const company=[...cast,...sheep].sort((a,b)=>a.depth-b.depth)
    function paint(p:Actor|Sheep){
      if('role' in p)player(p)
      else {
        const x=p.X+left,y=p.Y+top
        if(x < -80||x>canvas.width/scale+80||y < -30||y>canvas.height/scale+110)return
        const large=close>.35&&scale*p.k>1.18&&(scene.phone||p.id===0)
        animal(ctx,p,large?detailArt:sheepArt,scale,left,top)
      }
    }
    const behind=(p:Actor|Sheep)=>'behind' in p?p.behind:p.role==='farmer'||p.role.startsWith('fan')
    if(staged)yield
    let n=0
    for(const p of company)if(behind(p)){
      paint(p)
      if(staged&&++n%10===0)yield
    }
    if(staged)yield
    ctx.drawImage(fence,-margin,0,W+2*margin,scene.phone?810:500)
    leaf(angle,lamp)
    if(staged)yield
    for(const p of company)if(!behind(p)){
      paint(p)
      if(staged&&++n%10===0)yield
    }
  }
  function draw(state:State){layers(state).next()}
  return {draw,size,layers}
}
