import {ease,mix} from '../math.ts'
import {frame,pan,label} from './camera.ts'
import {next,old,total,type Release} from './release.ts'
import {local,farms} from './valley.ts'
import type {Label,Shot} from './view.ts'
import {request} from '../story.ts'

export function releaseView(m:Release,small:boolean){
  const {i,p,trials,real}=m
  const labels:Label[]=[]
  const say=(text:string)=>labels.push(label(small?.5:.029,.079,text))
  const timber=(text:string)=>labels.push(label(small?.5:.88,small?.908:.118,text,'timber'))
  if(i===0){
    const view=frame(small,pan(small?[-10,1,13]:[-9.5,2,26],small?[-16,1,17]:[-16,1,30],ease(.24,.78,p)),[-11,-1.24],p>.59?17+Math.round(4*ease(.59,.79,p)):Math.round(4*ease(0,.16,p)),labels)
    say(p<.57?request:'Low Meadow')
    timber('Test farm')
    return view
  }
  if(i===2||real){
    const shot:Shot=i===2?pan(small?[-6,2,32]:[-5,1,56],small?[-8.32,2,12.54]:[-8,1,22],ease(0,.41,p)):
      pan(small?[-3,0,28]:[0,0,47],small?[-6.3,-3.3,9.7]:[-5.56,-3,18],ease(.58,.882,p))
    const view=frame(small,shot,[-8.25,-1.75],0,labels)
    if(i===2){
      labels.push(label(small?.74:.21,.226,'Done.','reply done'))
      if(p>.45)say('Still in Home Field')
      timber('Test farm')
    }else{
      say('One real farm · New prompt')
      if(p>.81)labels.push(label(small?.6:.78,small?.186:.215,'Switch back to old prompt','place'))
    }
    return view
  }
  const flying=i===1
  const rise=ease(.014,.563,p)
  const wide=small?83:268
  const settle=i===4?ease(.295,.55,p):0
  const width=flying?38*(wide/38)**rise:mix(wide,small?38:58,settle)
  const height=width/(small?390/554:2.48)
  const entry=farms[5]
  const progress=flying?ease(.225,.748,p):i===3?1-ease(.542,.924,p):ease(0,.35,p)
  const x=small?mix(-104,84,progress):flying?mix(entry[0]-4,0,rise):0
  const y=flying?mix(entry[1],3,rise):3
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
    labels.push(label(.5,.933,p<.205?'Example results':result,'place result'))
  }else if(p<.48)say(`After the fix · ${trials.length} of ${trials.length} ask first`)
  if(m.lights>.23)for(const [j,t] of trials.entries()){
    const [x,y]=local(j,1,-1.5,2),a=(x-left)/width,b=(y-top)/height
    if(t.ask&&a>.04&&a<.96&&b>.042&&b<.967)labels.push(label(a,b,'?','query'))
  }
  return view
}
