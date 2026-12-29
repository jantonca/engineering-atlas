import {el,reducedMotion} from '../../scripts/sim';
import {journey,scenery} from './journey';
import {loadImages,paintFrame} from './player';
import {limit,num,total} from './budget';
import {guests,visitorLabel,chatSize,pack,send,type Choice,type Result} from './game';
import {uphill,springs} from './story';

const destinations={station:'At the station',pool:'In the pool',bench:'At the tourist office',
  door:'At the closed door',lift:'At the ski lift',snow:'In deep snow',hollow:'At the empty hollow'};
export async function start(root:HTMLElement){
  const narrow=matchMedia('(max-width:960px) and (min-height:740px)');
  const background=(s:boolean)=>['journey','evening','last'].map(name=>(s?'m-':'')+name);
  let small=narrow.matches;
  const assets=await loadImages([...scenery,...background(small)]);
  const get=(q:string)=>root.querySelector<HTMLElement>(q)!;
  const form=root.querySelector('form')!,canvas=root.querySelector('canvas')!;
  const button=root.querySelector('button')!,map=get('.marks'),stage=get('.play');
  const answer=get('[data-answer]'),why=get('[data-reason]'),live=get('.play .visually-hidden');
  let i=0,t=0,result:Result|undefined,finished=false;
  const history:string[]=[];
  let choice:Choice;
  function draw(){
    stage.classList.toggle('finished',finished);
    if(result&&t>0&&t<1){
      const n=Math.max(0,Math.ceil((t-.11)*pieces.length/.65));
      answer.textContent=pieces.slice(0,n).join('');
    }
    const text=t===1?result?.answer:answer.textContent;
    paintFrame(canvas,map,assets,journey(i,choice,result,t,finished,small,text??'',map.clientWidth));
  }
  async function changeView(){
    const portrait=narrow.matches;
    try{
      await loadImages(background(portrait),assets);
      if(narrow.matches===portrait){small=portrait;draw()}
    }catch{
      // The previous composition stays playable if a new plate fails.
    }
  }
  narrow.addEventListener('change',changeView);
  function weigh(){
    const data=new FormData(form);
    choice={rule:data.has('rule'),winter:data.has('winter'),summer:data.has('summer'),bus:data.has('bus'),
      chat:data.get('chat') as Choice['chat'],space:Number(data.get('space'))};
    const tokens=total(pack(i,choice));
    get('.load b').textContent=num(tokens);
    get('.load').classList.toggle('over',tokens>limit);
    draw();
  }
  function ask(reset:boolean){
    result=undefined;
    finished=false;
    t=0;
    if(reset)form.reset();
    const visitor=guests[i];
    get('.eyebrow').textContent=visitorLabel(i);
    get('h3').textContent=visitor.ask;
    get('[data-chat]').hidden=!visitor.history;
    get('[data-chat] span').textContent=num(chatSize(i));
    get('.result').hidden=true;
    get('.load').hidden=false;
    get('.result ol').replaceChildren();
    button.textContent='Send the cabin';
    form.style.visibility='';
    weigh();
    if(document.activeElement===button){
      live.textContent=visitor.name+'. '+visitor.ask;
      form.querySelector('input')!.focus({preventScroll:true});
    }
  }
  let raf=0,last=0,inView=true;
  let pieces:string[]=[];
  function complete(){
    cancelAnimationFrame(raf);
    if(!result)return;
    t=1;
    draw();
    answer.textContent=result.answer;
    why.textContent=result.why;
    const destination=destinations[result.place];
    get('.result strong').textContent=destination;
    live.textContent=destination+'. '+(result.excerpt?result.excerpt+'. ':'')+result.answer+(result.place==='snow'?'… ':' ')+result.why;
    button.textContent=result.right?(i===guests.length-1?'Join them':'Next visitor'):'Try again';
  }
  function tick(now:number){
    if(!inView||document.hidden||t>=1||!result)return;
    if(last)t=Math.min(1,t+(now-last)/Math.max(2600,pieces.length*164));
    last=now;
    if(t===1||reducedMotion())return complete();
    draw();
    raf=requestAnimationFrame(tick);
  }
  function resume(){
    cancelAnimationFrame(raf);
    last=0;
    if(result&&t<1&&inView&&!document.hidden)raf=requestAnimationFrame(tick);
  }
  function depart(){
    result=send(i,choice);
    pieces=result.answer===springs?[...uphill]:result.answer.match(/[^ \n]+[ \n]*/g)??[];
    form.style.visibility='hidden';
    get('.result').hidden=false;
    get('.result strong').textContent='On the way';
    get('[data-excerpt]').textContent=result.excerpt??'';
    button.textContent='Finish walk';
    answer.textContent=why.textContent=live.textContent='';
    if(result.place==='station'||reducedMotion()||innerHeight<=440)complete();
    else resume();
  }
  function next(){
    history.push(guests[i].name+' — '+['Open-air pool','In before closing','Pool bus','Shallow side','Office, then pool'][i]);
    if(i<guests.length-1){
      i++;
      ask(true);
      return;
    }
    finished=true;
    get('.eyebrow').textContent='Wednesday · Dusk';
    get('h3').textContent='All seven in the warm water.';
    get('.result strong').textContent='Five journeys';
    get('.result ol').replaceChildren(...history.map(s=>el('li','',s)));
    live.textContent=get('h3').textContent+' '+history.join('. ');
    get('.load').hidden=true;
    why.textContent=answer.textContent='';
    button.textContent='Play again';
    draw();
  }
  button.onclick=()=>{
    if(finished){i=0;history.length=0;ask(true)}
    else if(!result)depart();
    else if(t<1)complete();
    else if(result.right)next();
    else ask(false);
    if(innerHeight<=440&&innerWidth<760){
      (result?button:form).scrollIntoView({block:result?'end':'start',behavior:'instant'});
    }else stage.scrollIntoView({block:'nearest',behavior:'instant'});
  };
  form.onchange=weigh;
  ask(true);
  // The phone may have turned while the initial images were loading.
  if(small!==narrow.matches)await changeView();
  new ResizeObserver(()=>{
    const d=Math.min(2,devicePixelRatio);
    canvas.width=Math.round(map.clientWidth*d);
    canvas.height=Math.round(map.clientHeight*d);
    draw();
  }).observe(map);
  new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;resume()}).observe(map);
  document.addEventListener('visibilitychange',resume);
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',()=>{
    if(result&&t<1&&reducedMotion())complete();
  });
}
