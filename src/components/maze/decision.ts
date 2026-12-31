import {gain} from './season.ts'
import {final,interval,type Reading} from './waiting.ts'
export const examples=[interval(1500,900,1005),interval(15000,9000,9045),final]
export const tiny=interval(300000,180000,181500)
export function decision({low,high}:Reading){
  return low>=gain?'Ship':high<gain?'Keep the old map':'Open'
}
export const teenagers=interval(48,25,35)
export const slices=20
export const atLeastOne=1-.95**slices
export const exampleAt=(t:number)=>Math.min(2,Math.floor(t*3.35))
export const release=(t:number)=>t<.41?0:t<.58?1:t<.74?5:10
