import {scrollScene,beats,motion} from '../../../scripts/scenes'
import {view} from './view'
import {moment,type Scene} from './rules'
import {painter,type Materials} from './paint'
import land from '../pasture/land.webp?url'
import barn from '../pasture/barn.webp?url'
import hands from '../pasture/hands.webp?url'

export async function image(url:string){
  const response=await fetch(url)
  if(!response.ok)throw Error('Farm landscape unavailable')
  return createImageBitmap(await response.blob())
}
const prepared=new Promise<Pick<Materials,'sheets'|'tracks'>>((resolve,reject)=>{
  const worker=new Worker(new URL('./prepare.ts',import.meta.url),{type:'module'})
  worker.onmessage=e=>{resolve(e.data);worker.terminate()}
  worker.onerror=e=>{reject(e);worker.terminate()}
  worker.postMessage(['pitch','low','high','home','lorry'])
})
export const shared=Promise.all([image(land),image(hands),image(barn),prepared]).then(([land,hands,barn,art])=>({land,hands,barn,...art}))
export async function mount(track:HTMLElement){
  const canvas=track.querySelector('canvas')!
  const layer=track.querySelector<HTMLElement>('.words')!
  const kind=track.dataset.farm!
  const captions=beats(track.querySelector('.beats'),[0,.2,.4,.6,.8])
  const context=canvas.getContext('2d',{alpha:false})!
  const draw=painter(context,await shared)
  const late=kind==='stop'||kind==='release'?(await import('./later')).later:null
  const paint=late?await late(context,kind):(i:number,p:number,small:boolean)=>{
    const m=moment(kind as Scene,i,p),v=view(m,small)
    draw(m,v)
    return v
  }
  const spans=Array.from({length:kind==='release'?22:12},()=>layer.appendChild(document.createElement('span')))
  const phone=matchMedia('(max-aspect-ratio:1/1), (max-width:700px)')
  const fit=()=>{
    const density=Math.min(2,devicePixelRatio,2100/canvas.clientWidth)
    canvas.width=Math.round(canvas.clientWidth*density)
    canvas.height=Math.round(canvas.clientHeight*density)
  }
  let progress=0
  function render(p:number){
    progress=p
    if(!motion()||!canvas.width)return
    const n=Math.min(4,Math.floor(5*p))
    const scene=paint(n,5*p-n,phone.matches)
    captions(p)
    spans.forEach((span,index)=>{
      const label=scene.labels[index]
      if(!label){if(!span.hidden)span.hidden=true;return}
      if(span.hidden)span.hidden=false
      if(span.className!==label.kind)span.className=label.kind
      if(span.textContent!==label.text){
        if(label.kind.startsWith('tally')){
          const digits=document.createElement('b'),word=document.createElement('em')
          const [n,where]=label.text.split(' ')
          digits.textContent=n;word.textContent=where
          span.replaceChildren(digits,' ',word)
        }else span.textContent=label.text
      }
      span.style.left=100*label.x+'%'
      span.style.top=100*label.y+'%'
    })
  }
  if(!motion()){
    const resume=()=>{
      if(!motion())return
      removeEventListener('resize',resume)
      fit()
      scrollScene(track,render)
    }
    addEventListener('resize',resume)
  }else{
    fit()
    scrollScene(track,render)
  }
  new ResizeObserver(()=>{fit();render(progress)}).observe(canvas)
}
