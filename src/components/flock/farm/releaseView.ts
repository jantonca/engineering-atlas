import {ease,mix} from '../math.ts'
import {frame,pan,label,personFrame} from './camera.ts'
import {next,old,total,unasked,type Release} from './release.ts'
import {local,farms,firstFarm,valley} from './valley.ts'
import type {Label,Shot} from './view.ts'
import {project} from './map.ts'
import {request} from '../story.ts'

export function releaseView(m:Release,small:boolean){
  const {i,p,trials,real}=m
  const labels:Label[]=[]
  const say=(text:string)=>labels.push(label(small?.5:.029,small&&i===3?.044:.079,text))
  const timber=(text:string)=>labels.push(label(small?.5:.88,small?.908:.118,text,'timber'))
  if(i===0){
    const view=frame(small,pan(small?[-10,1,13]:[-9.5,2,26],small?[-16,1,17]:[-16,1,30],ease(.24,.78,p)),[-11,-1.24],p>.59?personFrame.stare+Math.round(4*ease(.59,.79,p)):Math.round(4*ease(0,.16,p)),labels)
    say(p<.57?request:'Low Meadow')
    timber('Test farm')
    return view
  }
  if(i===2||real){
    const shot:Shot=i===2?pan(small?[-6,2,32]:[-5,1,56],small?[-10.35,1.6,11.2]:[-10,.62,22],ease(0,.41,p)):
      pan(small?[-3,0,28]:[0,0,47],small?[-6.3,-3.3,9.7]:[-5.56,-3,18],ease(.58,.882,p))
    const view=frame(small,shot,[-8.25,-1.75],0,labels)
    if(i===2){
      const [x,y]=project(...view.person,1.52)
      labels.push(label((x-.53-view.left)/view.width,(y-view.top)/view.height,'Done.','reply done'))
      if(p>.45)say('Still in Home Field')
      timber('Test farm')
    }else{
      say('One real farm · New prompt')
      if(p>.81){
        const [x,y]=project(-5.49,-2.6,1.23)
        labels.push(label((x-view.left)/view.width,(y-view.top)/view.height,'Switch back to old prompt','place restore'))
      }
    }
    return view
  }
  const flying=i===1
  const rise=ease(.01,.555,p)
  const wide=small?83:300
  const settle=i===4?ease(.295,.55,p):0
  const first=small?17:30
  const width=flying?first*((small?114:wide)/first)**rise-(small?31*ease(.556,.72,p):0):
    mix(i===3&&small?73:wide,small?38:58,settle)
  const height=width/(small?390/554:2.48)
  const entry=farms[firstFarm]
  const [a,b]=project(-16,1)
  let x=0,y=5
  if(flying){
    x=mix(entry[0]+a,small?-94:-64,ease(0,.455,p))
    x=mix(x,small?82:0,ease(.415,small?.782:.575,p))
    x=Math.max(x,-(valley.w-width)*.465)
    y=mix(entry[1]+b,4,rise)
  }else if(i===3&&small){
    // Follow the three departures, pausing on each gate.
    x=farms[unasked[0]][0]-14;y=-30
    for(let j=1;j<unasked.length;j++){
      const t=ease(.452+j*.143,.544+j*.143,p)
      x=mix(x,farms[unasked[j]][0]-13,t)
      y=mix(y,farms[unasked[j]][1]-(j===1?6.8:0),t)
    }
  }else if(small)x=mix(-91,80,ease(0,.35,p))
  const cx=mix(x,farms[7][0],settle),cy=mix(y,farms[7][1],settle)
  const left=cx-width/2,top=cy-height/2
  const view=frame(small,[0,0,width],[0,0],0,labels)
  view.left=left;view.top=top
  if(flying){
    const pitch=trials.filter(t=>t.pitch).length
    say(m.focus>.5?`${trials.length-pitch} to the meadow · ${pitch} to the pitch`:`Same request · ${trials.length} test farms`)
  }else if(i===3){
    say(p<.205?`Old ${old.passed} of ${total}   ·   New ${next.passed} of ${total}`:
      p<.48?'“Move them.”   ·   Old prompt':'“Move them.”   ·   New prompt')
    const asking=trials.filter(t=>t.ask).length
    const result=`${asking} of ${trials.length} ask`+(p<.77?' “Where to?”':' · No release')
    labels.push(label(.5,small?.959:.952,p<.205?'Example results':result,'place result'))
  }else if(p<.48)say(`After the fix · ${trials.length} of ${trials.length} ask first`)
  if(m.lights>.23)for(const [j,t] of trials.entries()){
    const [x,y]=local(j,1,-1.5,2),a=(x-left)/width,b=(y-top)/height
    if(t.ask&&a>.04&&a<.96&&b>(small?.096:.042)&&b<(small?.912:.967))labels.push(label(a,b,'?','query'))
  }
  return view
}
