import {layout} from './rope.ts'
import {boardLines,assigned} from './season.ts'
import {planLift,amount,dates,evening,lit,range,readings,sampleSize,signed} from './waiting.ts'
import {examples,decision,exampleAt,release,tiny,teenagers} from './decision.ts'
import type {Sign} from './signs.ts'

export function lateSigns(kind:'wait'|'decide',i:number,t:number,m:boolean,{landscape=false,print=false,showRange=true}={}){
  const words:Sign[]=[],w=m?390:1100
  const add=(text:string,x:number,y:number,size=m?16:24,style='tag')=>words.push({text,x,y,size,style})
  const wait=kind==='wait'
  if(i<(wait?2:3)){
    const {a,b,y,zero,pole,mid,result,current}=layout(kind,i,t,m)
    // A short game panel has space beside the rope for the noon tally.
    const x=landscape?-135:m?92:165
    if(wait){
      const date=current.index
      add(dates[date],x,landscape?76:33)
      if(i||t>.595){
        const {n,old,fresh}=readings[date]
        if(i)add(amount(n)+' per map',x,76,m?15:20)
        else{
          add('Old map, '+old+' of '+n,x,landscape?153:74,m?15:20,'old')
          add('New map, '+fresh+' of '+n,x,landscape?230:111,m?15:20,'new')
        }
      }
    }else if(i===1)add(decision(examples[exampleAt(t)]),w*.5,47,m?17:29)
    else add(amount(i===2?tiny.n:assigned)+' per map',x,42)
    const small=m?14:21
    add('No gain',landscape?zero-97:Math.max(m?43:64,zero-(m?37:51)),y+117,small)
    add('Pays from +2',landscape?pole+135:Math.max(m?166:221,pole+(m?65:93)),y+117,small)
    // Keep the last completed reading together while the rope moves.
    // In the close view the flag and pegs take over the same figures.
    const atPegs=!wait||(i?t>.89:t>.59)
    if(wait&&i&&!atPegs){
      const r=readings[current.index]
      add(signed(r.value)+' points',x,print&&!m?122:116,m?15:22,'new')
      add(range(r),x,m?154:print?168:158,m?15:21)
    }
    if(atPegs){
      const narrow=!wait&&(i===2||i===1&&exampleAt(t)===1)
      const amountY=narrow?y-(i===2?(m?196:242):(m?158:193)):y-(m?72:86)
      add(signed(result.value),mid+(narrow?0:m?36:57),amountY,m?17:28,'new')
      if(!showRange)return words
      const shift=Math.max(0,((m?64:99)-(b-a))/2)
      add(signed(result.low),a-shift,y+32,small)
      add(signed(result.high),b+shift,y+32,small)
    }
  }else if(wait){
    if(i===2){
      add('Same map twice',m?101:201,25)
      const night=evening(t)
      add('Evening '+(night+1),m?106:924,m?61:25)
      add(lit[night]+' of 100 lit',m?295:715,25,m?16:24,'old')
    }else if(i===3){
      ;[...boardLines,'Read after four weekends'].forEach((line,j)=>{
        if(j<3||t>.17)add(line,m?252:705,(m?151:171)-planLift(t,m)+(j-1.5)*(m?29:51),m?14:26,'chalk')
      })
      const small=t<.64
      add((small?'+5':'+2')+' points need about '+amount(small?sampleSize(5):Math.round(sampleSize(2)/100)*100)+' per map',w*.5,477,m?16:23)
    }
  }else if(i===3){
    add('Teenagers on Sundays',w*.5,36)
    if(t>.38){
      add('Old map, '+teenagers.old+' of '+teenagers.n,m?101:374,87,m?14:22,'old')
      add('New map, '+teenagers.fresh+' of '+teenagers.n,m?286:726,87,m?14:22,'new')
      add('+'+Math.round(teenagers.value)+' points',w*.5,135,m?18:27,'new')
    }
  }else{
    const n=release(t)
    if(n)add(n===1?'One group in ten':n===5?'Half the groups':'Every group',m?302:892,m?20:36,m?16:23,'new')
    add('We can switch back',m?95:659,m?451:440,m?14:21,'chalk')
  }
  return words
}
