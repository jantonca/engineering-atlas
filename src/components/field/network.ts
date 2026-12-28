import {jobs} from './morning.ts';

export const phone=['pattern','launch time','launch place','status'];
export const tablet=['burner','gas','basket','passengers','weight','ropes','launch time'];
export const family=['pattern','height','photo'];
export const record=[...new Set([...phone,...tablet,...family,
  'booking number','flight','date','duration','pilot','crew','wind','forecast',
  'temperature','visibility','landing place','check-in time','capacity','altitude limit','fuel reserve','trailer'])];

export const listReads=1;
export const pilotReads=jobs.length;
export const before=listReads+pilotReads,batched=listReads+1;

export const services=[
  {name:'Booking',ms:300},
  {name:'Wind',ms:400},
  {name:'Launch place',ms:350},
];
export const slowest=Math.max(...services.map(service=>service.ms));
export const card=['pattern','launch place','wind','status'];
export function confirmation(beat:number){
  return ['Chevron · East field',beat===2?'Wind: not available':'Wind: 6 km/h',beat===3?'Checking payment':'Booked ✓'];
}

// Each arrow is a complete round trip. The remote endpoint can also
// receive a single combined question and perform the chain locally.
export const chain=['Which flight?','Which album?','Which photos?'];
export const near=10,far=280;
export const routes=[
  [near,...chain.map(()=>far)],
  [near,...chain.map(()=>far)],
  [far,...chain.map(()=>near)],
  [near,far,...chain.map(()=>near)],
  [near],
];
export function duration(trips:number[]){return trips.reduce((a,b)=>a+b,0)}
export function formula(beat:number){
  const trips=routes[beat];
  const n=chain.length;
  const parts=trips.slice(0,-n).map(String);
  if(trips.length>n)parts.push(n+' × '+trips.at(-1));
  return (parts.length?parts.join(' + ')+' = ':'')+duration(trips)+' ms';
}
