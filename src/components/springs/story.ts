import {answers,question} from './phone.ts';

export {question};
export const uphill=answers[0].pieces;
export const downhill=answers[2].pieces;
export const springs=uphill.join('');
export const pool=downhill.join('');

// Teaching distributions after each successive prefix. “Others” groups the tail.
function fork(a:string,b:string,c:string,shares:number[]){
  return [a,b,c,'others'].map((word,i)=>({word:word.trim(),share:shares[i]}));
}
const first=fork(uphill[1],downhill[1],'outdoor',[31,27,22,20]);
export const forks=[
  first,
  fork('water',uphill[2],'tubs',[20,55,15,10]),
  fork(uphill[3],'ing','ays',[86,7,3,4]),
  fork('can','lie',uphill[4],[18,9,65,8]),
  fork('near',uphill[5],'just',[25,32,24,19]),
  fork(uphill[6],'metres','km',[57,22,12,9]),
  fork(uphill[7],'from','away',[58,24,11,7]),
];
export const villageForks=[
  first,
  fork('is',downhill[2],'pool',[21,46,23,10]),
  fork(downhill[3],'two','a',[47,14,31,8]),
  fork('open',downhill[4],'indoor',[35,40,18,7]),
  fork(downhill[5],'bath','spa',[67,15,10,8]),
  fork('near',downhill[6],'by',[22,52,14,12]),
];
// The fictional visit is a Wednesday in the winter season.
const visit='2026-01-14';
export const notice={
  season:'This winter',name:'Village pool',kind:'Open air',degrees:34,depth:'Left side shallow, right side deep.',
  opens:'10:00',closes:'20:00',closed:'Tuesdays',start:'2025-12-01',end:'2026-03-31',
};
export const summer={...notice,season:'Last summer',opens:'09:00',closes:'21:00',start:'2025-06-01',end:'2025-08-31'};
export const skating='Can we go ice skating?';
// The two semantic matches are given in this example. Recency is a separate filter.
export function search(query:string,date:string|null=visit){
  if(query!==question)return [];
  return [notice,summer].filter(item=>date===null||(item.start<=date&&date<=item.end));
}
export const hours=(item:typeof notice)=>item.opens+' to '+item.closes;
export const source=[
  notice.name+'. '+notice.kind+', '+notice.degrees+'\u00a0°C.',
  'Open '+hours(notice)+'.','Closed on '+notice.closed+'.',notice.depth,
].join('\n');
export const reply='The village pool. '+notice.kind+', '+notice.degrees+'\u00a0°C, open until '+notice.closes+' today.';
export const formal='The village pool is an open-air facility. The water temperature is '+notice.degrees+'\u00a0°C. Today the pool closes at '+notice.closes+'.';
export const noMatch="I can't find a notice about skating. The tourist office can help.";
export const honest="I don't know. Ask the tourist office.";
export const marks=[
  {answer:'Blank',points:[0,0]},
  {answer:'Wrong',points:[0,-1]},
  {answer:'Lucky guess',points:[1,1]},
];
