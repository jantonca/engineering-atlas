import {count} from './rules.ts'
import {clamp,ease} from '../math.ts'

export const through=24
export const left=count-through
export const stopPrint=[.58,.884,.785,.745,.89]
export const choices=[`Bring ${through} back`,`Send ${left} over`]
export function stop(i:number,p:number){
  const run=i===3&&p>=.48?2:1
  const q=i===3?(run===1?p/.48:(p-.48)/.52):p
  const cut=(a:number)=>1-ease(0,.034,Math.abs(p-a))
  const flash=Math.max(i?cut(0):0,i<4?cut(1):0,i===3?cut(.48):0)
  const press=.301
  const text='Moving the flock to High Mea'
  const message=text.slice(0,Math.floor(text.length*clamp(p/press)))
  const signal=i===1?ease(press,.412,p):0
  const blocked=i===2&&p>.32
  const jammed=i===3&&run===1&&q>.56
  const rain=i===3?0:i===4?1-ease(.37,.72,p):1
  const home=i===4
  const arm=i===0?1:i===1?1-ease(.416,.539,p):i===2?0:i===3?
    ease(.08,.32,q)-(jammed?.25*ease(.56,.76,q):0):ease(.25,.384,p)
  const farArm=i===1?1-ease(.746,.818,p):arm
  const tap=i===0&&p>.23?Math.max(0,Math.cos(2*Math.PI*(p-press)/.149)):0
  const travel=i===0?p*(.94+.06*p):i===1?ease(0,.91,p):home?ease(.39,.85,p):0
  const split=i===1||i===2
  const showCount=i===1&&p>=.818
  return {i,p,q,run,flash,message,tap,press,signal,blocked,jammed,rain,arm,farArm,travel,split,showCount,home}
}
export type Stop=ReturnType<typeof stop>
