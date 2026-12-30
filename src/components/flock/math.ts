export const tau=Math.PI*2, clamp=(x:number)=>Math.min(1,Math.max(0,x)), mix=(a:number,b:number,t:number)=>a+(b-a)*t
export const smooth=(t:number)=>t*t*(3-2*t), ease=(a:number,b:number,t:number)=>smooth(clamp((t-a)/(b-a)))
export const delta=(a:number,b:number)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))
export function randomStream(seed:number){
  return ()=> (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296
}
