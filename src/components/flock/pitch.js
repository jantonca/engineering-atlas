import {flockAt} from './plan.js'
import {hz} from './gait.js'
import {count,cue,openAngle} from './story.js'
import {ease,mix} from './math.js'
import {actors,marks} from './cast.js'

// The corners fill first. A hooked line wraps around the centre circle,
// a second group cuts across the box and the last few linger near the gate.
const wide=[
  [625,920,1.21,1.46],[1382,872,1.12,1.48],[1144,462,1.12,1.64],[1319,563,1,1.52],
  [96,909,1.1,1.2],[383,900,1.11,1],[1002,862,1.06,.05],[1524,913,1,-.18],
  [1517,804,1,-1.3],[1205,699,1,1],[1468,647],[327,767,.93,.31],
  [178,724,1,-1.24],[444,743,1,1],[193,579,1,-.4],[282,606,.89,.08],
  [509,581,1,-1.3],[524,671,1,1],[315,464,1,-1.37],[664,361,.99,-.58],
  [197,516,1,-.9],[392,479],[468,447],[422,410],[530,514],[624,496],
  [570,454],[691,432],[788,410],[874,452],[973,405],[1039,337],
  [902,378],[764,382],[898,379],[540,399],[469,383],[536,351],
  [592,375],[632,405],[714,388],[752,342],[621,338],[690,322],
  [559,322],[854,361],[774,303],[681,322],[497,362],[817,316],
  [72,411],[76,547],[728,303],[1097,665],[106,491],[780,291],
  [528,402],[910,665],[594,743],[929,419]
]
const tall=[
  [248,1597,1.24,1.4],[697,1205,1.11,1.57],[406,966,1.12,1.56],[495,1084,.96,1.4],
  [64,1612,1.11,1.18],[562,1564,1.13,-1.13],[673,1621,1,.05],[682,1450],
  [48,1478],[167,1448],[65,1418],[558,1405],[638,1362],[745,1368],
  [572,1321],[706,1271],[611,1266],[63,1322],[110,1264],[177,1253],
  [47,1168],[135,1174],[374,1107],[69,1068],[212,1002],[301,987],
  [92,979],[151,986],[206,913],[116,919],[62,863],[220,847],
  [90,797],[152,781],[211,761],[278,748],[185,702],[101,725],
  [146,677],[251,696],[311,678],[180,643],[101,629],[263,627],
  [313,598],[207,598],[135,592],[95,558],[164,547],[229,552],
  [269,568],[61,612],[192,530],[245,531],[74,687],[82,892],
  [290,818],[360,715],[145,1060],[225,1141]
]

export function match(scene,number=count){
  const team=marks(scene)
  const {phone,angle,gap,local}=scene
  const patches=(phone?tall:wide).map(([x,y,k,a],i)=>{
    const bearing=[-1.12,.1,1.28,-.72,-1.38,.28,.95][i%7]
    return [...local(x,y),k,a??bearing]
  })
  const finish=cue.done-.93
  const obstacles=Array.from({length:Math.ceil((finish+1)*hz)+1},(_,i)=>
    actors(scene,team,i/hz).filter(p=>!p.role.startsWith('fan')).map(p=>
      [...local(p.X,p.Y),p.role==='ball' ? .2:p.role==='push' ? .33:.43]))
  function leadPath(t,x,p,end){
    // One forefoot over the chalk. Hold long enough to look back and bite.
    const step=ease(cue.gate-.18,cue.hoof-.24,t)*.84+ease(cue.hoof,cue.hoof+.31,t)*.66
    const go=ease(cue.follow-.09,end,t)
    const bend=Math.sin(go*Math.PI)
    return [mix(x,p.x,go)-bend*(phone?1.1:1.85),mix(step,p.y,go)]
  }
  // Keep the far edge of the waiting flock out of the title.
  const start=(id,x,y)=>[phone||!id?x:x+2.35*ease(-2,-8,y),y]
  const place={patches,obstacles,deep:phone,angle,leadPath,start,finish}
  const door={gap,openAngle,walk:cue.walk,gateTime:cue.gate,follow:cue.follow,rush:cue.rush}
  return {team,flock:flockAt(place,door,number)}
}
