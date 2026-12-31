// Move the viewport in field coordinates. The same projected roots, paths
// and shadows stay registered throughout the approach and the pullback.
import {ramp, type projection} from './maze.ts'
import {cue,front,type State} from './play.ts'

type View=ReturnType<typeof projection>
const mix=(a:number,b:number,k:number)=>a+(b-a)*k
export function camera(view:View,span:number,{time:t,turn}:State){
  const {w,h,tall,project}=view
  const approach=ramp(cue.close,2.31,t)
  const retreat=ramp(cue.back-.47,10.71,t)
  const near=approach*(1-retreat)
  const joy=ramp(10.85,12.15,t)-ramp(12.56,13.55,t)
  const turnIn=ramp(0,.84,turn)
  const magnify=tall?Math.min(1.84,span/490):1.8
  const closeZoom=tall?7.65:7.05
  const zoom=closeZoom**near*(1+joy*(tall?.19:.13)+(magnify-1)*turnIn)
  const width=span/zoom,height=h/zoom
  const lead=project(front(t),0)
  // Interpolate the crop edges, so the subject stays in the moving frame.
  const pan=(1-1/closeZoom**approach)/(1-1/closeZoom)
  const follow=1-ramp(8.35,10.71,t)
  const eyeX=lead.x-(tall?0:width*.06)
  const eyeY=lead.y-(tall?11+7*(1-ramp(4.18,5.34,t)):25)-27*Math.sin(Math.PI*near)*approach
  const keeperX=w/2+(tall?185:Math.min(span*.316,620))
  const targetX=keeperX+(tall?155:Math.min(228,width*.223))-width*.5
  const closeX=mix(w/2,eyeX,pan*follow)
  const closeY=mix(h/2,eyeY,pan*follow)
  const cx=mix(closeX+(tall?28:0)*joy,targetX,turnIn)
  const cy=mix(closeY,h-height/2,Math.max(turnIn,joy))
  const left=Math.max(0,Math.min(w-width,cx-width/2))
  const top=Math.max(0,Math.min(h-height,cy-height/2))
  return {left,top,width,height,zoom,keeperX,joy,detail:ramp(1.4,6,zoom)*near}
}
