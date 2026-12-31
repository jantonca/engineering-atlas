import {interval,noon,point,signed,range} from './waiting.ts'
import {choice,draw,register,type Flag} from './season.ts'

export const choices=[
  {name:'gate',question:'Who gets which map?',options:['Visitors pick','Draw for each person','Draw for each group']},
  {name:'tower',question:'What stops the test?',options:['Nothing','A broken wall']},
  {name:'exit',question:'What do you count?',options:['Clicks at the exit','Groups from the list']},
  {name:'board',question:'When do you decide?',options:['At the first good look','After four weekends']}
] as const
export type Plan={gate:0|1|2;tower:0|1;exit:0|1;board:0|1}
export const first:Plan={gate:0,tower:0,exit:0,board:0}
export const sound:Plan={gate:2,tower:1,exit:1,board:1}
export type Step='gate'|'wall'|'noon'|'count'|'end'

// Invented group records, compressed by speed, device and arrival time.
// Each cell counts [groups, out in time on paths, out in time with a shortcut].
// The personal draw reports the first phone, even when the group followed
// another phone. The two maps are indexed separately in every pair.
type Cell=readonly [number,number,number]
type Pair=Record<Flag,Cell>
type Batch={speed:'fast'|'slow';phone:'old'|'new';when:'noon'|'later';plans:[Pair,Pair,Pair]}
const pair=(old:Cell,fresh:Cell):Pair=>({old,new:fresh})
const batches:Batch[]=[
  {speed:'fast',phone:'new',when:'noon',plans:[
    pair([12,10,10],[28,24,24]),pair([20,15,15],[20,18,18]),pair([20,16,16],[20,19,19])]},
  {speed:'slow',phone:'new',when:'noon',plans:[
    pair([28,12,12],[12,7,7]),pair([20,7,7],[20,13,13]),pair([20,6,6],[20,12,12])]},
  {speed:'fast',phone:'new',when:'later',plans:[
    pair([378,302,323],[902,752,849]),pair([640,521,556],[640,530,582]),pair([640,512,551],[640,537,606])]},
  {speed:'slow',phone:'new',when:'later',plans:[
    pair([902,361,460],[378,166,282]),pair([640,277,393],[640,279,414]),pair([640,264,345],[640,290,495])]},
  {speed:'fast',phone:'old',when:'later',plans:[
    pair([60,48,51],[120,101,113]),pair([90,74,78],[90,75,82]),pair([90,72,77],[90,76,85])]},
  {speed:'slow',phone:'old',when:'later',plans:[
    pair([120,48,63],[60,26,44]),pair([90,37,53],[90,38,57]),pair([90,30,47],[90,26,64])]}
]

function tally(plan:Plan,map:Flag,noon:boolean){
  let total=0,out=0,fast=0,lost=0
  for(const row of batches){
    if(noon&&row.when!=='noon')continue
    const [n,paths,lane]=row.plans[plan.gate][map]
    if(!plan.exit&&map==='new'&&row.phone==='old'){lost+=n;continue}
    if(row.speed==='fast')fast+=n
    total+=n
    out+=plan.tower?paths:lane
  }
  // The child comes out in time twice, once without the hat.
  if(!plan.exit&&!noon&&map==='old'){total++;out++}
  return {total,out,fast,lost}
}
// Carry the gate's tickets through every shot. Only the personal draw
// gives the parents separate flags. The first phone belongs to the father.
const gates=[
  {shot:'choice',booth:'basket',restart:'Visitors pick from the baskets again.'},
  {shot:'together',booth:'draw',restart:'Each phone draws a map again.'},
  {shot:'lottery',booth:'draw',restart:'The drum draws a fresh flag for each group.'}
] as const
function tickets(gate:Plan['gate']){
  const maps=gate===0?choice:draw
  const breaker=gate===0?'Runners':'Family'
  return {
    gate:gates[gate],maps,breaker,mother:gate===1?'old':undefined,
    parade:[['runner',maps.Runners],['mate',undefined],['teen',maps.Teenagers],['student',maps['Father and child']]],
    ledger:register.map(({id,name})=>({id,name,flag:maps[name]}))
  } as const
}
export type Tickets=ReturnType<typeof tickets>

export function season(plan:Plan){
  const entry=tickets(plan.gate)
  const early=!plan.board,broken=!plan.tower
  const old=tally(plan,'old',early),fresh=tally(plan,'new',early)
  const gain=point(100*(fresh.out/fresh.total-old.out/old.total))
  const issue=plan.gate!==2?'gate':broken?'wall':early?'noon':!plan.exit?'count':null
  // The first mistake explains the outcome. Separately, a count of clicks
  // cannot support a group interval, even if the evening count was skipped.
  const showNoonRange=plan.gate===2&&!broken&&plan.exit===1
  const why=plan.gate===0?'Faster groups picked the new map. A draw for each group would mix them.':
    plan.gate===1?'Two phones split one family. A draw for each group would give them one map.':
    broken?'Both sides used the hole. Stopping at the first broken wall would protect the comparison.':
    early?'The farm stopped because the gain looked good. It should have waited four weekends.':
    !plan.exit?'Clicks lost groups and counted one twice. The list would have exposed both mistakes.':
    'The range crosses the price of the work. The decision is open, so a person must weigh the risk.'
  const estimate=issue?null:interval(old.total,old.out,fresh.out)
  const report=signed(gain)+' points'
  const uncertainty=estimate?'Range '+range(estimate)+'.':
    showNoonRange?'The draw was fair. The range of '+range(noon)+' assumes the farm chose when to stop before it saw the results.':
    issue==='noon'?'No range. A range covers chance, but clicks can count one group twice.':
    'No range. A range can account for chance, but it cannot fix an unfair comparison.'
  const steps:Step[]=early?['gate','wall','noon','end']:['gate','wall','noon','count','end']
  const missed=early?'Nobody saw the evening count or the later results.':''
  const messages:Record<Step,string>={
    gate:['The faster groups choose the new map.','The parents draw different maps. The report uses the first phone, even if they follow the other one.','The drum mixes fast and slow groups on both sides.'][plan.gate],
    wall:broken?'The new map cuts a lane. Groups with the old map use it too.':'The horn stops the test. The farm fixes the route and starts the four weekends over.',
    noon:early?'The farm opens the bottle and stops at noon.':'The gain looks big. The farm puts the cork back and waits.',
    count:plan.exit?'The list reveals the missing groups. The farm fixes the loading problem and starts a new four-weekend test. '+entry.gate.restart:'The farm counts the share of clicks in time. One group clicks twice. The counter misses everyone waiting at the gate.',
    end:missed?why+' '+missed:why
  }
  return {plan,tickets:entry,early,broken,showNoonRange,steps,old,fresh,gain,issue,estimate,why,missed,report,uncertainty,messages}
}
export type Season=ReturnType<typeof season>
