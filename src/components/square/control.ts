import { play, reducedMotion, el } from '../../scripts/sim';
import { image,surface } from './surface';
import { act, clients, deal, groups, probe, start, stations, used, type Cause, type Action } from './game';
import { layout, paintGame, type Person, type Trial, type View } from './gathering';
import type { Draw } from './paint';
import pack from './plates/game.webp?url';
import bounds from './plates/game.json';

const tiles:Record<string,number[]>=bounds;
const outcome=(t:Trial)=>'Umbrella: '+(t.umbrella?'yes':'no')+'. Report: '+(t.report?'yes':'none')+'.';
const reason:Record<Cause,string>={
  page:'The in-app page failed at every rack, so those visitors got no umbrella.',
  locks:'Both browsers failed only at the far rack because its locks were stuck.',
  reports:'The page and racks worked. Only the in-app reports were lost.',
};

export async function run(root:HTMLElement){
  const get=<T extends HTMLElement=HTMLElement>(s:string)=>root.querySelector<T>(s)!;
  const canvas=get<HTMLCanvasElement>('canvas');
  const ctx=canvas.getContext('2d',{alpha:false});
  if(!ctx)throw Error('Canvas unavailable');
  const sheet=await image(pack);
  // The regular square already decoded the walking frames. A static game
  // needs only a single stance from the compact sheet.
  let walk:Draw|undefined;
  const animate=async()=>{walk=(await surface(canvas)).draw};
  if(!reducedMotion())await animate();
  const draw:Draw=(name,x,y,k=1,a=1,f=1,height=1)=>{
    if(!tiles[name]&&walk){
      ctx.setTransform(1,0,0,1,0,0);
      walk(name,x,y,k,a,f);
      return;
    }
    const [u,v,w,h,dx,dy]=tiles[name]??tiles['legs0-2'];
    ctx.globalAlpha=a;
    ctx.setTransform(f,0,0,1,x,y);
    ctx.drawImage(sheet,u,v,w,h,dx*k,dy*k*height,w*k,h*k*height);
  };
  const sort=[...root.querySelectorAll<HTMLButtonElement>('[data-sort]')];
  const selects=root.querySelectorAll('select');
  const status=get('.result'), foot=get('.foot'), labels=get('.breakdown');
  const again=get('button[data-again]'), history=get('.trials');
  let bag:Cause[]=[],round:ReturnType<typeof start>, view:View, people:Person[]=[];
  let trial:Trial|undefined;
  let message='';
  let cancel=()=>{};
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  function present(){
    status.textContent=message;
    get('.account strong').textContent=used(round);
    const check=view==='check';
    const by=view==='rack'||view==='browser'?view:null;
    get('.headline').hidden=!!by||check;
    get('h3').textContent=round.revealed||round.key?'The first 60 taps':'What happened to these 12?';
    labels.hidden=!by&&!check;
    if(by||check){
      const counts=by?groups(round.cause,by):stations.map((name,i)=>{
        const sample=round.checked.slice(i*4,i*4+4);
        return {name,total:sample.length,missing:sample.filter(t=>!t.report).length};
      });
      labels.replaceChildren(...counts.map(({name,total,missing})=>{
        const line=el('span','',name);
        line.append(el('b','',missing+' of '+total+' missing'));
        return line;
      }));
      labels.style.gridTemplateColumns=by==='browser'?'1fr 2fr':'repeat(3,1fr)';
    }
    if(check){
      const missing=round.checked.map((p,i)=>p.report?-1:i%2);
      const which=missing.includes(1)?'Both browsers have gaps.':'In-app reports missing.';
      foot.textContent=round.done?'Next 12 · All dry · 12 reports':which+' Top row: in-app.';
    }else if(trial)foot.textContent='Staff test · '+stations[trial.rack]+' rack · '+clients[trial.browser]+' browser';
    else if(round.key)foot.textContent='Staff are handing out umbrellas.';
    else if(round.revealed)foot.textContent=round.cause==='reports'?'All 60 are dry.':'12 people got wet.';
    else foot.textContent='Mist hides the 12 people with no report.';
  }
  function change(next:View,ms:number){
    cancel();
    view=next;
    const last=people;
    people=layout(round,view);
    const entering=view==='check';
    const walking=last.length===people.length;
    const from=walking&&!entering?last:people.map(p=>({...p,y:p.y-490}));
    sort.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sort===view)));
    get('[data-act=key]').setAttribute('aria-pressed',String(round.key));
    labels.hidden=true;
    get('.headline').hidden=view!=='start';
    foot.textContent='';
    const target=people;
    const paint=(t:number)=>{
      const frame=paintGame(draw,from,target,t,trial,round.key);
      // A second press can interrupt a crossing. Keep the real positions
      // so the next walk starts where the last one stopped.
      people=frame;
    };
    if(!ms||reducedMotion()){
      paint(1);
      present();
      return;
    }
    status.textContent='';
    cancel=play(ms,1,t=>paint(t/ms),present);
  }
  motion.addEventListener('change',()=>{if(motion.matches)change(view,0);else if(!walk)void animate()});
  function reset(){
    const draw=deal(bag,Math.random(),round?.cause);
    bag=draw.remaining;
    round=start(draw.cause);
    trial=undefined;
    history.replaceChildren();
    selects.forEach(s=>s.selectedIndex=0);
    message='Find out who got wet. You can open the racks with a key while you investigate.';
    get('.play').hidden=false;
    again.hidden=true;
    change('start',0);
  }
  sort.forEach(b=>b.addEventListener('click',()=>{
    const by=b.dataset.sort as 'browser'|'rack';
    trial=undefined;
    message=groups(round.cause,by).map(g=>g.name+' · '+g.missing+' of '+g.total+' missing').join('. ')+'.';
    change(by,1250);
  }));
  get('[data-tap]').addEventListener('click',()=>{
    const browser=selects[0].selectedIndex, rack=selects[1].selectedIndex;
    const tap=probe(round,{browser,rack});
    round=tap.round;
    trial={browser,rack,...tap.result};
    const test=clients[browser]+' · '+stations[rack]+' · '+outcome(trial);
    history.prepend(el('li','',test));
    if(history.children.length>2)history.lastElementChild!.remove();
    message=outcome(trial)+' '+(trial.report?'Compare another browser or rack.':
      round.cause==='reports'?'The 12 with missing reports are dry.':round.key?'Staff are keeping people dry by hand.':'The 12 with missing reports got wet.');
    change(view==='check'?'start':view,650);
  });
  root.querySelectorAll<HTMLButtonElement>('[data-act]').forEach(button=>button.addEventListener('click',()=>{
    const action=button.dataset.act as Action;
    const before=round;
    round=act(before,action);
    trial=undefined;
    if(action==='key'){
      message='Everyone has an umbrella now. Earlier misses still count. Staff tests still use the automatic locks.';
      change(view==='check'?'start':view,820);
      return;
    }
    const missing=round.checked.filter(p=>!p.report).length;
    if(round.done){
      message=reason[round.cause]+(round.spent?' '+round.spent+' people got wet.':
        ' Nobody got wet. A missing report alone cannot tell you who got an umbrella.');
      get('.play').hidden=true;
      again.hidden=false;
      again.focus({preventScroll:true});
    }else{
      message='Next 12 · '+(round.spent-before.spent)+' got wet. '+missing+' reports are missing.'+(round.key?' The key is keeping people dry.':'');
    }
    change('check',900);
  }));
  again.addEventListener('click',()=>{reset();sort[0].focus({preventScroll:true})});
  reset();
  root.classList.add('running');
  get('.desk').hidden=false;
}
