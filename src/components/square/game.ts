import { checkedTaps, budget } from './counts.ts';

export const causes = ['page','locks','reports'] as const;
export type Cause = typeof causes[number];
export type Action = Cause | 'key';
export const stations = ['Near','Left','Far'] as const;
export const clients = ['In-app','Other'] as const;
export type Grouping = 'rack' | 'browser';
export type Tap = { rack:number; browser:number };
export const total = 60;
export const unconfirmed = 12;

// Draw from the remaining showers. The caller supplies randomness.
export function deal(remaining:readonly Cause[], random:number, previous?:Cause){
  const pool = remaining.length ? remaining : causes;
  // A new set of three should not open with the shower just played.
  const choices = remaining.length ? pool : pool.filter(c=>c!==previous);
  const cause = choices[Math.floor(random*choices.length)];
  return {cause, remaining:pool.filter(c=>c!==cause)};
}

// Staff test the automatic path even when a person is handing out umbrellas.
export function testTap(cause:Cause, {rack,browser}:Tap) {
  const umbrella = !(cause==='locks' && rack===2 || cause==='page' && browser===0);
  const report = umbrella && !(cause==='reports' && browser===0);
  return {umbrella,report};
}

export function audience(cause:Cause){
  // Each pair is [in-app, other] at one rack.
  const distribution = cause==='locks' ? [[4,20],[4,20],[2,10]] : [[4,16],[4,16],[4,16]];
  return distribution.flatMap((pair,rack)=>pair.flatMap((n,browser)=>
    Array.from({length:n},()=>({rack,browser,...testTap(cause,{rack,browser})}))));
}

export function groups(cause:Cause,by:Grouping){
  const people=audience(cause);
  return (by==='rack'?stations:clients).map((name,id)=>{
    const group=people.filter(p=>p[by]===id);
    return {name,total:group.length,missing:group.filter(p=>!p.report).length};
  });
}

export function start(cause:Cause){
  return {cause,key:false,revealed:false,spent:audience(cause).filter(p=>!p.umbrella).length,
    checked:[] as ReturnType<typeof testTap>[],done:false};
}
export type Round=ReturnType<typeof start>;

export function probe(round:Round,tap:Tap){
  const result=testTap(round.cause,tap);
  return {round:{...round,revealed:round.revealed||!result.report},result};
}

export function act(round:Round,action:Action):Round{
  if(round.done)return round;
  if(action==='key')return {...round,key:true};
  const checked=Array.from({length:checkedTaps},(_,i)=>{
    if(action===round.cause)return {umbrella:true,report:true};
    // Two visitors per browser at each rack. A manual handout generates no automatic report.
    const tap=testTap(round.cause,{rack:Math.floor(i/4),browser:i%2});
    return {...tap,umbrella:tap.umbrella||round.key};
  });
  const misses=checked.filter(p=>!p.umbrella).length;
  // A key can keep everyone dry even if the page fails. Missing reports
  // alone tell us nothing about the twelve visitors behind the mist.
  return {...round,checked,spent:round.spent+misses,revealed:round.revealed||misses>0,
    done:checked.every(p=>p.umbrella&&p.report)};
}
export const used = (round:Round)=> (round.revealed || round.done ? round.spent : '?')+' of '+budget;

export function checkMessage(round:Round){
  const wet=round.checked.filter(p=>!p.umbrella).length;
  const missing=round.checked.filter(p=>!p.report).length;
  return 'Next '+checkedTaps+' · '+wet+' got wet. '+missing+' reports are missing.'+(round.key?' Staff have opened the racks.':'');
}
