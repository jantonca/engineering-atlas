import { advance, phone, press, replay } from './phone';
import { ease } from './walk';
import { surface } from './surface';

export function opening(root:HTMLElement){
  const small=matchMedia('(max-width: 680px), (max-aspect-ratio: 1/1)');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const canvas=root.querySelector('canvas')!;
  const pause=root.querySelector<HTMLButtonElement>('.pause')!;
  const rewind=root.querySelector<HTMLButtonElement>('.replay')!;
  const ask=root.querySelector<HTMLButtonElement>('.ask')!;
  const answer=root.querySelector<HTMLElement>('.answer')!;
  const live=root.querySelector<HTMLElement>('[role=status]')!;
  const caption=root.querySelector<HTMLElement>('[data-caption]')!;
  const arrival=caption.textContent;
  let play=replay(reduce.matches);
  let wind=0, last=0, raf=0, generation=0;
  let paused=false, visible=false;
  let paint:Awaited<ReturnType<typeof surface>>|undefined;
  let previous=-1;

  function render(){
    if(!paint)return;
    const frame=phone(play);
    const close=frame.opening?1-ease((play.time-2.58)/1.25):0;
    if(close!==previous){
      root.style.setProperty('--close',String(close));
      previous=close;
    }
    paint(frame,wind,close);
    if(ask.textContent!==frame.action)ask.textContent=frame.action;
    if(answer.textContent!==frame.text)answer.textContent=frame.text;
    if(live.textContent!==frame.announcement)live.textContent=frame.announcement;
    const description=!frame.finished?'':frame.opening?arrival:
      `All seven look towards the ${frame.look}.`;
    if(caption.textContent!==description)caption.textContent=description;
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
    if(visible&&paint&&!paused&&!document.hidden&&!reduce.matches)raf=requestAnimationFrame(tick);
  }
  function update(){
    if(reduce.matches&&(document.activeElement===pause||document.activeElement===rewind)){
      ask.focus({preventScroll:true});
    }
    pause.parentElement!.hidden=reduce.matches;
    pause.toggleAttribute('data-paused',paused);
    pause.title=paused?'Resume animation':'Pause animation';
    pause.setAttribute('aria-label',pause.title);
    render();
    schedule();
  }
  pause.onclick=()=>{paused=!paused;update();};
  rewind.onclick=()=>{
    paused=false;
    play=replay();
    wind=0;
    update();
  };
  ask.onclick=()=>{
    play=press(play,reduce.matches||paused);
    update();
  };
  reduce.onchange=()=>{
    paused=false;
    if(reduce.matches)play=advance(play,Infinity);
    if(paint)update();
  };
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    schedule();
  }).observe(root);
  document.addEventListener('visibilitychange',schedule);

  function resize(){
    if(!paint)return;
    const width=canvas.clientWidth, height=canvas.clientHeight;
    const density=Math.min(devicePixelRatio,2,2120/width,1720/height);
    canvas.width=Math.round(width*density);
    canvas.height=Math.round(height*density);
    render();
  }
  new ResizeObserver(resize).observe(root);
  async function mount(){
    const version=++generation;
    try{
      const next=await surface(canvas,small.matches);
      if(version!==generation)return;
      paint=next;
      canvas.hidden=ask.hidden=false;
      resize();
      root.dataset.loaded='ready';
      update();
    }catch{
      if(version!==generation)return;
      paint=undefined;
      schedule();
      root.dataset.loaded='failed';
      canvas.hidden=ask.hidden=pause.parentElement!.hidden=true;
      answer.textContent=live.textContent=phone(replay(true)).text;
      caption.textContent=arrival;
      root.style.removeProperty('--close');
      previous=-1;
    }
  }
  small.onchange=mount;
  mount();
}
