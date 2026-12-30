import {gap,type Decision,type Traces,type Location,type Settings} from './day.ts'
import {fieldwork,herd,wash,type FarmArt,type Surface} from './fieldwork.ts'
import {hold} from './passage.ts'
import {frame,pan,personFrame} from './camera.ts'
import {moment,type Gate,count,ids,limit,returned} from './rules.ts'
import {project as P} from './map.ts'
import {brushes} from './yard.ts'
import {ease} from '../math.ts'
import {hedge} from './hedge.ts'
import {match,duskYard} from './dayArt.ts'
import {flock} from './drives.ts'
import type {Shot} from './view.ts'
import type {Sheep} from '../scene.ts'


export const moving=(e:Decision)=>e.i===5?e.before.slice(0,count-e.missing).some(Boolean):e.i!==3&&!!e.gate
const comesBack=(e:Decision)=>e.i===1&&e.before.some(Boolean)
const changeover=.34
function clock(e:Decision,p:number){
  const t=ease(comesBack(e)?changeover+.085:.093,.876,p)
  // Leave the planned gap in view around the middle of the crossing.
  return e.i===5?t:t*(.64+.36*t*t)
}
// Stop between the two groups or after the last one. The inside leaf
// closes first, letting every sheep already on the road finish crossing.
export function nextGap(e:Decision,p:number){
  if(comesBack(e)&&p<changeover)return gap(true,ease(.025,changeover-.02,p))
  return gap(e.i===5,clock(e,p))
}
export function gameView(c:Surface,art:FarmArt){
  const draw=fieldwork(c,art)
  const firstHoof=Math.min(...art.out[3].map(a=>a.y.findIndex(y=>y>=10)/(a.y.length-1)))
  const {line,poly,glow,dot}=brushes(c)
  return (s:Settings,e:Decision|undefined,p:number,setup:boolean,small:boolean,night?:Traces)=>{
    const i=e?.i??-1
    const wide:Shot=small?[0,0,39]:[0,0,53]
    const focus:Record<Gate,Shot>=small?{1:[-12,2,24],2:[0,-13,24],3:[13,2,24],4:[0,10,25]}:
      {1:[-12,2,33],2:[0,-13,37],3:[13,2,34],4:[0,10,32]}
    const incoming=e&&moving(e)&&comesBack(e)&&(p<changeover||e.halt?.back)
    const source=e?.before.find(a=>a!==0)??1
    const gate:Gate=incoming||i===5?source:e?.gate||2
    const returning=incoming||i===5
    const run=e&&moving(e)
    const travel=e&&run?(incoming?ease(.025,changeover-.02,p):clock(e,p)):0
    const shift=e&&comesBack(e)&&!incoming?changeover:0
    const truck=i===3&&!!e?.gate
    const search=i===4
    const halt=e?.halt
    const tClose=incoming?changeover-.022:.88
    let arm=truck?ease(.025,.19,p):run?ease(shift,shift+(incoming?.022:.084),p)*(1-ease(tClose,tClose+(incoming?.022:.111),p)):0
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
      shot=pan(pan(wide,focus[gate],t),target,ease(.8,1,p))
    }
    const crowd=truck&&e.before.includes(0)
    const van=moment('note',1,p)
    const lorry=crowd?van:truck?{
      travel:.204*ease(.21,.79,p),
      lorryX:2.45*(1-ease(.21,.46,p)),
      lorryY:-12+2.8*ease(.28,.84,p)
    }:{travel:.098*ease(.09,.37,p)*(1-ease(.37,.62,p)),
        lorryX:5-4.71*ease(0,.43,p)-9.9*ease(.48,.98,p),lorryY:-12.48+.69*Math.sin(Math.PI*p)}
    if(i===3){
      if(crowd)arm=farArm=van.arm
      const goal:Shot=truck?crowd?(small?[0,-5,13]:[0,-6.44,22]):(small?[0,-9.14,13]:[0,-9.65,24]):
        [-4*ease(.44,.98,p),-11.98,small?19:28]
      shot=pan(wide,goal,t)
    }
    if(i===2)shot=pan(wide,small?[12,1,9]:[12,1,16],t)
    const steps=e?.looks||limit+3
    const look=Math.min(steps,1+Math.floor(p*steps))
    const clue=search&&look>=6
    if(clue)shot=pan(wide,small?[6.38,10,8]:[6.6,10,16],ease(5/steps,6/steps,p)*(s.looks?1:1-ease(6/steps,7/steps,p)))
    const v=frame(small,shot,i===2?[11.09,2.23]:[-7.64,-1.66],i===2?personFrame.helper:night&&!night.awake?personFrame.down:3)
    const h=v.width*c.canvas.height/c.canvas.width
    v.top+=(v.height-h)/2;v.height=h
    const rights=s.gates.map(rule=>rule==='Never'?'off':rule==='Ask first'?'ask':'allowed')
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
    if(!e||setup)sheep=herdAt(2,0)
    else if(night)byPlace(e.after,false)
    else if(run&&returning)byPlace(e.before,true)
    else if(run)sheep=herdAt(gate,travel)
    else byPlace(e.before,false)
    if(crowd){
      const visitors=flock(art.tracks.lorry!,van).filter(a=>e.before[a.id]===0)
      sheep=sheep.filter(a=>e.before[a.id]!==0).concat(visitors)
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
    draw(v,{sheep,before,after,lorry:i===3?lorry:undefined,light:night||i===5?1:search?p*.89:0,gates:{arm,farArm,request:gate,rights,p,barnOpen:0,pulse:0}})
    if(search&&!s.looks){
      c.fillStyle='rgba(11,24,61,'+p*.46+')';c.fillRect(v.left,v.top,v.width,v.height)
    }
    if(e&&comesBack(e)&&run&&!halt?.back)wash(c,v,1-ease(0,.034,Math.abs(p-changeover)))
    return look
  }
}
