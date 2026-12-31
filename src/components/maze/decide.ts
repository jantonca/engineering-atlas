import type {Stage} from './stage.ts'
import {dot} from './timber.ts'
import {meadow,measure,layout} from './rope.ts'
import {exampleAt} from './decision.ts'
import {beds} from './crops.ts'
import {slice} from './slices.ts'
import {whole} from './rollout.ts'

function close(s:Stage,i:number){
  const {c,m,beat,act,t}=s
  meadow(s,true)
  const {pole}=layout('decide',i,t,m)
  const walk=beat(.045,.61),step=Math.sin(walk*21)
  const u=i===0?pole+(m?178:442)*(1-walk):m?287:815
  const k=m?.34:.45
  if(i===0){
    if(walk<.76)act(step>0?'stride':'pace',u,214-Math.abs(step)*4,k)
    else{
      dot(c,'#39284255',u-38,214,64,6)
      s.prop('survey'+Math.round(4*beat(.44,.83)),u,214,k)
    }
  }else{
    if(i===2){
      beds(s,s.left,120,s.right-s.left,95,.73,beat(.05,.64))
    }
    s.host(u,179,k,.15,i===2?beat(.11,.4):0)
  }
  if(i===1){
    for(let j=0;j<3;j++)dot(c,j===exampleAt(t)?'#fffad3':'#623948',s.w*.5+22*(j-1),97,5)
  }
  measure(s,'decide',i)
}
export function decide(s:Stage,i:number){
  if(i<3)close(s,i)
  else if(i===3)slice(s)
  else whole(s)
}
