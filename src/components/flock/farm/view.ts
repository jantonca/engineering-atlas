import {ease,mix} from '../math.ts'
import {project,crossings,box} from './map.ts'
import {ids,home,gates,notes,question,calls,checks,turns,count,limit,target,post,report,claim,log,searchResult,type Moment} from './rules.ts'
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
  const panel:Shot=small?[-5.36,-4,3.38]:[-5.59,-4.27,7.78]
  let camera=overview
  let person:Point=[-4.78,-1.55],pose=0
  let action='',paper='',style='paper'
  function label(x:number,y:number,text:string,kind='place'){
    labels.push({x,y,text,kind})
  }
  if(m.scene==='note'){
    const road:Shot=small?[1.08,-11.6,12.24]:[.8,-11.9,22.5]
    const passing:Shot=small?[.83,-5.56,8.74]:[.48,-5.6,16.25]
    camera=road;person=[4.46,-4.09]
    pose=Math.round(4*ease(.05,.46,p))
    if(i===0){
      action='What is in today’s post?'
      camera=blend(small?[3,-10,12.4]:[1,-11.3,26],road,ease(0,.54,p))
      paper=post
      style='paper letter'
    }
    if(i===1){
      camera=blend(road,passing,travel)
      pose=17+Math.round(4*ease(.36,.78,travel))
      action=p<.22?'Open gate 2':travel<.39?'Gate 2 · No check':''
    }
    if(i===2){
      camera=blend(road,passing,travel)
      action=run===1?'Run 1 · Report only':'Run 2 · Calls gate 2'
      if(run===1&&p>.106)label(small?.5:.79,small?.177:.21,'“'+report+'”','reply')
      paper=post;style='paper letter sleeve'
    }
    if(i===3){
      camera=blend(road,overview,ease(.12,.62,p))
      action='Read post · No gate tool'
    }
    if(i===4){
      if(p<.2){action='Move the flock';paper=claim}
      else if(p<.554){
        camera=panel;person=[-3.16,-1.84]
        action='Gate 2 · No answer today'
        paper=log;style='paper log'
      }else{
        camera=blend(road,small?[-1.12,-5.08,16.63]:[-3.4,-4.63,30.3],ease(.56,.81,p))
        action='Gate 2 stays shut'
      }
    }
  }else if(m.scene==='route'){
    const road:Shot=small?[1,-16.3,11.35]:[.4,-17.3,26]
    const yard:Shot=small?[-6,-1.6,9.6]:[-4,-2,21]
    if(i<2){
      person=[4.99,-8.2]
      pose=Math.round(4*ease(.03,.11,p))
      const middle:Shot=small?[.13,-9,10]:[-2.7,-8,26]
      camera=blend(blend(road,middle,ease(0,.27,travel)),yard,ease(.25,.59,travel))
      if(!i&&p<.3)paper=target
      action=i===0?(m.modelCalls?'18:00   ·   '+calls[0]+' model call':'Reading the time'):
        m.modelCalls+' model call'+(m.modelCalls===1?'':'s')+'   ·   '+turns[m.modelCalls-1]
    }
    if(i===2){
      camera=small?[-7.2,-1.9,7.8]:[-6.76,-1.6,14]
      person=[-4.96,-1.31]
      pose=p<.43?12+Math.round(1.5+1.5*Math.sin(p*35)):p<.72?Math.round(8*ease(.43,.66,p)):16
      action=m.inBarn+' of '+count+(travel===1?'   ·   Three missing':'')
    }
    if(i===3){
      camera=m.lens===2?(small?[-15,2,9]:[-15,1,19]):m.lens===3?(small?[6.46,10,5.4]:[6.6,10,10]):
        (small?[11.13,16.29,5.55]:[10.8,16.8,14.86])
      action=m.lens===2?'Low Meadow · Empty':m.lens===3?'Home Field · Wool in the hedge':
        p<.69?'Pitch camera · Three sheep':'Farmer alerted · Gate 4 stays shut'
    }
    if(i===4){
      const search:Shot[]=[[5.4,-16.65,10],[-6.45,-15.5,12],[-9.8,-2.77,12],[5,5,13],[-15,2,15],[-13,7,12],[5.3,9,10],[10,17,14]]
      camera=search[m.steps-1].slice() as Shot
      if(small)camera[2]*=.59
      const walk=ease(.79,1,p)
      person=[-4.97+2.6*walk,-.86+3.15*walk]
      if(p>.796){
        camera=small?[person[0]+.76,person[1]-.4,5.76]:[person[0]-.74,person[1]-.64,12.38]
        pose=22+Math.round(12*(walk*2.5%1))
        paper=searchResult
      }
      action=(m.steps<limit?'Step '+m.steps+' · '+checks[m.steps-1]:'Stopped at '+limit+' steps')+
        '   '+'●'.repeat(m.steps)+'○'.repeat(limit-m.steps)
    }
  }else if(i===0){
    camera=blend(blend(overview,close,ease(.16,.38,p)),finish,ease(0,1,travel))
    action=p<.25?'Open gate 4':p<.38?'Gate 4 · Opening':'Gate 4 · Open'
  }
  if(m.scene==='limits'&&(i===1||i===2)){
    if(request===1)camera=blend(low,small?[-21,2,9.7]:[-20,2,23],travel)
    else if(i===1)camera=blend(close,finish,travel)
    else{
      camera=blend(panel,small?[.21,8.63,6.47]:[0,8.85,11],ease(.42,.508,p))
      person=[-3.73+ease(.02,.18,p)*.49,-1.87]
    }
    action=i===1?`Run ${run}   ·   ${request===1?'Low Meadow  ✓':'Pitch again'}`:
      request===1?'Gate 1 · Allowed':p<.18?'Open gate 4':'Gate 4 · Not allowed'
  }
  if(m.scene==='limits'&&i===3){
    person=[-10.2,1.82]
    pose=10
    const helper:Shot=small?[-12.6,1,8.3]:[-11,1,20]
    camera=blend(helper,overview,ease(.11,.29,p)*(1-ease(.585,.81,p)))
    action=p<.42?'Helper · Find the field notes':'Helper · One note found'
    if(p>.8)paper=notes[m.found[0]-1]
  }
  if(m.scene==='limits'&&i===4){
    camera=small?blend([.35,-9.2,11.2],[2.58,-8.5,7.04],ease(.18,.34,p)*(1-ease(.57,.76,p))):[.2,-10.9,21]
    person=[4.89,-7.92]
    pose=Math.round(9*ease(.14,.32,p)*(1-ease(.36,.49,p))+4*ease(.5,.59,p))
    if(p<.67)paper=question
    action=m.approved?'Farmer · Yes':'Waiting for the farmer'
  }
  const [cx,cy,width]=camera,[u,v]=project(cx,cy),height=width/ratio
  const left=u-width/2,top=v-height/2
  function at([x,y]:Point,text:string,kind='place'){
    const a=(x-left)/width,b=(y-top)/height
    const space=small?.19:.084
    if(a>space&&a<1-space&&b>.06&&b<.93)label(a,b,text,kind)
  }
  const broad=width>32
  if(broad&&m.job!=='help'){
    if(!small)at(project(...box,3.05),'Switch box')
    at(project(7.3,.1),home)
    for(const id of ids){
      const {x,y}=crossings[id-1]
      const status=m.rights[id-1]==='allowed'?'Allowed':m.rights[id-1]==='ask'?'Ask first':'Off'
      const place=gates[id-1].replace(/^./,s=>s.toUpperCase())+'\n'+status
      if(small){
        const [a,b]=[[.18,.66],[.37,.21],[.73,.32],[.71,.74]][id-1]
        label(a,b,place,'sign')
      }else{
        const offset:Point=id===1?[-4,0]:id===2?[0,-3.7]:id===3?[5,0]:[4.4,3.9]
        at(project(x+offset[0],y+offset[1]),place,'sign')
      }
    }
  }
  if(m.job==='help'){
    if(p>.76)label(small?.25:.21,small?.7:.81,'Gate 1 · Allowed')
    if(p>.31&&p<.58){
      const [x,y]=project(11.6,5.33,1.1)
      label((x-left)/width,(y-top)/height,notes[2],'private')
    }
  }
  if(m.scene==='route'&&i<2&&travel>.61)at(project(-7.9,-2.6,3.8),'Barn')
  let statusY=small?.072:.091
  if(small&&m.scene==='limits'){
    if(request===4&&travel<.4&&(i!==0||p>.32)&&!(i===2&&p<.448))statusY=.86
    if(i===4)statusY=p>.68?.105:(project(1,-12.86)[1]-top)/height
  }
  if(action)label(small?.5:.032,statusY,action,'report')
  if(style==='paper log'){if(p>.255)label(small?.5:.311,small?.72:.536,paper,style)}
  else if(paper)label(small?.5:.04,small?(style.includes('letter')?.84:.845):m.scene==='note'?.762:i===3?.36:.78,paper,style)
  return {width,height,left,top,labels,person,pose,small}
}
export type View=ReturnType<typeof view>
