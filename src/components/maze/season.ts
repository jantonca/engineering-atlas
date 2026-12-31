import type {maps} from './play.ts'

export type Flag=keyof typeof maps
export type Lesson='assignment'|'success'|'counting'
export const clock=45, oldRate=60, gain=2, targetRate=oldRate+gain
export const boardLines=[`Out within ${clock} min`,`Worth it from +${gain} points`,'No wall may break']
export const places=25
const missing=[4,13,21]
export const assigned=1500, reported=1320
export const absent=assigned-reported
export const groups=[
  'Family','Runners','Grandparents','Teenagers','Father and child',
  'Joggers','Cousins','Neighbours'
] as const
export type Group=typeof groups[number]
// Two different examples at the ticket window. A fresh draw in the second
// season is independent of this first list.
export const choice:Record<Group,Flag>={
  Family:'old',Runners:'new',Grandparents:'old',Teenagers:'new',
  'Father and child':'old',Joggers:'new',Cousins:'old',Neighbours:'old'
}
export const draw:Record<Group,Flag>={
  Family:'new',Runners:'old',Grandparents:'old',Teenagers:'new',
  'Father and child':'old',Joggers:'new',Cousins:'old',Neighbours:'new'
}
export const register=groups.map((name,i)=>({name,id:11+i,flag:draw[name]}))
export const returnVisit=register.find(row=>row.name==='Family')!
export const shortcut=register.find(row=>row.name==='Grandparents')!
export const rows=(['old','new'] as const).map(flag=>Array.from({length:places},(_,i)=>({
  id:i+1+(flag==='new'?places:0),flag,back:flag==='old'||!missing.includes(i)
})))
export const waiting=rows[1].filter(place=>!place.back)
// None of these pairs returned a flag at the rail. Keep their faces
// together from the first distant lights through the next draw.
export const lateVisitors=[
  {leader:'hiker',other:'climber'},
  {leader:'painter',other:'weaver'},
  {leader:'guardian',other:'sleepy'}
] as const
const nextDraw:Flag[]=['old','new','old']
export const checkout=rows.flatMap(row=>row.slice(0,4))
// The camera sees only these six check-ins before the full rail.
export const leftEnd=[[true,false,false],[true,false,true]]
export const checkIns=[
  {role:'elder',other:'friend',row:0,index:1,time:.24},
  {role:'teacher',other:'junior',row:1,index:1,time:.51},
  {role:'teen',other:'kid',row:0,index:2,time:.78},
]
export const visitorsAtExit=[.18,.445,.71]
export const clickCount=(t:number)=>Number(t>=.16)+Number(t>=.7)
export const returned=places-waiting.length
export const numbers={
  old:assigned.toLocaleString('en-US'),fresh:reported.toLocaleString('en-US'),
  total:(assigned+reported).toLocaleString('en-US')
}
export const beats={
  assignment:['choice','lottery','together','return','shortcut'],
  success:['clicks','cost','plan','horn','turn'],
  counting:['hat','list','holes','wait','restart']
} as const
export const printAt={
  assignment:[.54,.83,.36,.83,.705],
  success:[.71,.8,.49,.445,.85],
  counting:[.84,.74,.78,.7,.75]
}
// Only a new test can change a returning group's flag. The first season's
// hole and the two clicks do not affect the second season's register.
export function outcome(kind:Lesson,i:number,t:number){
  const shot=beats[kind][i]
  return {
    shot,
    maps:shot==='choice'?choice:draw,
    splitPhones:shot==='together'&&t<.68,
    stopped:shot==='horn'&&t>=.35,
    broken:shot==='shortcut'||shot==='cost'||shot==='clicks'||(shot==='horn'&&t>=.3),
    clicks:shot==='hat'?clickCount(t):0,
    showTotals:shot==='holes'&&t>=.58,
    lateFlags:shot==='restart'&&t>.1?nextDraw:waiting.map(r=>r.flag)
  }
}
// Two-sided binomial tail under independent 50:50 draws. Use the central
// probability as a common scale to avoid factorials or very small powers.
export function probability(){
  const n=assigned+reported
  let total=1,tail=0,weight=1
  for(let i=n/2+1;i<=n;i++){
    weight*= (n-i+1)/i
    total+=2*weight
    if(i>=assigned)tail+=2*weight
  }
  return tail/total
}
