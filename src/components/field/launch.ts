import {field,duration} from './launch-field';
import {announceCounts,choices,defaults,goal,pay,report,timing,trouble,type Trouble,type Turn} from './launch-state';

export async function run(root:HTMLElement){
  const get=(selector:string)=>root.querySelector<HTMLElement>(selector)!;
  const picture=await field(root.querySelector('canvas')!);
  const phone=get('.phone'),result=get('.result'),status=get('[role=status]');
  const action=get('.pill-button'),summary=get('.summary');
  const [balloons,couples,extra]=root.querySelectorAll('[data-counts] b');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let state=report([]);
  let pending:Turn|undefined;
  const rules={...defaults};
  let problem:Trouble='clear';
  let elapsed=0,previous=0,request=0,visible=false;
  const groups=['key','crews','trouble'] as const;
  for(const id of groups){
    const buttons=get('[data-group='+id+']').querySelectorAll('button');
    buttons.forEach((button,i)=>button.onclick=()=>{
      // A setting always applies to the next payment. Settling the old
      // one first also keeps keyboard and pointer presses meaningful.
      if(pending)finish();
      if(state.done)return;
      if(id==='trouble')problem=choices[i];
      else rules[id]=i===1;
      buttons.forEach(b=>b.ariaPressed=String(b===button));
    });
  }

  function results(){
    const {done,won,missing,cause}=state;
    get('.settings').inert=done;
    summary.hidden=!done;
    phone.hidden=true;
    get('[data-start]').hidden=!!state.couples;
    get('[data-counts]').hidden=!state.couples;
    balloons.textContent=String(state.balloons);
    couples.textContent=String(state.couples);
    balloons.nextElementSibling!.textContent=state.balloons===1?'Balloon':'Balloons';
    couples.nextElementSibling!.textContent=state.couples===1?'Couple':'Couples';
    extra.textContent='€'+state.extra;
    problem='clear';
    get('[data-group=trouble]').querySelectorAll('button').forEach((button,i)=>{
      button.ariaPressed=String(!i);
      button.toggleAttribute('data-tried',!!i&&!missing.includes(choices[i]));
    });
    if(done){
      get('.summary h3').textContent=won?'Six couples, six balloons.':state.balloons>goal?
        (state.balloons-goal===1?'One empty basket.':(state.balloons-goal)+' empty baskets.'):'A quiet flight.';
      get('.summary p').textContent=missing.length?'Still to try: '+missing.map(id=>trouble[id].toLowerCase()).join(', ')+'.':
        won?'All three troubles tested. Each couple paid once.':'All three troubles tested. Try another morning with different rules.';
    }
    action.textContent=done?'Another morning':'Next couple pays';
    result.textContent=cause||'Set the rules, then choose trouble for the next couple.';
    const counts=announceCounts(state);
    const detail=state.morning.at(-1)?.trouble==='clear'?'':' — '+cause.slice(0,-1);
    const outcome=done&&missing.length?', still to try '+missing.map(id=>trouble[id].toLowerCase()).join(' and '):'';
    status.textContent=state.couples?counts+detail+outcome+'.':'';
  }

  function finish(){
    if(!pending)return;
    cancelAnimationFrame(request);
    state=report(state.morning,pending,true);
    pending=undefined;
    picture.paint(state.morning);
    if(state.done&&get('.settings').contains(document.activeElement))action.focus({preventScroll:true});
    results();
  }
  function tick(time:number){
    if(!pending)return;
    if(previous)elapsed+=time-previous;
    previous=time;
    if(elapsed>=duration(state.morning,pending))return finish();
    picture.paint(state.morning,pending,elapsed);
    const {again,retrying,radio,end}=timing(pending);
    const message=elapsed>=end?'':retrying&&elapsed>535&&elapsed<again?'No reply':
      radio&&elapsed>1280?'Job returns':retrying&&elapsed>=again?(elapsed<again+480?'Tapping again…':'Booked ✓'):'';
    phone.hidden=!message;
    if(phone.textContent!==message)phone.textContent=message;
    request=requestAnimationFrame(tick);
  }
  function resume(){
    cancelAnimationFrame(request);
    previous=0;
    if(visible&&!document.hidden&&pending)request=requestAnimationFrame(tick);
  }
  function showTurn(){
    // Tabbing here can leave the whole score below the fold. Only move
    // the page on activation, before the first frame or immediate result.
    action.focus({preventScroll:true});
    const nav=document.querySelector('[data-localnav]')?.getBoundingClientRect().bottom??0;
    const top=get('.painting').getBoundingClientRect().top;
    const bottom=Math.max(get('.totals').getBoundingClientRect().bottom,action.getBoundingClientRect().bottom);
    if(Math.round(top)>=nav&&Math.round(bottom)<=innerHeight)return;
    const fits=root.offsetHeight<=innerHeight-nav;
    root.scrollIntoView({block:fits?'start':'end',behavior:'instant'});
  }
  action.onclick=()=>{
    showTurn();
    if(pending)return finish();
    if(state.done){
      state=report([]);
      picture.paint(state.morning);
      results();
      return;
    }
    pending=pay(state.morning,rules,problem);
    if(reduced.matches)return finish();
    elapsed=0;
    get('.settings').inert=state.couples===goal-1;
    action.textContent='Show result now';
    result.textContent=(state.couples===goal-1?'Last couple':'Couple '+(state.couples+1)+' of '+goal)+' · '+trouble[problem];
    resume();
  };
  reduced.onchange=()=>{
    if(reduced.matches)finish();
    // The five earlier tracks change to stills, moving the game on the page.
    if(visible)requestAnimationFrame(()=>root.scrollIntoView({behavior:'instant'}));
  };
  document.addEventListener('visibilitychange',resume);
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    resume();
  }).observe(root);
  get('.view').hidden=get('.controls').hidden=false;
  root.classList.replace('loading','playing');
  results();
  function resize(){
    picture.resize();
    picture.paint(state.morning,pending,elapsed);
  }
  resize();
  // A direct link may resolve before the preceding tracks and fonts settle.
  if(location.hash==='#launch'&&root.getBoundingClientRect().top<innerHeight){
    document.fonts.ready.then(()=>root.scrollIntoView({behavior:'instant'}));
  }
  new ResizeObserver(resize).observe(get('.painting'));
}
