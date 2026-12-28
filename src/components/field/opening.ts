import { advance, press, scene, start, again, pay } from './booking';
import { surface } from './surface';
import type {View} from './stage';

export function opening(root:HTMLElement){
  const small=matchMedia('(max-width: 900px), (max-aspect-ratio: 6/5)');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const canvas=root.querySelector('canvas')!;
  const copy=root.querySelector<HTMLElement>('.copy')!;
  const desk=root.querySelector<HTMLElement>('.desk')!;
  const pause=root.querySelector<HTMLButtonElement>('.pause')!;
  const replay=root.querySelector<HTMLButtonElement>('.replay')!;
  const action=root.querySelector<HTMLButtonElement>('.action')!;
  const result=root.querySelector<HTMLElement>('.result')!;
  const status=root.querySelector<HTMLElement>('[role=status]')!;
  let play=start(true,reduce.matches);
  let paint:Awaited<ReturnType<typeof surface>>|undefined;
  let view:View;
  let visible=false, paused=false, ready=false;
  let last=0, wind=0, raf=0;
  let state='';
  let mountedSmall=small.matches;

  function render(){
    if(!paint||!view)return;
    const frame=scene(play);
    paint(view,frame,wind);
    root.toggleAttribute('data-paid',frame.payments===2);
    if(state!==frame.state){
      action.textContent=frame.action;
      action.setAttribute('aria-disabled',String(frame.state==='waiting'));
      result.textContent=frame.result;
      status.textContent=frame.announcement;
      state=frame.state;
    }
    const t=play.time;
    action.toggleAttribute('data-tap',play.auto&&[pay,again].some(at=>t>at-.18&&t<at));
  }
  function tick(now:number){
    const delta=last?Math.min(.08,(now-last)/1000):0;
    last=now;
    wind+=delta;
    play=advance(play,delta);
    render();
    raf=requestAnimationFrame(tick);
  }
  function schedule(){
    cancelAnimationFrame(raf);
    last=0;
    if(visible&&ready&&paint&&!document.hidden&&!reduce.matches&&!paused)raf=requestAnimationFrame(tick);
  }
  function resize(){
    if(!paint||small.matches!==mountedSmall)return;
    const {width,height}=canvas.getBoundingClientRect();
    if(!width||!height)return;
    const portrait=small.matches;
    const caption=copy.offsetTop+copy.offsetHeight;
    const panel=desk.offsetTop<caption ? 52 : height-desk.offsetTop+20;
    const k=portrait?Math.min(width/1080,Math.max(1,height-caption-panel)/1120):
      Math.min(width/1850,height/970);
    const density=Math.min(2,(portrait?1480:940)/height,2300/width);
    const pixels=Math.round(width*density), rows=Math.round(height*density);
    if(canvas.width!==pixels)canvas.width=pixels;
    if(canvas.height!==rows)canvas.height=rows;
    view={w:width/k,h:height/k,small:portrait,bottom:portrait?panel/k:48,copy:caption/k};
    render();
  }
  function controls(){
    if(reduce.matches&&[pause,replay].includes(document.activeElement as HTMLButtonElement)){
      action.focus({preventScroll:true});
    }
    pause.parentElement!.hidden=reduce.matches;
    pause.setAttribute('aria-pressed',String(paused));
    pause.title=paused?'Resume animation':'Pause animation';
  }
  function update(){
    controls();
    render();
    schedule();
  }
  pause.onclick=()=>{paused=!paused;update();};
  replay.onclick=()=>{
    paused=false;
    play=start(true);
    wind=0;
    update();
  };
  action.onclick=()=>{
    const next=press(play,reduce.matches||paused);
    if(next===play)return;
    play=next;
    if(!play.time)wind=0;
    update();
  };
  reduce.onchange=()=>{
    paused=false;
    if(reduce.matches)play=advance(play,Infinity);
    update();
  };
  document.addEventListener('visibilitychange',schedule);
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    schedule();
  }).observe(root);
  const observer=new ResizeObserver(resize);
  async function mount(){
    const portrait=small.matches;
    ready=false;
    schedule();
    try{
      const next=await surface(canvas,portrait);
      if(small.matches!==portrait)return;
      mountedSmall=portrait;
      paint=next;
      canvas.hidden=false;
      desk.hidden=false;
      controls();
      observer.disconnect();
      observer.observe(canvas);
      observer.observe(copy);
      observer.observe(desk);
      // Let the first paint and the initial ResizeObserver notification
      // finish before the playback clock starts.
      requestAnimationFrame(()=>{
        if(paint!==next)return;
        ready=true;
        schedule();
      });
    }catch{
      if(small.matches!==portrait)return;
      root.classList.add('still');
      canvas.hidden=desk.hidden=true;
      paint=undefined;
      schedule();
    }
  }
  small.onchange=mount;
  mount();
}
