import {firstFarm} from './valley.ts'
import {ease} from '../math.ts'
export const tasks=40, repeats=5, unclear=4*repeats, total=tasks*repeats
function score(ask:number,other:number){
  const passed=ask+other
  return {ask,other,passed,percent:100*passed/total}
}
export const unasked=[4,8,12]
export const old=score(unclear,166),next=score(unclear-unasked.length,175)
export const streak=Math.round(100*.9**repeats)
export const mistake=14
export const releasePrint=[.892,.87,.673,.88,.91]
export function release(i:number,p:number){
  const cut=(a:number)=>1-ease(0,.033,Math.abs(p-a))
  const flash=Math.max(i>1?cut(0):0,i&&i<4?cut(1):0,i===4?cut(.55):0)
  const real=i===4&&p>=.55
  const trials=Array.from({length:unclear},(_,id)=>{
    const delay=((id*13)%unclear)*.007
    if(i===1||i===0){
      const pitch=i===1&&id===mistake
      const travel=i===0?(id?0:ease(.12,.79,p)):id===firstFarm?1:ease(.29+delay,.57+delay,p)
      return {ask:false,pitch,travel,shine:pitch?ease(.743,.852,p):0}
    }
    const order=unasked.indexOf(id)
    const leaves=i===3&&order>=0
    const at=.477+.143*order
    const shine=leaves?ease(at,at+.046,p)*(1-.26*ease(at+.137,at+.202,p)):0
    const ask=i===4||i===3&&p>.2&&(!leaves||p<.48)
    return {ask,pitch:false,shine,travel:leaves?ease(at,at+.14,p):0}
  })
  return {i,p,flash,real,trials,focus:i===1?ease(.74,.853,p):0,
    lights:i===4?1-ease(.32,.534,p):1}
}
export type Release=ReturnType<typeof release>
