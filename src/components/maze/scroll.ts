import {scrollScene,beats,motion} from '../../scripts/scenes'
import {visitors} from './opening'
import {stage,height,width,type Art,type Stage} from './stage'
import {signs,position} from './signs'
import type {Chapter} from './chapters'
import {ramp} from './maze'
import poses from './day/poses.json'
import tiles from './plates/tiles.json'
import portrait from './day/portrait.webp?url'
import valley from './day/valley.webp?url'
import people from './day/poses.webp?url'
import earsUrl from './day/ears.webp?url'

const scenes=import.meta.glob<Record<string,(s:Stage,i:number)=>void>>(['./assignment.ts','./success.ts','./counting.ts','./wait.ts','./decide.ts'])
const phone=matchMedia('(max-width:620px),(max-aspect-ratio:4/5)')
const loaded=new Map<string,Promise<ImageBitmap>>()
function read(url:string){
  if(!loaded.has(url))loaded.set(url,fetch(url).then(async r=>{
    if(!r.ok)throw Error('Missing drawing')
    return createImageBitmap(await r.blob())
  }))
  return loaded.get(url)!
}
export async function loadArt(small:boolean,extended:boolean,foreground=false):Promise<Art>{
  const [cast,extra,ears,field,props]=await Promise.all([
    visitors(),read(people),read(earsUrl),read(small?portrait:valley),
    extended?import('./autumn').then(a=>a.autumn(read,foreground)):undefined
  ])
  return {cast,extra,ears,field,props,poses,tiles}
}
// The first large portrait from the tall poses sheet can stall a frame.
// Prepare just the two chalk poses while the lesson is still below the fold.
let writer:Promise<Record<string,ImageBitmap>>|undefined
async function chalkPoses(sheet:ImageBitmap){
  const cuts=await Promise.all((['write2','written'] as const).map(async key=>{
    const [x,y,w,h]=poses[key]
    return [key,await createImageBitmap(sheet,x,y,w,h)] as const
  }))
  return Object.fromEntries(cuts)
}
export async function mount(track:HTMLElement,fallback:()=>void){
  const kind=track.dataset.mazeLesson as Chapter
  const canvas=track.querySelector('canvas')!
  const words=track.querySelector<HTMLElement>('.words')!
  const c=canvas.getContext('2d',{alpha:false})!
  const caption=beats(track.querySelector('ol'),[0,.2,.4,.6,.8])
  const extended=kind==='wait'||kind==='decide'
  const [module,late]=await Promise.all([
    scenes['./'+kind+'.ts'](),extended?import('./lateSigns'):undefined
  ])
  let art:Art,m:boolean,last='',p=0
  function paint(progress:number){
    p=progress
    if(!motion()||!art)return
    const w=width(m),i=Math.min(4,Math.floor(p*5)),t=p*5-i
    const pixel=Math.min(2,devicePixelRatio)
    const cw=Math.round(canvas.clientWidth*pixel),ch=Math.round(canvas.clientHeight*pixel)
    if(!cw||!ch)return
    if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
    caption(p)
    // Preserve the composition in the centre and draw extra scenery at
    // the native resolution wherever the stage extends past the frame.
    const scale=Math.min(cw/w,ch/height)
    const extraX=(cw/scale-w)/2,extraY=(ch/scale-height)/2
    c.setTransform(scale,0,0,scale,extraX*scale,extraY*scale)
    module[kind](stage(c,art,m,t,extraX,extraY),i)
    // A warm light change separates cuts to another time or place.
    const pan=kind==='counting'&&(i===2&&t>.87||i===3&&t<.23)
    const light=pan?0:(i?1-ramp(0,.083,t):0)+(i<4?ramp(.934,1,t):0)
    if(light){
      c.fillStyle='rgba(255,225,165,'+light*.6+')'
      c.fillRect(-extraX,-extraY,cw/scale,ch/scale)
    }
    const labels=extended?late!.lateSigns(kind,i,t,m):signs(kind,i,t,m)
    const key=JSON.stringify(labels)
    if(key!==last){
      last=key
      words.replaceChildren(...labels.map(word=>{
        const el=document.createElement('span')
        el.className=word.style;el.textContent=word.text;el.style.cssText=position(word,m)
        return el
      }))
    }
  }
  async function resize(){
    const small=phone.matches
    const images=await loadArt(small,extended,kind==='decide')
    if(kind==='wait')images.chalk=await (writer??=chalkPoses(images.extra))
    if(small===phone.matches){
      m=small;art=images;paint(p)
    }
  }
  phone.addEventListener('change',()=>resize().catch(fallback))
  await resize()
  function listen(){
    if(!motion())return
    removeEventListener('resize',listen)
    scrollScene(track,paint)
  }
  if(motion())listen()
  else addEventListener('resize',listen)
}
