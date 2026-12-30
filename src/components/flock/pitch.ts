import type {Field} from './field.ts'
import type {Place,Patch} from './plan.ts'
export type Match=ReturnType<typeof match>
import {flockAt} from './plan.ts'
import {hz} from './gait.ts'
import {count,cue,openAngle} from './story.ts'
import {ease,mix} from './math.ts'
import {actors,marks} from './cast.ts'

// The corners fill first. A hooked line wraps around the centre circle,
// a second group cuts across the box and the last few linger near the gate.
const wide:Patch[]=[
  [625,920,1.21,1.46],[1382,872,1.12,1.48],[1144,462,1.12,1.64],[1319,563,1,1.52],
  [96,909,1.1,1.2],[383,900,1.11,1],[1002,862,1.06,.05],[1524,913,1,-.18],
  [1517,804,1,-1.3],[1205,699,1,1],[1468,647],[327,767,.93,.31],
  [178,724,1,-1.24],[444,743,1,1],[193,579,1,-.4],[282,606,.89,.08],
  [509,581,1,-1.3],[524,671,1,1],[315,464,1,-1.37],[664,361,.99,-.58],
  [197,516,1,-.9],[392,479],[468,447],[422,410],[530,514],[624,496],
  [570,454],[691,432],[788,410],[874,452],[973,405],[1039,337],
  [902,378],[-64,849,1,1.4],[898,379],[540,399],[469,383],[-208,657,1,-1.32],
  [-113,619,1,-.47],[-230,554,1,.93],[714,388],[752,342],[621,338],[690,322],
  [559,322],[854,361],[774,303],[681,322],[497,362],[817,316],
  [72,411],[76,547],[728,303],[1097,665],[106,491],[780,291],
  [-169,906,1.11,-1.19],[910,665],[594,743],[929,419]
]
const tall:Patch[]=[
  [248,1597,1.24,1.4],[697,1205,1.11,1.57],[406,966,1.12,1.56],[495,1084,.96,1.4],
  [68,1601,1.11,1.18],[562,1564,1.13,-1.13],[673,1621,1,.05],[683,1460],
  [-16,1486,1,-1.36],[190,1465,1,.95],[86,1478,1,-.27],[540,1420],[638,1362],[745,1368],
  [539,1351],[702,1263],[620,1271],[97,1360,1,-1.1],[-21,1340,1,.43],[45,1285,1,-.73],
  [-28,1168,1,-1.3],[88,1134,1,.99],[374,1107],[22,1116,1,1.22],[228,991],[308,960],
  [-24,986,1,-1.2],[152,986,.99,.43],[194,919],[64,951,.94,1.2],[58,828],[255,837],
  [470,1098],[161,770],[214,750],[290,734],[188,679],[90,684],
  [149,653],[249,696],[325,660],[167,623],[76,609],[265,615],
  [320,571],[201,598],[137,592],[93,553],[164,547],[229,552],
  [274,559],[61,568],[192,530],[245,531],[64,733],[341,1139],
  [435,823],[365,717],[189,810],[163,1100,1,-1.29]
]

export function match(scene:Field,number=count){
  const team=marks(scene)
  const {phone,angle,gap,local}=scene
  const patches:Patch[]=(phone?tall:wide).map(([x,y,k,a],i)=>{
    const bearing=[-1.12,.1,1.28,-.72,-1.38,.28,.95][i%7]
    return [...local(x,y),k,a??bearing]
  })
  const finish=cue.done-.93
  const obstacles:Place['obstacles']=Array.from({length:Math.ceil((finish+1)*hz)+1},(_,i)=>
    actors(scene,team,i/hz).filter(p=>!p.role.startsWith('fan')).map(p=>
      [...local(p.X,p.Y),p.role==='ball' ? .2:p.role==='push' ? .39:.43]))
  const leadPath:Place['leadPath']=(t,x,p,end)=>{
    // One forefoot over the chalk. Hold long enough to look back and bite.
    const step=ease(cue.gate-.18,cue.hoof-.24,t)*.84+ease(cue.hoof,cue.hoof+.31,t)*.66
    const go=ease(cue.follow-.09,end,t)
    const bend=Math.sin(go*Math.PI)
    return [mix(x,p.x,go)-bend*(phone?1.1:1.85),mix(step,p.y,go)]
  }
  // Keep the far edge of the waiting flock out of the title.
  const start:Place['start']=(id,x,y)=>[phone||!id?x:x+2.35*ease(-2,-8,y),y]
  // In the longer portrait view the sheep can take either side of the
  // centre circle. Let the small groups peel away before they slow to graze.
  const arcs:Record<number,number>={
    4:-.98,8:-1.12,10:-.67,18:-.93,20:-.64,23:-.29,
    9:1.06,17:1.24,19:.44,21:1.47,27:1.15,59:1.25,
    7:1.22,12:1.25,13:.83,15:.78,16:.52
  }
  const spread=(id:number,t:number)=>(arcs[id]??0)*ease(10,11.9,t)*(1-ease(12,13.55,t))
  const place={patches,obstacles,deep:phone,angle,leadPath,start,finish,spread:phone?spread:undefined}
  const door={gap,openAngle,walk:cue.walk,gateTime:cue.gate,follow:cue.follow,rush:cue.rush}
  return {team,flock:flockAt(place,door,number)}
}
