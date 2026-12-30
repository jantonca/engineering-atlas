import {advance,cue,finish,replay,text} from './play.js'
import {ramp} from './maze.js'
import {picture} from './picture.js'
import tiles from './plates/tiles.json'
import cast from './plates/cast.webp?url'

async function image(){
  const response=await fetch(cast)
  if(!response.ok)throw Error('Could not load the maze visitors')
  const decoded=await createImageBitmap(await response.blob())
  // Upload the full sheet once. Otherwise Chrome can stall on the first
  // few small crops while it moves the entire decoded image to the GPU.
  const sheet=new OffscreenCanvas(decoded.width,decoded.height)
  sheet.getContext('2d').drawImage(decoded,0,0)
  decoded.close()
  return sheet.transferToImageBitmap()
}
function field(tall){
  return new Promise((resolve,reject)=>{
    const worker=new Worker(new URL('./prepare.js',import.meta.url),{type:'module'})
    const art={rows:[]}
    worker.onmessage=({data})=>{
      if(data.row)art.rows.push(data.row)
      else Object.assign(art,data)
      if(data.live){
        worker.terminate()
        resolve(art)
      }else requestAnimationFrame(()=>worker.postMessage(tall))
    }
    worker.onerror=e=>{worker.terminate();reject(e.error??Error(e.message))}
    worker.postMessage(tall)
  })
}
export function opening(root){
  const get=s=>root.querySelector(s)
  const canvas=get('canvas'),stage=get('.picture'),controls=get('.actions')
  const pause=get('.pause'),again=get('.again'),turn=get('.turn'),status=get('[role=status]')
  const reduced=matchMedia('(prefers-reduced-motion:reduce)')
  const portrait=matchMedia('(max-aspect-ratio:1/1) and (min-height:501px), (max-width:540px)')
  const people=image(),fields=[]
  let movie,visible=false,raf=0,last,serial=0
  let state=reduced.matches?finish():replay()
  function draw(){
    const rise=ramp(cue.ship-.56,cue.ship,state.time)
    const ship=ramp(cue.ship,cue.ship+.29,state.time)
    if(stage.style.getPropertyValue('--rise')!==String(rise))stage.style.setProperty('--rise',rise)
    if(stage.style.getPropertyValue('--ship')!==String(ship))stage.style.setProperty('--ship',ship)
    const result=state.turned&&state.turn>=cue.turn?text.result:''
    if(status.textContent!==result)status.textContent=result
    movie.draw(state)
  }
  function running(){
    return !state.paused||state.turn!==(state.turned?cue.turn:0)
  }
  function tick(now){
    if(last!==undefined){
      state=advance(state,(now-last)/1000)
      draw()
    }
    last=now
    if(running())raf=requestAnimationFrame(tick)
  }
  function resume(){
    cancelAnimationFrame(raf)
    last=undefined
    if(movie&&visible&&!document.hidden&&!reduced.matches&&running())raf=requestAnimationFrame(tick)
  }
  function update(){
    if(!movie)return
    if(reduced.matches&&[pause,again].includes(document.activeElement))turn.focus({preventScroll:true})
    pause.hidden=again.hidden=reduced.matches
    pause.title=state.paused?'Resume':'Pause'
    pause.setAttribute('aria-label',pause.title)
    turn.setAttribute('aria-pressed',String(state.turned))
    draw()
    resume()
  }
  turn.onclick=()=>{
    // An early press takes the reader straight to the exit.
    state.time=Math.max(state.time,cue.end)
    state.turned=!state.turned
    if(reduced.matches)state.turn=state.turned?cue.turn:0
    update()
  }
  pause.onclick=()=>{state.paused=!state.paused;update()}
  again.onclick=()=>{state=replay();update()}
  reduced.onchange=()=>{state={...finish(),turned:state.turned,turn:state.turned?cue.turn:0};update()}
  function fit(target){
    target.size(stage.clientWidth,stage.clientHeight,Math.min(devicePixelRatio,2))
  }
  async function prepare(){
    const token=++serial,tall=portrait.matches
    try{
      const index=Number(tall)
      fields[index]??=field(tall)
      const [land,cast]=await Promise.all([fields[index],people])
      if(token!==serial)return
      const next=picture(canvas,tall,{...land,cast},tiles)
      fit(next)
      if(!movie){
        for(const _ of next.layers(state,true)){
          await new Promise(requestAnimationFrame)
          if(token!==serial)return
        }
      }
      movie=next
      canvas.hidden=controls.hidden=false
      update()
      root.dataset.ready=''
    }catch(error){
      if(token!==serial)return
      if(!movie)root.dataset.failed=''
      console.error(error)
    }
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume()}).observe(stage)
  new ResizeObserver(()=>{if(movie){fit(movie);draw()}}).observe(stage)
  portrait.onchange=prepare
  document.addEventListener('visibilitychange',resume)
  prepare()
}
