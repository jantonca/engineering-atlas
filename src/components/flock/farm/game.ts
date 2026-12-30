import {reducedMotion,el} from '../../../scripts/sim'
import {planDay,fresh,initial,modes,messages,type Decision} from './day'
import {farmArt} from './extras'
import {gameView,moving,nextGap,activeGate} from './gameView'

export async function start(root:HTMLElement){
  const settings=initial(),art=await farmArt
  const day=planDay(art.tracks.lorry!)
  const get=(selector:string)=>root.querySelector<HTMLElement>(selector)!
  const canvas=root.querySelector('canvas')!
  const paint=gameView(canvas.getContext('2d',{alpha:false})!,art)
  const setup=get('[data-setup]'),play=get('[data-play]'),end=get('[data-end]')
  const clock=get('.day-clock'),message=get('[data-message]'),result=get('[data-result]')
  const action=(name:string)=>get('[data-action="'+name+'"]')
  const motion=matchMedia('(prefers-reduced-motion:reduce)')
  let answers=fresh(),state=day(settings),index=-1,progress=0
  let phase:'setup'|'question'|'manual'|'move'|'report'|'end'='setup'
  let stopAt=0,recalling=false
  let blink=0,lampOn=true
  let current:Decision|undefined,handle=0,last=0,elapsed=0,visible=false
  function draw(){
    const small=canvas.clientWidth<680
    const look=paint(settings,current,progress,{setup:phase==='setup',small,recalling,lampOn,
      question:phase==='question'?state.pending:undefined,night:phase==='end'?state.marks:undefined})
    if(index<0||phase==='end')return
    let time=messages[index][0]
    if(phase==='question'&&state.pending)time+=' · Gate '+state.pending.id+'?'
    else if(index===4)time+=' · Look '+look
    else if(recalling)time+=' · Farmer · Gate 2'
    else if(current?.i===index&&current.manual&&moving(current))time+=' · Farmer · Gate '+activeGate(current)
    if(clock.textContent!==time)clock.textContent=time
  }
  function fit(){
    const k=Math.min(2,devicePixelRatio,1700/canvas.clientWidth)
    const w=Math.round(canvas.clientWidth*k),h=Math.round(canvas.clientHeight*k)
    if(canvas.width===w&&canvas.height===h)return
    canvas.width=w;canvas.height=h
    draw()
  }
  // The five tracks above the game change height with the viewport.
  // Keep the reader's place only if a reflow actually moved the game.
  function position(){
    const {top,bottom}=root.getBoundingClientRect()
    return {top,bottom,page:top+scrollY,width:innerWidth,height:innerHeight}
  }
  let anchor=position()
  addEventListener('scroll',()=>{
    if(index>=0&&anchor.width===innerWidth&&anchor.height===innerHeight)anchor=position()
  },{passive:true})
  addEventListener('resize',()=>{
    const next=position()
    if(index>=0&&phase!=='end'&&anchor.bottom>0&&anchor.top<anchor.height&&Math.abs(next.page-anchor.page)>1){
      const change=next.top-anchor.top
      if(Math.abs(change)>1)scrollBy({top:change,behavior:'instant'})
    }
    anchor=position()
  })
  function buttons(names:string[],focus=false){
    const active=document.activeElement
    for(const b of play.querySelectorAll<HTMLElement>('[data-action]'))b.hidden=!names.includes(b.dataset.action!)
    if(focus||active instanceof HTMLElement&&active.hidden&&play.contains(active))action(names[0]).focus({preventScroll:true})
  }
  function show(which:HTMLElement){
    setup.hidden=which!==setup;play.hidden=which!==play;end.hidden=which!==end
    clock.hidden=which!==play
    get('[data-signs]').hidden=which!==setup
  }
  function cancel(){cancelAnimationFrame(handle);clearTimeout(blink);handle=0;last=0}
  function schedule(){
    cancel()
    if(!visible||document.hidden||reducedMotion())return
    if(phase==='move')handle=requestAnimationFrame(tick)
    if(phase==='question')blink=window.setTimeout(()=>{lampOn=!lampOn;draw();schedule()},500)
  }
  function tick(now:number){
    if(last)elapsed+=Math.min(80,now-last)
    last=now
    progress=Math.min(1,current?.halt?stopAt+(1-stopAt)*elapsed/1600:elapsed/(index===4?6800:5200))
    if(progress===1){finish();return}
    draw()
    handle=requestAnimationFrame(tick)
  }
  function finish(){
    cancel()
    phase='report';progress=1;elapsed=0
    draw()
    if(current===state.pickup&&!current?.halt){render(false);return}
    if(current?.escape&&!recalling){
      result.textContent=current.escape.line
      action('home').textContent='Bring them back'
      buttons(['home'])
      return
    }
    result.textContent=current!.line
    buttons(['next'])
  }
  function travel(focus=false,event=state.events[index]){
    current=event;phase='move';progress=0;elapsed=0
    let text=current.line
    if(recalling)text='The farmer is bringing the sheep back from the road…'
    else if(index===4)text='Checking the camera views…'
    else if(index===3&&current.gate)text='Opening for the lorry…'
    else if(current.manual&&index===0)text='The farmer opens gate 1 by hand…'
    else if(moving(current)&&current!==state.pickup)text=index===5?'The farmer is bringing them home…':'The flock is moving…'
    if(current.approval&&!recalling)text=current.approval+' '+text
    result.textContent=text
    buttons(moving(current)&&!reducedMotion()?['stop','next']:['next'],focus)
    if(reducedMotion()){finish();return}
    draw();schedule()
  }
  function render(focus:boolean,collect=false){
    cancel()
    recalling=false
    state=day(settings,answers)
    if(index===messages.length){
      phase='end';show(end);draw()
      const questions=state.questions.length
      const title=get('[data-end] h3')
      title.textContent='The day ended with '+questions+' question'+(questions===1?'':'s')+'.'
      get('[data-end] ol').replaceChildren(...state.events.map(e=>{
        const row=el('li','')
        row.append(el('time','',messages[e.i][0]),e.line)
        return row
      }))
      get('[data-end] p').textContent=state.summary
      title.focus({preventScroll:true})
      root.scrollIntoView({block:'start',behavior:'instant'})
      return
    }
    const [time,who,text]=messages[index]
    message.textContent=time+' · '+who+': “'+text+'”'
    const pickup=index===1?state.pickup:undefined
    if(collect&&pickup){travel(focus,pickup);return}
    const q=state.pending
    if(q?.i===index||index===5){
      const ask=q?.i===index
      phase=ask?'question':'manual'
      current=ask?undefined:state.events[index-1];progress=ask?0:1;lampOn=true
      if(!ask)action('home').textContent='Bring them home'
      result.textContent=ask?(pickup?pickup.line+'\n':'')+q.text+'\nReason: '+q.reason+'.':'The assistant timed out. Use the normal gate control.'
      buttons(ask?['yes','no']:['home'],true);draw();schedule()
    }else travel(focus)
  }
  function advance(){
    if(phase==='move'&&(current===state.pickup||current?.escape&&!recalling)){finish();return}
    index++;render(false,true)
  }
  function replay(){
    index=0;answers=fresh();show(play);render(true)
    root.scrollIntoView({block:'start',behavior:'instant'})
    anchor=position()
  }
  for(const [j,b] of root.querySelectorAll<HTMLButtonElement>('.gate').entries()){
    b.onclick=()=>{
      const next=modes[(modes.indexOf(settings.gates[j])+1)%modes.length]
      settings.gates[j]=next;b.querySelector('strong')!.textContent=next
      draw()
    }
  }
  for(const b of setup.querySelectorAll<HTMLButtonElement>('.segmented button')){
    b.onclick=()=>{
      if(b.dataset.read)settings.own=b.dataset.read==='own'
      else settings.looks=Number(b.dataset.looks) as 0|3|8
      for(const a of b.parentElement!.children)a.setAttribute('aria-pressed',String(a===b))
    }
  }
  get('[data-start]').onclick=get('[data-replay]').onclick=replay
  get('[data-change]').onclick=()=>{
    cancel();index=-1;current=undefined;phase='setup';show(setup);draw()
    get('.gate').focus({preventScroll:true});root.scrollIntoView({block:'start',behavior:'instant'})
  }
  for(const name of ['yes','no'])action(name).onclick=()=>{
    answers.yes.push(name==='yes');render(true)
  }
  action('home').onclick=()=>{recalling=index===3;travel(true)}
  action('stop').onclick=()=>{
    answers.stops[index]=nextGap(current!,progress)
    state=day(settings,answers);current=state.events[index]
    stopAt=progress;elapsed=0
    result.textContent='Stopping at the next gap and letting the way clear…'
    buttons(['next'])
    schedule()
  }
  action('next').onclick=advance
  motion.onchange=()=>{
    if(phase==='move'&&motion.matches){finish();return}
    if(phase==='question'){lampOn=true;draw()}
    schedule()
  }
  document.addEventListener('visibilitychange',schedule)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(root)
  get('[data-live]').hidden=false;get('[data-table]').hidden=true
  new ResizeObserver(fit).observe(canvas)
  fit()
}
