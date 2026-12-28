import {price} from './booking.ts';
import {chevron,jobs,pattern,retry} from './morning.ts';

// One cloth per couple, even if the book ends up with two entries for them.
export const passengers=[chevron,3,9,1,5,11];
export const fabrics=passengers.map(pattern);
export const goal=fabrics.length;
export const trouble={
  clear:'Nothing goes wrong',request:'Lose the request',
  reply:'Lose the reply',radio:"Cut the crew's radio",
};
export type Trouble=keyof typeof trouble;
export const choices=Object.keys(trouble) as Trouble[];
export const rules={
  key:['New key for each tap','One key for each payment'],
  crews:['Start every job','Check the booking number first'],
};
export type Rules={key:boolean;crews:boolean};
export const defaults:Rules={key:false,crews:false};
export type Turn={trouble:Trouble;bookings:string[];launches:string[]};
export type Morning=readonly Turn[];

export function pay(morning:Morning,rules:Rules,problem:Trouble):Turn{
  const lost=problem==='request'||problem==='reply';
  const receipt=lost?retry([problem==='request'?'request lost':'reply lost','delivered'],rules.key):retry(['delivered']);
  const start=morning.reduce((n,turn)=>n+turn.bookings.length,0);
  const bookings=jobs.slice(start,start+receipt.entries.length);
  // A radio failure repeats the same delivery. A second charge produces
  // a distinct booking, so neither crew can identify it as a duplicate.
  const deliveries=problem==='radio'?[...bookings,...bookings]:bookings;
  const launches=rules.crews?[...new Set(deliveries)]:deliveries;
  return {trouble:problem,bookings,launches};
}

export function totals(morning:Morning){
  const couples=morning.length;
  const balloons=morning.reduce((n,t)=>n+t.launches.length,0);
  const payments=morning.reduce((n,t)=>n+t.bookings.length,0);
  const extra=(payments-couples)*price;
  const missing=choices.filter(id=>id!=='clear'&&!morning.some(t=>t.trouble===id));
  const done=couples===goal;
  return {couples,balloons,payments,extra,missing,done,won:done&&!missing.length&&balloons===goal&&!extra};
}

export function announceCounts({couples,balloons,extra}:ReturnType<typeof totals>){
  const people=couples===1?'couple':'couples';
  const craft=balloons===1?'balloon':'balloons';
  return `${couples} ${people} ready, ${balloons} ${craft} and €${extra} charged by mistake`;
}

function consequence(morning:Morning,missing:Trouble[]){
  const {trouble:problem,bookings,launches}=morning.at(-1)!;
  if(bookings.length>1)return 'After “No reply” a new key gave crews two bookings, '+bookings.join(' and ')+'.';
  if(launches.length>1)return 'Starting every job sent two crews for '+bookings[0]+' after the radio cut out.';
  if(problem==='reply')return 'After “No reply” the same key brought back '+bookings[0]+' at no extra cost.';
  if(problem==='request')return '“No reply” led to a retry, and only that tap reached the hut.';
  if(problem==='radio')return 'When the job came back, the crew saw that '+bookings[0]+' was done.';
  const left=goal-morning.length;
  if(!left)return 'All '+goal+' couples are in the air.';
  if(left===1)return 'One couple left. Watch which baskets lift off.';
  if(!missing.length)return 'All three tested. '+left+' couples are still waiting.';
  const suggestion=missing[(morning.length-1)%missing.length];
  return bookings[0]+' is ready. Still to try: '+trouble[suggestion].toLowerCase()+'.';
}

// The field can be midway through a turn. The report knows only about
// turns that have finished, including when the reader skips the motion.
export function report(morning:Morning,turn?:Turn,finished=false){
  const shown=turn&&finished?[...morning,turn]:morning;
  const counts=totals(shown);
  return {morning:shown,...counts,cause:shown.length?consequence(shown,counts.missing):''};
}

export function timing(turn:Turn){
  const retrying=turn.trouble==='request'||turn.trouble==='reply';
  const radio=turn.trouble==='radio';
  const first=turn.trouble==='request'?1740:310;
  const again=retrying?1430:radio?1490:0;
  const second=again+310;
  const end=Math.max(first+960,again?second+(turn.launches.length>1?960:430):0);
  return {first,again,second,end,retrying,radio};
}
