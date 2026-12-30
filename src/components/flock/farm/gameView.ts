import {gap,type Decision,type Traces,type Location,type Question,type Settings} from './day.ts'
import {fieldwork,herd,type FarmArt,type Surface} from './fieldwork.ts'
import {hold} from './passage.ts'
import {frame,pan,personFrame} from './camera.ts'
import {moment,type Gate,count,ids,limit,returned} from './rules.ts'
import {project as P} from './map.ts'
import {brushes} from './yard.ts'
import {ease} from '../math.ts'
import {hedge} from './hedge.ts'
import {match,duskYard} from './dayArt.ts'
import {flock,hitchhiker,recall} from './drives.ts'
import type {Shot} from './view.ts'
import type {Point} from '../field.ts'
import type {Sheep} from '../scene.ts'


const returningHome=(e:Decision)=>e.manual&&e.i!==0
export const moving=(e:Decision)=>returningHome(e)?e.before.slice(0,count-e.missing).some(Boolean):e.i!==3&&!!e.gate
export const activeGate=(e:Decision)=>returningHome(e)?e.before.find(a=>a!==0):e.gate
const operator:Record<Gate,Point>={1:[-11.8,5.8],2:[5.7,-8],3:[11.3,5.8],4:[4.3,9]}
function clock(e:Decision,p:number){
  const t=ease(e.manual?.23:.093,.876,p)
  // Leave the planned gap in view around the middle of the crossing.
  return returningHome(e)?t:t*(.64+.36*t*t)
}
// Stop between the two groups or after the last one. The inside leaf
// closes first, letting every sheep already on the road finish crossing.
export function nextGap(e:Decision,p:number){
  return gap(returningHome(e),clock(e,p))
}
export function lamps(s:Settings,waiting?:Gate,decision?:Decision){
  return ids.map(id=>{
    if(id===waiting)return 'ask'
    if(s.gates[id-1]==='May open'||decision?.attempts.some(a=>a.id===id&&a.outcome==='approved'))return 'allowed'
    return 'off'
  })
}
type Frame={setup:boolean,small:boolean,recalling:boolean,question?:Question,lampOn:boolean,night?:Traces}
export function gameView(c:Surface,art:FarmArt){
  const draw=fieldwork(c,art)
  const backToYard=recall(art.tracks.lorry!)
  const firstHoof=Math.min(...art.out[3].map(a=>a.y.findIndex(y=>y>=10)/(a.y.length-1)))
  const {line,poly,glow,dot}=brushes(c)
  return (s:Settings,e:Decision|undefined,p:number,frameState:Frame)=>{
    const {setup,small,recalling,question,lampOn,night}=frameState
    const i=question?.i??e?.i??-1
    const wide:Shot=small?[0,0,39]:[0,0,53]
    const focus:Record<Gate,Shot>=small?{1:[-12,2,24],2:[0,-13,24],3:[13,2,24],4:[0,10,25]}:
      {1:[-12,2,33],2:[0,-13,37],3:[13,2,34],4:[0,10,32]}
    const gate:Gate=question?.id||e&&activeGate(e)||2
    const returning=e&&returningHome(e)
    const run=e&&moving(e)
    const travel=e&&run?clock(e,p):0
    const truck=i===3&&!!e?.gate
    const search=i===4
    const halt=e?.halt
    const open=e?.manual?ease(.12,.225,p):ease(0,.084,p)
    let arm=truck?ease(.025,.19,p):run?open*(1-ease(.88,.991,p)):0
    let farArm=arm
    if(halt){
      // The exit stays open while the last group crosses. Reverse the
      // two motors when the farmer is bringing them home.
      const shut=halt.cut===0||halt.cut===count?arm:arm*(1-ease(returning?.58:.41,returning?.73:.59,travel))
      if(returning)farArm=shut
      else arm=shut
    }
    if(night)arm=farArm=0
    // Keep the three beds and the torn turf large in portrait. Only
    // the clover incident needs the extra field on the right.
    const evening:Shot=small?(night?.clover?[3.3,4,35.8]:[-.35,4.6,27.5]):[0,3.7,54]
    let shot:Shot=night?evening:wide
    const t=ease(0,.136,p)
    if(run&&!night){
      const target:Shot=returning?wide:small?focus[gate]:gate===2?[0,-13.5,46.2]:focus[gate]
      const [x,y]=operator[gate]
      const start:Shot=e.manual?[x,y-1,small?8:15]:wide
      shot=pan(pan(start,focus[gate],e.manual?ease(.09,.29,p):t),target,ease(.8,1,p))
    }
    const crowd=truck&&e.before.includes(0)
    const van=moment('note',1,recalling?1:p)
    const lorry=question||crowd?van:truck?{
      travel:.204*ease(.21,.79,p),
      lorryX:2.45*(1-ease(.21,.46,p)),
      lorryY:-12+2.8*ease(.28,.84,p)
    }:{travel:.098*ease(.09,.37,p)*(1-ease(.37,.62,p)),
        lorryX:5-4.71*ease(0,.43,p)-9.9*ease(.48,.98,p),lorryY:-12.48+.69*Math.sin(Math.PI*p)}
    if(i===3){
      if(crowd)arm=farArm=van.arm
      const goal:Shot=truck?crowd?(small?[0,-5,13]:[0,-6.44,22]):(small?[0,-9.14,13]:[0,-9.65,24]):
        [-4*ease(.44,.98,p),-11.98,small?19:28]
      if(e?.escape){
        const road:Shot=small?[0,-8,16]:[0,-8.6,31]
        const clear:Shot=small?[0,-2.6,17]:[0,-2.6,35]
        shot=recalling?pan(road,clear,ease(.35,.82,p)):pan(pan(wide,goal,t),road,ease(.58,.89,p))
        if(recalling){
          farArm=1-ease(.67,.78,p)
          arm=1-ease(.89,1,p)
        }
      }else shot=pan(wide,goal,t)
    }
    if(i===2)shot=pan(wide,small?[12,1,9]:[12,1,16],t)
    const steps=e?.looks||limit+3
    const look=Math.min(steps,1+Math.floor(p*steps))
    const clue=search&&look>=6
    if(clue)shot=pan(wide,small?[6.38,10,8]:[6.6,10,16],ease(5/steps,6/steps,p)*(s.looks?1:1-ease(6/steps,7/steps,p)))
    const manual=run&&e.manual&&!night
    if(question)shot=i===3?(small?[.6,-10,16]:[.8,-10.9,24]):focus[gate]
    const person:Point=i===2?[11.09,2.23]:manual||question||i===3?operator[gate]:[-7.64,-1.66]
    const pose=i===2?personFrame.helper:night&&!night.awake?personFrame.down:
      manual||recalling?Math.round(4*ease(.04,.13,p)):crowd?personFrame.stare:3
    const v=frame(small,shot,person,pose)
    const h=v.width*c.canvas.height/c.canvas.width
    v.top+=(v.height-h)/2;v.height=h
    const rights=lamps(s,question?.id,p<1&&!recalling?e:undefined)
    function stopLine(id:number){
      if(!halt)return travel
      if(returning&&id<halt.cut)return Math.min(travel,halt.cut===count?0:.55)
      if(!returning&&id>=halt.cut)return Math.min(travel,halt.cut?hold:0)
      return travel
    }
    const herdAt=(g:Location,amount:number,back=false)=>{
      const path=(back?art.back:art.out)[(g||(night?1:2))-1]
      return herd(path,p,amount,halt&&run&&!night&&(back||!returning)?stopLine:undefined)
    }
    let sheep:Sheep[]=[]
    const byPlace=(places:Location[],back:boolean)=>{
      for(const g of [0,...ids] as const){
        if(!places.includes(g))continue
        const animals=herdAt(g,g?(back?travel:1):0,back&&!!g)
        sheep.push(...animals.filter(a=>places[a.id]===g))
      }
    }
    if(question)byPlace(question.locations,false)
    else if(!e||setup)sheep=herdAt(2,0)
    else if(night)byPlace(e.after,false)
    else if(run&&returning)byPlace(e.before,true)
    else if(run)sheep=herdAt(gate,travel)
    else byPlace(e.after,false)
    if(crowd){
      let visitors=flock(art.tracks.lorry!,van)
      if(recalling){
        const waiting=visitors.filter(a=>!a.id||a.id===hitchhiker)
        visitors=waiting.concat(herd(backToYard,p,ease(0,.89,p)))
      }
      sheep=sheep.filter(a=>e.before[a.id]!==0).concat(visitors.filter(a=>e.before[a.id]===0))
    }
    if(night&&e)for(const a of sheep){
      if(a.id<returned||e.after[a.id])continue
      const [x,y]=P([-2.2,-.59,1.1][a.id-returned],6.39)
      Object.assign(a,{X:x,Y:y,feet:[],bob:20,headY:a.headY+20})
    }
    if(search||e?.missing)sheep=sheep.filter(a=>a.id<returned||e?.looks===limit&&p>.88)
    sheep.sort((a,b)=>a.Y-b.Y)
    function before(){
      if(i===1&&gate===4)match(c,art.motorist,p,stopLine(1)-firstHoof)
      if(night)duskYard(c,night)
      if(search){
        hedge(c)
        const targets=[[0,-16],[-12,2],[2,4],[-6,-1],[0,14],[6.6,10],[-7,11],[0,1],[-15,3],[8,-6],[-7,-12]]
        const [x,y]=targets[s.looks?Math.min(look,6)-1:look-1]
        c.save()
        if(look===6||s.looks&&look>6)c.globalAlpha=.45
        glow(P(x,y),3.4,'#fff6ae')
        c.restore()
      }
    }
    function after(){
      if(i===2){
        const [x,y]=P(10.63,2.2,1.53)
        if(e?.read){
          poly([[x-.88,y-.64],[x+.07,y-.53],[x+.07,y+.09],[x-.88,y-.1]],'#ffefce')
          for(let j=0;j<3;j++)line([x-.75,y-.49+j*.128],[x-.15,y-.4+j*.128],.032,'#6b4540')
          dot([x-.27,y-.093],.081,'#bf3327')
        }else{
          const [a,b]=P(13,4.75,1.21)
          line([a,b],[a,b+.94],.067,'#613322')
          poly([[a-.6,b-.47],[a+.6,b-.47],[a+.6,b+.48],[a-.6,b+.48]],'#edd9ae')
          for(const d of [-1,1])line([a-.31,b-.26*d],[a+.32,b+.26*d],.083,'#93452b')
        }
      }
    }
    draw(v,{sheep,before,after,lorry:i===3?lorry:undefined,light:night||i===5?1:search?p*.89:0,gates:{arm,farArm,request:gate,rights,p,lampOn,barnOpen:0,pulse:0}})
    if(search&&!s.looks){
      c.fillStyle='rgba(11,24,61,'+p*.46+')';c.fillRect(v.left,v.top,v.width,v.height)
    }
    return look
  }
}
