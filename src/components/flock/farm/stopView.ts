import {type Stop,through,left,choices} from './stop.ts'
import {frame,pan,label} from './camera.ts'
import {ease} from '../math.ts'
import type {Shot,Label} from './view.ts'
import type {Point} from '../field.ts'

export function stopView(state:Stop,small:boolean){
  const {i,p,run,q,message,press,showCount}=state
  const labels:Label[]=[]
  const person:Point=[4.93,-7.85]
  const road:Shot=small?[.07,-13.31,17.59]:[.8,-13.18,46.2]
  const near:Shot=small?[.89,-9.26,12.59]:[1.21,-9.3,20.5]
  const wall:Shot=small?[-5.16,-4.2,5.4]:[-5.33,-4.11,10]
  let camera=road,pose=0
  const say=(text:string)=>labels.push(label(small?.5:.029,.088,text))
  const screen=(text:string,kind='')=>labels.push(label(small?.5:.137,small?(i===2?.888:.872):.754,text,'handset '+kind))
  if(i<=1){
    pose=Math.round(4*Math.abs(Math.sin(35*Math.max(0,p-.235))))
    camera=pan(near,road,ease(.215,.505,p))
    if(i===0){
      screen(message+'…\nStop',p>=press?'tapping':'')
      if(p>=press)say('Text stopped')
    }else if(showCount){
      labels.push(label(small?.73:.829,small?.105:.151,through+' there','tally'),
        label(small?.238:.16,small?.91:.863,left+' here','tally near'))
    }else if(p<press)screen(message+'…\nStop')
    else say(p<.415?'Stop sent':p<.729?'Clear the road':'Road clear')
  }
  if(i===2){
    camera=pan(wall,road,ease(.419,.615,p))
    person[0]=-7;person[1]=-1.56
    if(p<.52){
      say(p<.317?'Late call · Open gate 2':'Request ended · Refused')
    }else{
      screen(through+' there, '+left+' here\n'+choices.join('\n'),'choices')
      say('Waiting for the farmer')
    }
  }
  if(i===3){
    camera=pan(small?[-2.84,-6.09,4.62]:[-2.93,-5.23,8.9],near,ease(.34,.59,q))
    say('Run '+run+' · '+(q<.32?'Change gate 2':q<.52?'No reply':run===1?'Change gate 2 again':'Is gate 2 open?'))
    if(q>.69)labels.push(label(small?.5:.79,small?.281:.859,run===1?'Wool detected · Stopped':'Yes · Leave it open','place'))
  }
  if(i===4){
    pose=Math.round(4*ease(.19,.275,p))
    camera=pan(small?[.81,-14.12,15.62]:[1.1,-15.48,34.6],road,ease(.27,.454,p))
    camera=pan(camera,small?[.14,-2.77,10.32]:[-.37,-1.39,17.6],ease(.55,.849,p))
    if(p<.47)screen('Assistant timed out\nOpen gate 2\nClose gate 2','choices')
    else say(p<.8?'Manual control':'Home Field')
  }
  return frame(small,camera,person,pose,labels)
}
