import {shower} from './shower'
import {stop} from './stop'
import {stopView} from './stopView'
import {release} from './release'
import {releaseView} from './releaseView'
import {trials} from './trials'
import {farmArt} from './extras'
import {image} from './play'
import valley from '../pasture/valley.webp?url'

export async function later(c:CanvasRenderingContext2D,kind:string){
  const art=await farmArt
  if(kind==='stop'){
    const draw=shower(c,art)
    return (i:number,p:number,small:boolean)=>{
      const state=stop(i,p),v=stopView(state,small)
      draw(state,v)
      return v
    }
  }
  const draw=trials(c,art,await image(valley))
  return (i:number,p:number,small:boolean)=>{
    const state=release(i,p),v=releaseView(state,small)
    draw(state,v)
    return v
  }
}
