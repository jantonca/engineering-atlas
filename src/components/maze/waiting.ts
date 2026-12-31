import {assigned,oldRate} from './season.ts'
import {ramp} from './maze.ts'

export const critical=1.959964
export const point=(x:number)=>Math.round(x*10)/10
export const amount=(n:number)=>n.toLocaleString('en-US')
export const signed=(x:number)=>(x<0?'−':x>0?'+':'')+Math.abs(x).toFixed(1)
export function interval(n:number,old:number,fresh:number){
  const a=old/n,b=fresh/n,d=(b-a)*100
  const margin=100*critical*Math.sqrt((a*(1-a)+b*(1-b))/n)
  return {n,old,fresh,value:point(d),low:point(d-margin),high:point(d+margin)}
}
export type Reading=ReturnType<typeof interval>
export const range=(r:Reading)=>signed(r.low)+' to '+signed(r.high)
export const readings=[
  interval(40,22,31),interval(190,110,126),interval(375,226,232),
  interval(750,449,474),interval(1125,675,717),interval(assigned,900,960)
]
export const [noon,,,,,final]=readings
export const dates=['Saturday noon','Saturday evening','Sunday evening','Weekend two','Weekend three','Four weekends']
export function readingAt(t:number){
  const position=Math.min(5,t*5/.58)
  const i=Math.floor(position),a=readings[i],b=readings[i+1]||a
  const f=ramp(0,.55,position-i)
  const mix=(key:keyof Reading)=>a[key]+(b[key]-a[key])*f
  return {index:f===1?i+1:i,still:f===1||!f,low:mix('low'),high:mix('high'),value:mix('value'),position}
}
// Two independent proportions, normal approximation with separate variances.
// 0.841621 is the 80th percentile used for the planned power.
export function sampleSize(points:number){
  const p=oldRate/100,d=points/100,q=p+d
  return Math.ceil((critical+.841621)**2*(p*(1-p)+q*(1-q))/d**2)
}
export const planLift=(t:number,m:boolean)=>ramp(.47,.77,t)*(m?52:16)
export const lit=[5,8,11,13,14,15,17,18]
export const evening=(t:number)=>Math.max(0,Math.min(7,1+Math.floor((t-.224)/.102)))
