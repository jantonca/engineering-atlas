import {scrollScene,beats,motion} from '../../../scripts/scenes'
import {view} from './view'
import {moment,type Scene} from './rules'
import type {Part} from './prepare'
import {painter,type Materials} from './paint'
import land from '../pasture/land.webp?url'
import barn from '../pasture/barn.webp?url'
import hands from '../pasture/hands.webp?url'

export async function image(url:string){
  const response=await fetch(url)
  if(!response.ok)throw Error('Farm landscape unavailable')
  return createImageBitmap(await response.blob())
}
const prepared=new Promise<Pick<Materials,'land'|'sheets'|'tracks'>>((resolve,reject)=>{
  const worker=new Worker(new URL('./prepare.ts',import.meta.url),{type:'module'})
  const tracks:Materials['tracks']={}
  let landscape:ImageBitmap
  const request=()=>worker.postMessage(null)
  worker.onmessage=({data}:MessageEvent<Part>)=>{
    if('error' in data){worker.terminate();reject(Error(data.error));return}
    if('land' in data){landscape=data.land;requestAnimationFrame(request);return}
    if('sheets' in data){
      worker.terminate()
      resolve({land:landscape,tracks,sheets:data.sheets})
      return
    }
    const group=tracks[data.journey]??=[]
    group.push(...data.tracks)
    requestAnimationFrame(request)
  }
  worker.onerror=e=>{reject(e);worker.terminate()}
  worker.postMessage(land)
})
export const shared=Promise.all([image(hands),image(barn),prepared]).then(([hands,barn,art])=>({hands,barn,...art}))
const nextFrame=()=>new Promise(requestAnimationFrame)

export async function mount(track:HTMLElement){
  const canvas=track.querySelector('canvas')!
  const layer=track.querySelector<HTMLElement>('.words')!
  const kind=track.dataset.farm!
  const captions=beats(track.querySelector('.beats'),[0,.2,.4,.6,.8])
  const context=canvas.getContext('2d',{alpha:false})!
  let first:ReturnType<typeof painter>|undefined
  async function renderer(){
    if(kind==='stop'||kind==='release')return (await import('./later')).later(context,kind)
    const draw=painter(context,await shared)
    first=draw
    return (i:number,p:number,small:boolean)=>{
      const m=moment(kind as Scene,i,p),v=view(m,small)
      draw(m,v)
      return v
    }
  }
  const paint=await renderer()
  const spans=Array.from({length:kind==='release'?22:12},()=>layer.appendChild(document.createElement('span')))
  const phone=matchMedia('(max-aspect-ratio:1/1), (max-width:700px)')
  const fit=()=>{
    const density=Math.min(2,devicePixelRatio,2100/canvas.clientWidth)
    const width=Math.round(canvas.clientWidth*density),height=Math.round(canvas.clientHeight*density)
    if(width===canvas.width&&height===canvas.height)return false
    canvas.width=width;canvas.height=height;painted=false
    return true
  }
  let progress=0,painted=false
  function render(p:number){
    if(!motion()||painted&&progress===p)return
    // The scroll position can arrive before ResizeObserver sizes the canvas
    // again. The reader may have moved to another still in the meantime.
    if(!canvas.width){progress=p;return}
    const n=Math.min(4,Math.floor(5*p))
    const scene=paint(n,5*p-n,phone.matches)
    if(!painted&&kind==='limits')track.dataset.painted=''
    progress=p;painted=true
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
  // The opening lesson has a still over the canvas. Finish each layer
  // even if a fast scroll reaches it before the worker does.
  const canStage=()=>motion()&&(kind==='limits'||track.getBoundingClientRect().top>innerHeight)
  if(first&&(kind==='limits'||kind==='route')&&canStage()){
    fit()
    const state=moment(kind,0,0),camera=view(state,phone.matches)
    const layers=first.layers(state,camera,true)
    while(canStage()){
      await nextFrame()
      if(layers.next().done){
        await nextFrame()
        // Paint in one pass once the textures are resident, just as on
        // reverse scroll. Some browsers round edges between layers.
        if(track.getBoundingClientRect().top>innerHeight)render(0)
        break
      }
    }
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
    // Decoding alone leaves the first scaled draw on the scroll frame.
    // Use the actual canvas while it is off screen. scrollScene draws
    // the current position on the next frame, so never paint it twice.
    if((kind==='stop'||kind==='release')&&track.getBoundingClientRect().top>=innerHeight-1){
      paint(1,kind==='stop'?.92:.31,phone.matches)
    }
    scrollScene(track,render)
  }
  new ResizeObserver(()=>{if(fit())render(progress)}).observe(canvas)
}
