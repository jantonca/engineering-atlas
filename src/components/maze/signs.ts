import {boardLines,outcome,register,numbers,type Lesson} from './season.ts'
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
    if(t>.12+j*.16)add(word,m?201:712,(m?173:232)+(j-1)*(m?55:86),m?20:32,'chalk')
  })
  if(state.shot==='turn')add('Next October',m?209:575,m?33:60,m?17:24)
  if(state.shot==='hat')add(String(state.clicks),m?358:911,m?225:100,m?16:26,'tally')
  if(state.showTotals&&t<.89){
    add(numbers.old,m?53:92,m?291:317,m?18:22,'old')
    add(numbers.fresh,m?53:92,m?400:434,m?18:22,'new')
  }
  return words
}
export function position(word:Sign,m:boolean){
  return `left:${100*word.x/width(m)}%;top:${100*word.y/510}%;font-size:max(13px,${100*word.size/width(m)}cqw)`
}
