import {boardLines,outcome,register,numbers} from './season.ts'
import type {Lesson} from './season.ts'
import {width} from './stage.ts'
export type Sign={text:string;x:number;y:number;size:number;style:string}
export function signs(kind:Lesson,i:number,t:number,m:boolean){
  const state=outcome(kind,i,t)
  const words:Sign[]=[],w=width(m)
  const add=(text:string,x:number,y:number,size:number,style='tag')=>words.push({text,x,y,size,style})
  if(kind==='assignment'){
    if(i<=1){
      add('Old map',m?57:218,m?34:38,m?16:23,'old')
      add('New map',w-(m?57:218),m?34:38,m?16:23,'new')
    }
    if(i===3&&t>=.66){
      const scale=1.46*(m?.83:1.59)
      register.forEach(({id},n)=>add(String(id),(m?264:762)+(-68+84*Math.floor(n/4))*scale,
        (m?275:303)+(-37+26*(n%4))*scale,12*scale,'ink'))
    }
  }
  if(kind==='success'&&i===2)boardLines.forEach((word,j)=>{
    if(t>.092+j*.18)add(word,m?239:714,(m?177:183)+(j-1)*(m?49:75),m?17:29,'chalk')
  })
  if(state.shot==='turn')add('Next October',m?209:575,m?33:60,m?17:24)
  if(state.shot==='hat')add(String(state.clicks),m?358:911,m?225:100,m?16:26,'tally')
  if(state.shot==='restart')add('The next weekend',m?105:184,m?28:49,m?16:23)
  if(state.showTotals&&t<.89){
    add('Whole test, old map: '+numbers.old+' groups',m?146:454,m?19:44,m?15:22,'old')
    add('New map: '+numbers.fresh+' groups',m?103:454,m?49:89,m?14:22,'new')
  }
  return words
}
export function position(word:Sign,m:boolean){
  return `left:${100*word.x/width(m)}%;top:${100*word.y/510}%;font-size:max(13px,${100*word.size/width(m)}cqw)`
}
