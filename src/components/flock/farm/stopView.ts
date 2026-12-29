import {type Stop,through,left,choices} from './stop.ts'
import {frame,pan,label} from './camera.ts'
import {project,box} from './map.ts'
import {ease} from '../math.ts'
import type {Shot,Label} from './view.ts'
import type {Point} from '../field.ts'

// Follow the return cable down the corner of the barn. After contact
// the refused call drops under gravity instead of reaching the motor.
export function lateCall(p:number){
  const [x,y]=project(...box,1.31)
  const a:Point=[x+.68,y-2.22],b:Point=[x+.68,y],end:Point=[x+.35,y]
  const fall=ease(.338,.478,p),t=ease(.012,.32,p)
  const tip:Point=[b[0]-.33*ease(.82,1,t)+.21*fall,a[1]+2.22*Math.min(1,t/.82)+1.26*fall*fall]
  return {a,b,end,tip}
}
export function stopView(state:Stop,small:boolean){
  const {i,p,run,q,message,press,showCount}=state
  const labels:Label[]=[]
  const person:Point=[4.93,-7.85]
  const road:Shot=small?[.07,-13.31,17.59]:[.8,-13.18,46.2]
  const near:Shot=small?[.89,-9.26,12.59]:[1.21,-9.3,20.5]
  const wall:Shot=small?[-5.14,-4.57,5.41]:[-5.28,-4.81,10.73]
  let camera=road,pose=0
  const say=(text:string)=>labels.push(label(small?.5:.029,.088,text))
  const screen=(text:string,kind='')=>labels.push(label(small?.5:.137,small?(i===2?.888:.872):.754,text,'handset '+kind))
  if(i<=1){
    pose=Math.round(4*(i===0?state.tap:ease(.23,press,p)))
    camera=pan(near,road,ease(.215,.505,p))
    const handset=()=>labels.push(label(small?.697:.824,small?.801:.76,message+'…\nStop','handset button-stop '+(state.tap>.52?'tapping':'')))
    if(i===0){
      camera=pan(camera,small?[2.95,-9.3,8.7]:[2.9,-9.87,14.6],ease(.48,.754,p))
      handset()
      if(p>=press)say('Text stopped')
    }else if(showCount){
      labels.push(label(small?.685:.676,small?.074:.18,through+' there','tally'),
        label(small?.292:.72,small?.919:.88,left+' here','tally near'))
    }else if(p<press)handset()
    else say(p<.415?'Stop sent':p<.729?'Clear the road':'Road clear')
  }
  if(i===2){
    camera=pan(wall,road,ease(.419,.615,p))
    person[0]=-7;person[1]=-1.56
    if(p<.52){
      say(p<.32?'Late call · Request ended':'Request ended · Refused')
      if(p<.456){
        const v=frame(small,camera,person)
        const [x,y]=lateCall(p).tip
        labels.push(label((x-v.left)/v.width-.015,(y-v.top)/v.height,'Open gate 2','place late'))
      }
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
