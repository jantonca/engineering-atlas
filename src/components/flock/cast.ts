import type {Field} from './field.ts'
export type Team=Record<string,[number,number,number]>
export type Actor={role:string,key:string,X:number,Y:number,k:number,depth:number,rotation:number}

import {cue,reactions} from './story.ts'
import {ease,clamp} from './math.ts'

// Foot marks. The spectators stand just behind the rail.
export function marks({phone,P,L}:Field):Team{
  const team:Team=phone?{
    ref:[424,1602,1.1],captain:[208,1379,1],push:[566,1211,1],
    nine:[380,1332,1],keeper:[528,966,1],rest:[509,759,.93],
    appeal:[426,683,.94],watch:[286,1107,.93],seven:[38,735,.9],
    eleven:[316,874,.94],farmer:[390,404,1.35]
  }:{
    ref:[830,937,1.13],captain:[240,940,1.06],push:[1206,890,1.03],
    nine:[666,626,1],keeper:[1287,475,1.04],rest:[1379,746,1],
    appeal:[368,636,1],watch:[991,578,.98],seven:[289,412,1],
    eleven:[87,702,.99],farmer:[931,148,1.21],wait:[1120,325,1]
  }
  for(const [i,d] of [-7.68,-5.94,-4.22,-2.16].entries()){
    const [x,y]=P(L+(phone?4.73:5.16),d-(phone?4.2:0))
    team['fan'+i]=[x,y,[1,.88,1,.96][i]]
  }
  return team
}

export const frames={stride:16,react:9,tap:9,dash:16,halt:14,blow:8,walk:16,card:12}
const {round,sin,cos,PI}=Math
export const phases=(id:string)=>id.startsWith('fan')||['wait','watch','rest','captain'].includes(id)?6:frames.react
export function actors(scene:Field,team:Team,t:number){
  const {phone,ground,local}=scene
  const players:Actor[]=[]
  function put(role:string,key:string,x:number,y:number,size:number,rotation=0){
    const k=ground(...local(x,y))[2]/82*size
    players.push({role,key,X:x,Y:y,depth:y,k,rotation})
  }
  for(const [id,[X,Y,size]] of Object.entries(team)){
    const k=ground(...local(X,Y))[2]/82*size
    let x=X,y=Y,key:string|undefined
    const start=reactions[id]
    let response=ease(start,start+.84,t)
    if(id==='ref'){
      const walk=clamp((t-cue.steps)/1.04)
      x+=(1-walk)*84*k
      if(t<cue.steps)key='blow'+round(frames.blow*ease(cue.blow,cue.steps,t))
      else if(walk<1)key='walk'+round(frames.walk*walk)
      else key='card'+round(frames.card*ease(cue.card,cue.card+.62,t))
    }else if(id==='farmer'){
      // Brake over the last stride and take the weight on the leading boot.
      const run=clamp((t-cue.run)/(cue.arrive-cue.run))
      const remaining=1-(run-Math.max(0,run-.8)**2/.4)/.9
      const dist=((phone?585:1170)-X)*remaining
      x+=dist
      y-=remaining*(Y-(phone?370:131))
      if(!run){
        const tap=ease(cue.message-.25,cue.message,t)-ease(cue.message,cue.message+.2,t)
        key='tap'+round(4*tap+4*ease(6.87,7.15,t)+5*ease(7.15,cue.run,t))
      }else if(t<cue.arrive)key='dash'+round(frames.dash*((.375+dist/(k*123))%1))
      else key='halt'+round(frames.halt*clamp((t-cue.arrive)/.94))
    }else{
      if(['nine','appeal','eleven'].includes(id)){
        const pace=id==='nine'?1:id==='appeal' ? .85:.66
        const distance=(.38*Math.max(0,start-t)+.62*Math.max(0,3-t)*1.8)*(phone?46:86)*pace
        if(!phone&&id!=='nine')y+=distance*(id==='appeal'?-.02:.21)
        x-=distance*(id==='eleven'&&!phone ? .29:1)
        if(phone){
          x+=distance*(id==='nine' ? .49:.56)
          y-=distance*(id==='nine' ? .17:.28)
        }
        if(t<start){
          const stride=id==='eleven'&&!phone ? .29:phone?(id==='nine' ? .51:.44):1
          key=id+'Run'+round(frames.stride*(distance*stride/(k*105)%1))
        }
        if(id==='nine'){
          const stop=ease(start,start+.4,t)
          const shift=ease(start+.33,start+.83,t)
          x+=34*k*(1-shift)
          const advance=distance/(k*52)
          const reach=44+11*sin(advance*2*PI)+6*stop+34*shift
          put('ball','ball',x+k*reach,y-6*k,size, -advance*3.7+stop)
        }
      }
      if(id==='keeper'){
        x+=k*32*sin(t*2.1)*(1-response)
        y+=(x-X)*1.08
        if(!response)key='save'+round(8*(t*2.1/PI%2))
      }
      if(id==='fan1'&&t>cue.done)response-=.22*(1-cos((t-cue.done)*7))
      key??=id+round(phases(id)*response)
    }
    put(id,key,x,y,size)
  }
  return players
}
