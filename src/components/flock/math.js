export const tau=Math.PI*2, clamp=x=>Math.min(1,Math.max(0,x)), mix=(a,b,t)=>a+(b-a)*t
export const smooth=t=>t*t*(3-2*t), ease=(a,b,t)=>smooth(clamp((t-a)/(b-a)))
export const delta=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))
export function randomStream(seed){
  return ()=> (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296
}
