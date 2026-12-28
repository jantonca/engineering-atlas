import { departures } from './trace';
import { spans, checkedTaps, answers, taps, wet, nearDry, racks, browsers, shower, slow, quiet, budget, quick, late, target, threshold, allowed, showerMinutes, recentMinutes } from './counts';

function label(title: string, result: string, x: number, y: number, mobileX: number, mobileY: number, at = .65, resultAt = at) {
  return {title, result, x, y, mobileX, mobileY, at, resultAt};
}
const [near, left, far, chat, others] = [...racks,...browsers].map(r => `${r.wet} of ${r.total} wet`);
export const audience = [
  [label(`${taps} taps`, `${answers} umbrellas`, 17, 24, 50, 14, 0)],
  [label(racks[0].name, near, 88, 34, 70, 43),
   label(racks[1].name, left, 20, 44, 23, 45),
   label(racks[2].name, far, 21, 19, 57, 11)],
  [label('Near rack', `${wet} wet`, 43, 46, 70, 43),
   label('Same rack', `${nearDry} dry`, 88, 34, 74, 69.1)],
  [label(browsers[0].name, chat, 84, 76, 65, 76),
   label(browsers[1].name, others, 84, 31, 46, 6.5)],
  [label('1 · In-app browser', 'No umbrella', 75, 34, 50, 64, .34, .405),
   label('2 · Usual browser', 'Umbrella opens', 75, 68, 50, 82, .575, .81)],
];

const call = label('Call','',35.6,85.1,27.4,87.4,0);
export const budgetLabels = [
  [label('Good tap',quick+' seconds',79,44,50,73,.23)],
  [label('Miss',late+' seconds',79,44,50,73,.13)],
  [label('Good taps',target+' of 100',88,40,50,6.5)],
  [label('Error budget',budget+' misses',84,44,50,7)],
  [label(shower.remaining+' left',wet+' of '+budget+' · '+shower.spent+'%',84,44,50,7)],
];
export const alertLabels = [
  [label('3 days',slow.misses+' wet · '+slow.spent+'% of budget',84,21,47,6,.14,.56),
    label('Next working day','Ticket',84,42,50,16,.66)],
  [label(showerMinutes+' minutes',wet+' wet · '+shower.spent+'% of budget',84,21,30,8,.57),
    label('Call at',threshold+' misses',84,42,77,8,.35),call],
  [label(slow.misses+' of '+slow.attempts.toLocaleString('en-US')+' · 3 days',slow.percent+'% ÷ '+allowed+'% = '+slow.rate,84,22,19,6),
    label(wet+' of '+taps+' · '+showerMinutes+' min',shower.percent+'% ÷ '+allowed+'% = '+shower.rate,84,42,56,6)],
  [label('1 of 1 failed','Burn rate '+quiet.rate,84,21,50,6),
    label('Budget used','1 of '+budget,84,42,50,16.5)],
  [label('Last hour',wet+' wet',84,21,72,8,.43),
    label('Last '+recentMinutes+' minutes','0 wet',84,42,24,8,.65),call],
];

const locations = [[38,83,84,85],[61,12,13,10],[56,71,39,53],[79,82,84,69]];
function records(failed:boolean){
  return spans.map(({name,seconds},i)=>{
    const [x,y,mx,my]=locations[i];
    const result=failed?(i?'No record':'Stopped here'):seconds+' s';
    return label(name,result,x,y,failed&&i===2?35:mx,my,failed?.22+.054*i:departures[i]);
  });
}
export const traceLabels=[
  records(false),records(true),
  [label('TypeError','Promise.withResolvers is not a function',50,30,50,33,.64),
   label('Step','Unlock, before the request',50,48,50,48.5,.64),
   label('Browser','In-app',50,63,50,61,.64),
   label('Release','This morning',50,76,50,72.5,.64)],
  [label('Same error',wet+' taps',14,14,50,5.5,.66)],
];
export const incidentLabels=[
  [label('Leads','',6.5,14,29,66,.46),label('Repairs','',20,12,73,66,.54),label('Informs','',11,52,21,93,.61)],
  [label('Page still broken',wet+' people dry',13,9,50,5.5,.68)],
  [label('Restored','Yesterday’s page',76,54,50,94,.63)],
  [label('In-app browser',checkedTaps+' of '+checkedTaps,13,10,50,5.5,.687)],
  [label('Budget used',wet+' of '+budget,13,10,65,6,.67)],
];
