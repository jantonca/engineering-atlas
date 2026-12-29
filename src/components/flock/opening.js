import {advance,cue,replay,finish,result} from './story.js'
import {field} from './field.js'
import {picture} from './picture.js'
import boxes from './plates/tiles.json'
import cast from './plates/people.webp?url'
import tall from './plates/tall.webp?url'
import wide from './plates/wide.webp?url'
import tallFence from './plates/tall-fence.webp?url'
import wideFence from './plates/wide-fence.webp?url'

async function image(url){
  // Decode the large plates off the main thread before the first draw.
  const response=await fetch(url)
  if(!response.ok)throw new Error(`Could not load ${url} (${response.status})`)
  return createImageBitmap(await response.blob())
}

// The layout may change during preparation. Keep at most one worker per view,
// and reuse its drawings and paths if a phone turns back again.
function prepareArt(phone){
  return new Promise((resolve,reject)=>{
    const worker=new Worker(new URL('./prepare.js',import.meta.url),{type:'module'})
    worker.onmessage=({data})=>{
      worker.terminate()
      performance.measure('Flock sprites',{start:performance.now()-data.elapsed})
      resolve(data)
    }
    worker.onerror=event=>{worker.terminate();reject(event.error??new Error(event.message))}
    worker.postMessage(phone)
  })
}

export function opening(root){
  const get=s=>root.querySelector(s)
  const canvas=get('canvas'),stage=get('.stage-art')
  const controls=get('.actions'),pause=get('.pause'),again=get('.again'),whistle=get('.whistle')
  const status=get('[role=status]')
  const portrait=matchMedia('(max-aspect-ratio:1/1) and (min-height:501px), (max-width:440px)')
  const reduce=matchMedia('(prefers-reduced-motion:reduce)')
  const players=image(cast),art=[]
  let movie,visible=false,raf,last,serial=0
  let width,height,density
  let state=reduce.matches?finish():replay()

  function draw(){
    const beat=state.time<cue.message?'match':state.time<cue.done?'request':'done'
    if(root.dataset.beat!==beat)root.dataset.beat=beat
    movie.draw(state)
  }
  function tick(now){
    // update() already painted the starting frame. Set the clock only
    // after it has been shown, even on a slow load or returning to the tab.
    if(last===undefined){
      last=now
      raf=requestAnimationFrame(tick)
      return
    }
    const dt=(now-last)/1000
    last=now
    const hadWhistle=state.whistle!==null
    state=advance(state,dt)
    if(hadWhistle&&state.whistle===null)status.textContent=''
    draw()
    if(!state.paused||state.whistle!==null)raf=requestAnimationFrame(tick)
  }
  function resume(){
    cancelAnimationFrame(raf)
    last=undefined
    if(!movie||!visible||document.hidden||reduce.matches)return
    if(!state.paused||state.whistle!==null)raf=requestAnimationFrame(tick)
  }
  function update(){
    if(!movie)return
    if(reduce.matches&&[pause,again].includes(document.activeElement))whistle.focus({preventScroll:true})
    pause.hidden=again.hidden=reduce.matches
    pause.title=state.paused?'Resume':'Pause'
    pause.setAttribute('aria-label',pause.title)
    if(reduce.matches)whistle.setAttribute('aria-pressed',String(state.whistle!==null))
    else whistle.removeAttribute('aria-pressed')
    const announcement=state.whistle!==null?result:''
    if(status.textContent!==announcement)status.textContent=announcement
    draw()
    resume()
  }
  whistle.onclick=()=>{
    state.whistle=state.whistle===null?(reduce.matches?1:0):null
    update()
  }
  again.onclick=()=>{state=replay();update()}
  pause.onclick=()=>{state.paused=!state.paused;update()}
  reduce.onchange=()=>{
    state=reduce.matches?finish():replay()
    update()
  }
  function fit(){
    width=stage.clientWidth
    height=stage.clientHeight
    density=Math.min(2,devicePixelRatio)
    movie.size(width,height,density)
  }
  function resize(){
    if(!movie)return
    if(stage.clientWidth===width&&stage.clientHeight===height&&Math.min(2,devicePixelRatio)===density)return
    fit()
    draw()
  }
  async function prepare(){
    const token=++serial
    const scene=field(portrait.matches)
    try{
      const variant=Number(scene.phone)
      art[variant]??=Promise.all([
        image(scene.phone?tall:wide),image(scene.phone?tallFence:wideFence),players,prepareArt(scene.phone)
      ])
      const [land,fence,people,{paths,pages}]=await art[variant]
      if(token!==serial)return
      movie=picture(canvas,scene,paths,{land,fence,people,boxes},pages)
      canvas.hidden=controls.hidden=false
      fit()
      update()
      root.dataset.ready=''
    }catch(error){
      if(token!==serial)return
      if(!movie)root.dataset.ready='failed'
      console.error(error)
    }
  }
  portrait.onchange=prepare
  new ResizeObserver(resize).observe(stage)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume()}).observe(stage)
  document.addEventListener('visibilitychange',resume)
  prepare()
}
