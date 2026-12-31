import {choices,first,season,type Plan,type Step} from './game.ts'
import {loadArt} from './scroll.ts'
import {stage,type Art} from './stage.ts'
import {picture,stations} from './gamePicture.ts'
import {lateSigns} from './lateSigns.ts'
import {noon,signed,amount} from './waiting.ts'

const names={gate:'At the gate',wall:'At the first wall',noon:'Saturday noon',count:'The evening count',end:'The report and the maze'}
export async function start(root:HTMLElement){
  const get=<T extends HTMLElement=HTMLElement>(selector:string)=>root.querySelector<T>(selector)!
  const small=matchMedia('(max-width:960px)'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
  const panels=[...root.querySelectorAll<HTMLElement>('.panel')]
  const heading=get('h3'),farm=get('.farm'),words=get('.notes'),status=get('[role=status]')
  const instructions=status.textContent
  const sets=[...root.querySelectorAll('fieldset')]
  const next=get('[data-next]'),back=get('[data-back]'),again=get('[data-again]'),change=get('[data-change]')
  let active=0,index=-1,a=season(first),step:Step|undefined
  let art:Art=await loadArt(small.matches,true)
  let elapsed=0,previous=0,request=0,visible=false,last=''
  const duration=()=>step==='count'||step==='wall'?3900:2400
  function render(){
    const m=small.matches,end=step==='end'
    const t=!step||end||reduce.matches?1:Math.min(1,elapsed/duration())
    const w=end?(m?740:600):m?390:1100
    for(const [i,panel] of panels.entries()){
      if(panel.hidden)continue
      const canvas=panel.querySelector('canvas')!,d=Math.min(2,devicePixelRatio)
      const cw=Math.round(canvas.clientWidth*d),ch=Math.round(canvas.clientHeight*d)
      if(!cw||!ch)continue
      if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
      const c=canvas.getContext('2d',{alpha:false})!
      const k=Math.min(cw/w,ch/510)
      const tx=(cw/k-w)*.5,ty=(ch/k-510)*.5
      c.setTransform(k,0,0,k,k*tx,k*ty)
      const s=stage(c,art,m,t,tx,ty,w)
      if(step)picture(s,a,step,i)
      else stations(s,active)
    }
    const labels:{text:string;x:number;y:number;size:number;style:string}[]=[]
    if(step==='noon'&&t>.66){
      const landscape=m&&farm.clientHeight<300
      labels.push(...lateSigns('wait',0,.81,m,{landscape,showRange:a.showNoonRange}))
    }
    if(end){
      const rows=[a.report,'Old '+amount(a.old.out)+' of '+amount(a.old.total),'New '+amount(a.fresh.out)+' of '+amount(a.fresh.total)]
      rows.forEach((text,i)=>labels.push({text,x:w/2,y:166+(i-1)*65,size:i?29:37,style:'chalk'}))
    }
    const key=w+JSON.stringify(labels)
    if(last!==key){
      words.replaceChildren(...labels.map(l=>{
        const el=document.createElement('span')
        el.textContent=l.text;el.className=l.style
        el.style.cssText='left:'+l.x*100/w+'%;top:'+l.y*100/510+'%;font-size:max(13px,'+l.size*100/w+'cqw)'
        return el
      }))
      last=key
    }
  }
  function tick(time:number){
    request=0
    if(!visible||document.hidden)return
    if(previous)elapsed+=time-previous
    previous=time
    render()
    if(elapsed<duration()&&!reduce.matches)request=requestAnimationFrame(tick)
  }
  function resume(){
    cancelAnimationFrame(request);previous=0
    if(reduce.matches)elapsed=duration()
    render()
    if(step&&step!=='end'&&elapsed<duration()&&visible&&!document.hidden)request=requestAnimationFrame(tick)
  }
  function alignStep(){
    const offset=parseFloat(getComputedStyle(heading).scrollMarginTop)
    scrollTo({top:scrollY+heading.getBoundingClientRect().top-offset,behavior:'instant'})
  }
  function show(focus=true){
    const m=small.matches
    step=index<0?undefined:a.steps[index]
    const end=step==='end'
    heading.textContent=step?names[step]:m?'Choice '+(active+1)+' of 4':'Your four choices'
    panels[1].hidden=!end
    get('.stations').hidden=!!step
    farm.classList.toggle('planning',!step);farm.classList.toggle('split',end)
    sets.forEach((set,j)=>set.hidden=m&&j!==active)
    back.hidden=!!step||!m||!active
    again.hidden=change.hidden=!end
    next.hidden=end
    next.textContent=step||m&&active<3?'Next':'Play the season'
    if(end){
      const reason=document.createElement('strong')
      reason.textContent=a.why
      const score=document.createElement('span')
      score.className='visually-hidden'
      score.textContent=' '+a.report+'. '
      status.replaceChildren(reason,score,a.uncertainty+(a.missed?' '+a.missed:''))
    }else status.textContent=step?(step==='noon'?signed(noon.value)+' points. ':'')+a.messages[step]:
      instructions
    resume()
    if(focus){
      heading.focus({preventScroll:true})
      alignStep()
    }
  }
  function go(n:number){index=n;elapsed=0;show()}
  next.onclick=()=>{
    if(index<0){
      if(small.matches&&active<3){active++;show();return}
      const plan={...first}
      for(const [j,{name}] of choices.entries()){
        const n=Number(sets[j].querySelector<HTMLInputElement>(':checked')!.value)
        if(name==='gate')plan.gate=n as Plan['gate']
        else plan[name]=n as 0|1
      }
      a=season(plan)
    }
    go(index+1)
  }
  back.onclick=()=>{active=Math.max(0,active-1);show()}
  again.onclick=()=>go(0)
  change.onclick=()=>{active=0;go(-1)}
  const fallback=get('.fallback')
  const focused=fallback.contains(document.activeElement)
  fallback.hidden=true
  get('.play').hidden=false
  show(false)
  if(focused)heading.focus({preventScroll:true})
  new ResizeObserver(render).observe(farm)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume()}).observe(root)
  document.addEventListener('visibilitychange',resume)
  reduce.addEventListener('change',resume)
  // Reflowing five scroll scenes can move the game by several screens.
  // The observer still describes the previous viewport during resize.
  window.addEventListener('resize',()=>{
    if(!visible)return
    const rect=root.getBoundingClientRect()
    if(rect.bottom<=0||rect.top>=innerHeight)alignStep()
  })
  small.addEventListener('change',async()=>{
    const m=small.matches
    const focused=sets.findIndex(set=>set.contains(document.activeElement))
    if(focused>=0)active=focused
    show(false)
    const updated=await loadArt(m,true)
    if(m===small.matches){art=updated;render()}
  })
}
