import {couples,price,scene,start} from './booking.ts';
import {clamp} from './stage.ts';

export const opening=scene(start(true,true));
export const jobs=Array.from({length:couples},(_,i)=>'B-'+String(i+1).padStart(2,'0'));
export const booking=jobs[6], duplicate='B-'+opening.balloons, key='key 7f3a…';
export const changedPrice=300;
export const chevron=jobs.indexOf(booking);
export function pattern(i:number){return i===chevron?-1:i<chevron?i:i-1}

// The chevron couple alone wear the green hat. Keep every other pattern
// with the same passengers in the queue, the game and the distant flights.
const outfits=[2,3,4,1,5,4,2,3,2,1,5];
export function outfit(fabric:number){return fabric===-1?0:outfits[fabric]}

// One buyer and one intended payment. Lost requests never reach the book.
// A lost reply changes what the phone knows, never what the server saved.
type Delivery='request lost'|'reply lost'|'delivered';
export function retry(attempts:Delivery[],keyed=true){
  const entries:string[]=[];
  let reply='';
  for(const attempt of attempts){
    if(attempt!=='request lost'&&(!keyed||!entries.length)){
      entries.push(entries.length?duplicate:booking);
    }
    reply=attempt==='delivered'?'Booked ✓':'No reply';
  }
  return {entries,reply,total:entries.length*price};
}

export const crews=3, minutes=10, rounds=Math.ceil(jobs.length/crews), tries=3;
export const countWord=(n:number)=>['zero','one','two','three','four'][n]??String(n);
export function finish(ready:ReadonlySet<string>,job:string){
  return new Set(ready).add(job);
}
export function shift(progress:number){
  const elapsed=rounds*clamp(progress);
  const completed=Math.floor(elapsed);
  const startMinutes=5*60+50;
  const time=startMinutes+completed*minutes;
  const clock=[Math.floor(time/60),time%60].map(v=>String(v).padStart(2,'0')).join(':');
  let ready=new Set<string>();
  const line=jobs.map((job,i)=>{
    const lift=clamp(elapsed-Math.floor(i/crews));
    if(lift===1)ready=finish(ready,job);
    return {lift,job,crew:i%crews};
  });
  return {clock,clockMinutes:startMinutes+elapsed*minutes,progress:elapsed/rounds,line,ready,waiting:line.length-ready.size};
}
export const starts={
  retry:[0,.17,.32,.5,.79],
  queue:[0,.15,.28,.64,.82],
  contract:[0,.17,.33,.51,.755],
  composition:[0,.22,.45,.635,.82],
  placement:[0,.26,.38,.68,.85],
};
export type Decision=keyof typeof starts;

export function moment(kind:Decision,beat:number,t:number){
  const queue=kind==='queue';
  const attempts:Delivery[]=[];
  const keyed=queue||beat>2;
  if(queue){
    if(beat>0||t>=.19)attempts.push('delivered');
  }else{
    if(beat!==4&&(beat===1||beat===2||t>=(keyed?.26:.19)))attempts.push('reply lost');
    if((beat===2&&t>=.22)||(beat===3&&t>=.49))attempts.push('delivered');
  }
  const saved=retry(attempts,keyed);
  // Rest briefly after each group lands on the clock mark.
  const raw=rounds*clamp(t/.64);
  const progress=(Math.floor(raw)+clamp((raw%1)/.87))/rounds;
  const field=shift(beat===2?progress:beat===3?1:0);
  const repeat=queue&&beat===3&&t>=.59;
  const standing=repeat?finish(field.ready,booking):field.ready;
  return {saved,field,standing,repeat};
}
