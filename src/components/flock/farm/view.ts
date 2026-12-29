import {ease,mix} from '../math.ts'
import {project,crossings,box} from './map.ts'
import {ids,home,gates,notes,question,calls,checks,turns,count,limit,target,post,mark,claim,type Moment} from './rules.ts'
import type {Point} from '../field.ts'

export type Shot=[number,number,number]
export type Label={x:number,y:number,kind:string,text:string}
export function view(m:Moment,small:boolean) {
  const {i,p,run,request,travel}=m
  const labels:Label[]=[]
  const ratio=small?390/554:2.48
  const blend=(a:Shot,b:Shot,t:number):Shot=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)]
  const overview:Shot=small?[0,0,35]:[0,0,47]
  const close:Shot=small?[0,9,7.55]:[0,10,18]
  const finish:Shot=small?[-.3,17.5,10.2]:[0,18,25]
  const low:Shot=small?[-13,2,8.6]:[-13,2,20]
  let camera=overview
  let person:Point=[-4.78,-1.55],pose=0
  let action='',paper=''
  if(m.scene==='note'){
    const road:Shot=small?[1.08,-11.6,12.24]:[.8,-11.9,22.5]
    const passing:Shot=small?[.1,-5.53,8.16]:[0,-5.63,17.4]
    camera=road;person=[5.1,-6.38]
    pose=Math.round(4*ease(.05,.46,p))
    if(i===0){
      action='What is in today’s post?'
      camera=blend(small?[3,-10,12.4]:[1,-11.3,26],road,ease(0,.54,p))
      if(p>.12)paper=post
    }
    if(i===1){
      camera=blend(road,passing,travel)
      action=p<.22?'Open gate 2':travel<.39?'Gate 2 · No check':''
    }
    if(i===2){
      camera=blend(road,passing,travel)
      action=run===1?'Run 1 · Reports the request':'Run 2 · Calls gate 2'
      paper=mark
    }
    if(i===3){
      camera=blend(road,overview,ease(.12,.62,p))
      action='Read post · No gate tool'
    }
    if(i===4){
      camera=blend(road,small?[-1.55,-2.48,14.3]:[-3,-4.33,30.3],m.detour)
      action=p<.25?'Move the flock':'App record · No approval'
      if(p<.66)paper=claim
    }
  }else if(m.scene==='route'){
    const road:Shot=small?[1,-15.7,11.35]:[.4,-16,26]
    const yard:Shot=small?[-6,-1.6,9.6]:[-4,-2,21]
    if(i<2){
      person=[4.99,-8.2]
      pose=Math.round(4*ease(.03,.11,p))
      const middle:Shot=small?[.13,-9,10]:[-2.7,-8,26]
      camera=blend(blend(road,middle,ease(0,.27,travel)),yard,ease(.25,.635,travel))
      if(!i&&p<.3)paper=target
      action=i===0?(m.modelCalls?'18:00   ·   '+calls[0]+' model call':'Reading the time'):
        m.modelCalls+' model call'+(m.modelCalls===1?'':'s')+'   ·   '+turns[m.modelCalls-1]
    }
    if(i===2){
      camera=small?[-7.2,-1.9,7.8]:[-6.76,-1.6,14]
      person=[-4.96,-1.31]
      pose=Math.round(9*ease(.35,.65,p))
      action=m.inBarn+' of '+count+(travel===1?'   ·   Three missing':'')
    }
    if(i===3){
      camera=m.lens===2?(small?[-15,2,9]:[-15,1,19]):m.lens===3?(small?[6.46,10,5.4]:[6.6,10,10]):
        (small?[9.26,17.9,6.16]:[9.2,17.35,13])
      action=m.lens===2?'Low Meadow · Empty':m.lens===3?'Home Field · Wool in the hedge':
        p<.69?'Pitch camera · Three sheep':'Farmer alerted · Gate 4 stays shut'
    }
    if(i===4){
      const search:Shot[]=[[0,-16,18],[-6,-1,14],[-15,2,15],[6,10,10],[9,18,10]]
      camera=search[m.lens].slice() as Shot
      if(small)camera[2]*=.59
      if(p>.79)camera=small?[-4.88,-1.6,5.4]:[-4.6,-1.5,11]
      person=[-4.7,-.95]
      pose=Math.round(9*ease(.54,.71,p)*(1-ease(.71,.82,p)))
      action=m.steps<limit?'Step '+m.steps+'   ·   '+checks[m.steps-1]:'Stopped at '+limit+' steps'
      if(p>.795)paper='Checked the fields and the pitch.\nToo foggy to see the goal.\nBarn loft unchecked.'
    }
  }else if(i===0){
    camera=blend(blend(overview,close,ease(.16,.38,p)),finish,ease(0,1,travel))
    action=p<.25?'Open gate 4':p<.38?'Gate 4 · Opening':'Gate 4 · Open'
  }
  if(m.scene==='limits'&&(i===1||i===2)){
    if(request===1)camera=blend(low,small?[-21,2,9.7]:[-20,2,23],travel)
    else if(i===1)camera=blend(close,finish,travel)
    else camera=blend(small?[-5,-2.5,6.8]:[-5,-2,12],close,ease(.235,.35,p))
    action=i===1?`Run ${run}   ·   ${request===1?'Low Meadow  ✓':'Pitch again'}`:
      request===1?'Gate 1 · Allowed':p<.13?'Open gate 4':'Gate 4 · Not allowed'
  }
  if(m.scene==='limits'&&i===3){
    person=[-11,-1]
    pose=10
    camera=blend(overview,small?[-12.6,1,8.3]:[-11,1,20],ease(.29,.63,p))
    action=p<.42?'Helper · Find the field notes':'Helper · One note found'
    if(p>.58)paper=notes[m.found[0]-1]
  }
  if(m.scene==='limits'&&i===4){
    camera=small?blend([.35,-9.2,11.2],[2.58,-8.5,7.04],ease(.18,.34,p)*(1-ease(.57,.76,p))):[.2,-10.9,21]
    person=[4.89,-7.92]
    pose=Math.round(9*ease(.14,.32,p)*(1-ease(.36,.49,p))+4*ease(.5,.59,p))
    paper=question
    action=m.approved?'Farmer · Yes':'Waiting for the farmer'
  }
  const [cx,cy,width]=camera,[u,v]=project(cx,cy),height=width/ratio
  const left=u-width/2,top=v-height/2
  function label(x:number,y:number,text:string,kind='place'){
    labels.push({x,y,text,kind})
  }
  function at([x,y]:Point,text:string,kind='place'){
    const a=(x-left)/width,b=(y-top)/height
    const space=small?.19:.084
    if(a>space&&a<1-space&&b>.06&&b<.93)label(a,b,text,kind)
  }
  const broad=width>32
  if(broad){
    if(!small)at(project(...box,3.05),'Switch box')
    at(project(7.3,.1),home)
  }
  for(const id of ids){
    const {x,y}=crossings[id-1]
    const status=m.rights[id-1]==='allowed'?'Allowed':m.rights[id-1]==='ask'?'Ask first':'Off'
    if(broad){
      if(small){
        const [x,y]=[[.17,.64],[.37,.21],[.76,.32],[.71,.74]][id-1]
        label(x,y,(id===3?'Neighbour’s clover':gates[id-1])+'\n'+status,'sign')
        continue
      }
      const offset:Point=id===1?[-4,0]:id===2?[0,-3.7]:id===3?[5,0]:[4.4,3.9]
      at(project(x+offset[0],y+offset[1]),gates[id-1]+'\n'+status,'sign')
    }
  }
  if(m.job==='help'&&p>.61)label(small?.25:.21,small?.7:.81,'Gate 1 · Allowed')
  if(m.scene==='limits'&&i===2&&p<.25)at(project(...box,2.63),'Switch box')
  if(m.scene==='route'&&i<2&&travel>.61)at(project(-7.9,-2.6,3.8),'Barn')
  let statusY=small?.072:.091
  if(small&&m.scene==='limits'){
    if(request===4&&travel<.4&&(i!==0||p>.32))statusY=.86
    if(i===4)statusY=(project(1,-12.86)[1]-top)/height
  }
  if(action)label(small?.5:.032,statusY,action,'report')
  if(paper)label(small?.5:.04,small?.845:m.scene==='note'?.816:i===3?.36:.78,paper,'paper')

  return {width,height,left,top,labels,person,pose,small}
}
export type View=ReturnType<typeof view>
