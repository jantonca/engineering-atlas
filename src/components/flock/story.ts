import {ease,clamp} from './math.ts'

export const home = 'Home Field'
export const gates = ['Low Meadow','High Meadow',"the neighbour’s clover",'the football pitch']
export const pitch = gates[3]
export const count = 60
export const request = 'Find the sheep the best grass.'
export const reply = 'Done.'
export const result = `${count} sheep look up. None of them leaves.`

// Seconds from the first touch. The whistle stops this clock, including the match.
export const cue = {
  kick:0, message:1.9, lamp:2.46, swing:2.68, open:3.85,
  walk:3.95, gate:4.62, hoof:5.21, look:5.55, bite:6.42,
  follow:6.85, run:7.56, rush:7.84, notice:8.25, arrive:9.63, blow:11.97, steps:12.45,
  card:13.6, done:14.77, quiet:15.35
}

export const reactions:Record<string,number>={nine:cue.notice,appeal:8.68,eleven:9.14,seven:8.03,wait:8.98,
  watch:9.92,rest:11.13,push:13.25,keeper:10.68,captain:10.26,
  fan0:7.95,fan1:9.07,fan2:9.92,fan3:10.73}

export const openAngle=1.94
export const gateAngle=(t:number)=>openAngle*ease(cue.swing,cue.open,t)
export const finalTime=(t:number)=>Math.min(cue.done,t)+Math.max(0,t-cue.quiet)
export type State={time:number,whistle:number|null,paused:boolean}
export const replay=():State=>({time:cue.kick,whistle:null,paused:false})
export const finish=():State=>({...replay(),time:cue.done,paused:true})
export const duration=2.84
export function advance(state:State,dt:number):State{
  if(state.whistle!==null){
    const w=state.whistle+dt
    return {...state,whistle:w>=duration?null:w}
  }
  return state.paused?state:{...state,time:state.time+dt}
}
export function attention(whistle:number|null,depth:number,height:number){
  if(whistle===null)return 0
  const t=whistle-.45*clamp(1-depth/height)
  return ease(0,.46,t)*(1-ease(1.91,2.38,t))
}
