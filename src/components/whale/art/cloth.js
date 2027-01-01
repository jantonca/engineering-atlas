import {p,l,e,r,n,many,rect,g,at,o,layer,url,clip,mask,grad,radial,rnd,ink,milk,navy,deep,leather,brass,ochre,sun,gold,define} from './brush.js'
export function cloth(add,{coarse=false}={}){
// Each section runs from the spine to the throat. The last two entries
// set the bow of its rib, seen obliquely from the street.
const sections=[
 [107,439,107,439,0,0],[126,386,119,532,-26,0],
 [187,349,198,624,-67,4],[288,311,302,690,-59,22],
 [415,266,428,739,-29,36],[548,210,562,775,5,38],
 [689,177,700,780,44,27],[830,180,827,759,68,15],
 [959,226,954,701,64,-6],[1066,283,1065,618,50,-16],
 [1123,302,1136,548,46,-16],[1161,292,1195,465,40,-10],
 [1190,303,1252,392,32,-6],[1256,289,1310,333,16,-2],
 [1305,234,1361,266,3,0]]
const end=sections.length-1
function section(u){
 const i=Math.min(end-1,Math.floor(u)),t=u-i
 return sections[i].map((b,k)=>{
  let a=sections[Math.max(0,i-1)][k],c=sections[i+1][k],d=sections[Math.min(end,i+2)][k]
  return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
 })
}
// The underside is a separate rail. At a support the two spans pull in
// different directions. Between supports the weight stretches the cloth.
const wideHem=[
 // end rib, two control points, end point
 [1,106,461,108,502,124,536],
 [2.17,134,590,166,632,204,618],

 [3.06,238,680,265,683,300,687],
 [3.52,333,695,352,691,367,688],
 [4.48,429,683,444,646,486,627],
 [5.87,534,676,560,759,664,763],
 [7.16,784,762,814,644,861,613],
 [8.45,898,630,966,723,1012,616],
 [9.47,1030,691,1101,699,1121,611],
 [10.5,1140,645,1161,644,1176,591],
 [12.75,1268,580,1292,413,1293,348],
 [14,1327,326,1346,286,1361,266]
]
// In the steep view the fabric still falls vertically. Trace that hem in
// street coordinates and return it to the cloth's coordinate system.
const project=(x,y)=>[n(.48*x+.60*y-216),n(-.61*x+.72*y+973)]
const unproject=(x,y)=>[(.72*(x+216)-.6*(y-973))/.7116,(.61*(x+216)+.48*(y-973))/.7116]
const hillHem=[
 [1,110,1241,128,1257,148,1268],
 [2.17,167,1307,200,1328,227,1303],
 [3.06,255,1288,259,1362,290,1356],
 [4.48,343,1346,327,1200,353,1194],
 [5.87,388,1189,388,1420,478,1411],
 [7.16,562,1400,496,1157,540,1112],
 [8.45,606,1151,596,1020,612,949],
 [9.47,679,975,649,823,684,787],
 [10.5,707,751,677,687,667,638],
 [12.75,744,543,641,477,613,435],
 [14,603,413,611,353,...project(1361,266)]
]
function under(u,hem=wideHem,origin=[107,439]){
 const i=hem.findIndex(row=>u<=row[0]),[start,,,,,x,y]=hem[i-1]||[0,0,0,0,0,...origin]
 const [stop,a,b,c,d,X,Y]=hem[i],t=(u-start)/(stop-start),k=1-t
 const cubic=(a,b,c,d)=>k**3*a+3*k*k*t*b+3*k*t*t*c+t**3*d
 return [cubic(x,a,c,X),cubic(y,b,d,Y)]
}
function point(u,v,hill=false){
 const [x,y,X,Y,k,h]=section(u),b=4*v*(1-v)
 const [a,z]=hill?unproject(...under(u,hillHem,project(107,439))):under(u)
 const sag=Math.max(0,(v-.45)/.55)**2
 return [n(x+(X-x)*v+k*b+(a-X)*sag),n(y+(Y-y)*v+h*b+(z-Y)*sag)]
}
const trace=(f,a,b,m=30)=>many(m,i=>'L'+f(a+(b-a)*(i+1)/m))
const outline=hill=>'M'+point(0,0)+trace(t=>point(t,0),0,end,140)+'L'+point(end,1)+trace(t=>point(t,1,hill),end,0,560)+'Z'
let body=outline(false),bodyHill=outline(true)
mask('hillBack',bodyHill)

let fluke='M1280 267C1259 228 1216 213 1172 195Q1167 187 1159 189Q1129 177 1113 148Q1106 148 1105 141Q1073 98 1084 39C1125 97 1231 47 1312 135L1323 152Q1329 165 1337 151C1382 93 1496 79 1543 126C1473 117 1460 209 1403 224Q1398 221 1395 229Q1354 246 1344 287Z'
mask('back',body)

// Tailoring coordinates. Adjacent triangles share their curved hem.
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
// A rib of the blue cloth ends at the piped edge of the throat.
const lining=[
 [107,439],[121,452],[184,448],[286,468],[410,513],[547,571],
 [690,659],[834,677],[958,667],[1076,662],[1164,600],[1236,522],
 [1291,426],[1312,333],[1361,266]
]
function bolt(u,v){
 const i=Math.min(13,Math.floor(u)),bottom=mix(lining[i],lining[i+1],u-i)
 const [x,y,,,k,h]=section(u),b=4*v*(1-v)
 return [n(x+(bottom[0]-x)*v+k*b*Math.min(.6,u*.145)),n(y+(bottom[1]-y)*v+h*b*.45)]
}
// Each row lists its own rib positions. Join two rows by advancing
// whichever reaches the next interval first, even where the gauge changes.
const panels=[],seams=new Map()
// A curved binding follows the scallops on the trailing edge.
const flipperHem=[
 [785,525],[824,540],[865,552],[927,563],[994,584],[1083,581],
 [1168,577],[1249,551],[1321,503],[1386,446]
]
function join(a,b,shape){
 const key=[a.id,b.id].sort().join('/')
 if(!seams.has(key)){
  const m=mix(a.xy,b.xy,.5),q=shape(...mix(a.uv,b.uv,.5))
  const dx=b.xy[0]-a.xy[0],dy=b.xy[1]-a.xy[1],d2=dx*dx+dy*dy
  const arc=2*((q[1]-m[1])*dx-(q[0]-m[0])*dy)/d2
  const flipper=a.id.startsWith('fin:')
  const bias=(flipper?.125:.047)*dy/Math.sqrt(d2)
  const bend=Math.max(-.16,Math.min(.16,arc+bias))
  let control=[n(m[0]-dy*bend),n(m[1]+dx*bend)]
  if(flipper&&[a,b].every(v=>v.uv[1]===1||v.uv[0]===10))
   control=flipperHem[Math.min(a.uv[0],b.uv[0])]||control
  seams.set(key,{a,b,control})
 }
 return seams.get(key)
}
function cut(part,shape,rows){
 // Thin the interior ribs only. Keep both edges and the outline.
 if(coarse&&part==='body')rows=rows.filter((_,j)=>j!==2).map(([v,row])=>[v,row.filter((_,j)=>j%2===0||j===row.length-1)])
 const nodes=new Map()
 const strips=rows.map(([v,us],j)=>us.map((u,i)=>{
  const t=v===0||v===1?v:v+.027*Math.sin(3.6*u+1.9*j)-
    (part==='body'?.107*Math.exp(-((u-6.3)**2)/4)*Math.sin(v*Math.PI):0)
  const xy=shape(u,t),uv=[u,t],id=part+':'+xy
  if(!nodes.has(id))nodes.set(id,{id,uv,xy})
  return nodes.get(id)
 }))
 for(let k=1;k<strips.length;k++){
  const a=strips[k-1],b=strips[k]
  let i=0,j=0
  const next=(row,i)=>row[i+1]?(row[i].uv[0]+row[i+1].uv[0])/2:Infinity
  while(i+1<a.length||j+1<b.length){
   const v=next(a,i)<next(b,j)?[a[i],a[++i],b[j]]:[a[i],b[j+1],b[j++]]
   if(new Set(v).size<3)continue
   const edges=v.map((node,h)=>join(node,v[(h+1)%3],shape))
   panels.push({part,vertices:v,edges})
  }
 }
}
cut('body',bolt,[
 [0,[0,1.07,2.15,3.32,4.62,5.95,7.31,8.8,10,10.96,12,12.9,13.57,14]],
 [.39,[0,1.62,2.64,3.98,5.19,6.47,7.96,9.52,10.56,11.52,12.51,13.31,14]],
 [.66,[0,1.28,2,2.93,3.44,3.86,4.32,4.76,5.16,5.76,6.2,6.77,7.47,8.72,9.96,11.13,12.13,12.96,13.64,14]],
 [.84,[0,1.66,2.52,3.25,3.63,3.96,4.23,4.43,4.67,4.91,5.44,6,6.46,7.03,8.16,9.48,10.42,11.61,12.61,13.41,14]],
 [1,[0,1.07,2.12,2.66,3.03,3.41,3.79,4.1,4.33,4.55,4.79,5.19,5.87,6.74,7.64,8.86,10,11,12.11,13,14]]
])
const silk=grad('silk','fffad9/0/.92 85edef/.31/.45 337cc2/.44/.29 0c1741/.85/.7 100c32/1/.9',.35,.97)
const satin=grad('satin','070b30/0/.8 182854/.26/.55 fffdeb/.74/.28 9df5e6/1/.84',.84,.16)
function makePanels(part){
 const stitches=new Set(),pale=part==='fin'
 let lines='',wrinkles='',fabric='',thread=''
 const curve=(edge,to)=>'Q'+edge.control+' '+to.xy
 for(const {part:name,vertices:v,edges} of panels){
  if(name!==part)continue
  const d='M'+v[0].xy+edges.map((edge,i)=>curve(edge,v[(i+1)%3])).join('')+'Z'
  const dye=['#0b1a52','#2154a8','#4ba8b9','#301957','#609fd1'][Math.floor(r(0,5))]
  if(!pale)fabric+=p(d,dye,o(n(r(.07,.17))))
  fabric+=p(d,rnd()<.6?silk:satin,o(n(r(.11,.3))))
  for(let i=0;i<3;i++){
   const a=v[i].xy,b=v[(i+1)%3].xy,c=v[(i+2)%3].xy
   const edge=edges[i]
   if(!stitches.has(edge)){
    lines+='M'+edge.a.xy+curve(edge,edge.b)
    stitches.add(edge)
   }
   if(Math.hypot(a[0]-b[0],a[1]-b[1])<39)continue
   // Tuck in a little slack next to the join.
   const q=mix(a,mix(b,c,.15),r(.15,.43))
   const m=mix(mix(a,q,.5),edge.control,.14),f=mix(m,c,r(.012,.04))
   wrinkles+='M'+a+'Q'+m.map(n)+' '+q.map(n)+'Q'+f.map(n)+' '+a
   thread+='M'+a+'L'+mix(a,c,.025).map(n)
  }
 }
 return fabric+p(wrinkles,'#031739',o(.2))+p(wrinkles,'#ffe6af','transform="translate(0 1.15)" opacity=".13"')+
 l(lines,ink,pale?3:4,o(pale?.21:.4))+l(lines,pale?milk:'#b4f4e9',1.25,'transform="translate(.1 1.3)" opacity=".5"')+
 l(lines,pale?'#365572':'#040f35',1.35,o(.79))+
 l(lines,'#ffebae',.94,'stroke-dasharray="2.1 2.7" transform="translate(0 -1.7)" opacity=".66"')+l(thread,'#ffe8b4',1.1,o(.64))
}
let skin=makePanels('body')
const jewel=radial('ivory','fffff1 fff4cf e6b978 9a684b',.36,.28,.78)
function button(x,y,size,angle=0,c=jewel){
 return g(e(1.2,2.8,9.5,9,'#001737',o(.56))+e(0,1.1,9,9,'#a97339')+e(0,0,9,9,c)+e(0,0,6.6,6.5,'#ab732e',o(.48))+e(.25,.7,6.4,6.4,c)+
 p('M-7 -3Q-3 -10 4 -7Q-2 -8 -7 -1','#fffdec')+[-2.4,2.4].map(t=>e(t,-2,1.42,1.45,ink)+e(t,2,1.42,1.45,ink)).join('')+l('M-2.4 -2L2.4 2M-2.4 2L2.4 -2','#c98130',1),at(x,y,size,angle))
}
function barnacle(x,y,s,a){
 return g(e(0,4,11,5,'#061b3d',o(.5))+p('M-10 2L-6 -6 -1 -9 5 -7 10 2 8 5 1 6 -7 5Z','#bd824a')+p('M-10 2L-6 -6 -1 -9 5 -7 0 4 -6 4Z',milk)+p('M-7 4L-3 -6 -5 4M1 5L4 -6 5 5','#eaba74')+e(-.6,-5,6,4,'#fffad8')+e(-.6,-5,4,2.6,'#705039')+p('M-4 -4L-1 -6V-3','#dfb87e'),at(x,y,s,a))
}
let beads=''
for(let [x,y,s] of [[123,407,1],[160,366,.88],[213,343,.98],[257,324,.6],[314,305,.76],[389,283,.66],[481,245,.52],[632,197,.55],[185,422,.67],[252,431,.75],[335,458,.51],[387,478,.48],[265,378,1.02],[377,338,.62],[508,298,.52],[839,204,.6]]){
 beads+=g(e(1,5,22,14,'#07153a',o(.46))+p('M-22 3Q-16 -16 2 -16Q19 -18 24 4Q-2 16 -22 3',url('blue'))+barnacle(-6,-3,1,-16)+barnacle(7,2,.74,12)+button(16,5,.42)+barnacle(-15,5,.49,9)+many(9,i=>e(r(-33,36),r(5,14),r(.6,2.3),r(.6,2),i%2?milk:'#6acac5',o(.7))),at(x,y,s,-16))
}
// A single window reflected in dark glass, deep in a padded fold.
const eye=g(
 e(1,1,54,30,radial('orbit','000b25/0/.98 08274e/.51/.95 164f70/1/0'))+
 p('M-48 7C-32 5 -27 -14 -5 -17C18 -21 25 -9 49 -15C25 -2 20 -14 5 -11Q-11 20 -34 9Z','#093053')+
 p('M-54 8C-31 6 -28 -20 3 -21C18 -22 29 -11 47 -13C30 -7 18 -17 2 -16C-28 -14 -28 11 -54 8',grad('lid','61abc1 2c7196 174769'))+
 p('M-32 7C-18 4 -18 -12 1 -13Q18 -13 29 1C18 -2 14 15 -2 15Q-17 13 -32 7','#061431')+
 e(0,.6,12.2,11.6,radial('pupil','19334b 050e20/.48 070b17/.74 a8753d',.54,.34,.66))+
 p('M-13 -3Q-5 -14 11 -6Q-2 -9 -13 -3','#437388')+
 e(4,-4,2.9,2.9,'#fff9dd')+
 p('M-35 9C-20 6 -14 14 -3 14C17 15 17 -3 41 1C19 1 18 19 -2 19C-16 18 -21 9 -35 9','#468594')+
 p('M-25 15Q-8 26 11 19Q-6 32 -25 15',ink,o(.44))+
 l('M-21 11Q1 25 15 11M-29 -10Q-13 -24 6 -22','#beeece',1.2,o(.62)),
 at(471,499,.94,3))
const lip='M80 465C182 389 315 469 423 515C530 545 554 591 648 636C833 716 995 624 1146 493'
let throat=lip+'L1144 927H70Z'
mask('chin',throat)
// Warp the whole set of throat pleats together. Lift at the sockets
// compresses the ribs. Between them the ribs follow the loose belly.
function ribs(hill){
 let pleats='',glints=''
 for(let i=0;i<25;i++){
  const t=i/24
  const crease=z=>trace(a=>{
   const b=1-a
   const x=b*b*(95+632*t**1.27)+2*a*b*(515*t-5)+a*a*(397+775*t)
   const y=b*b*387+2*a*b*620+a*a*(976-122*t)
   const lift=(dx,dy,w,h)=>Math.exp(-((dx/w)**2+(dy/h)**2))
   const warp=hill?62*lift(x-384,y-796,124,169)-32*lift(x-418,y-570,71,81):
    38*lift(x-662,y-751,154,176)-46*lift(x-481,y-634,68,90)-
    36*lift(x-332,y-704,60,117)-29*lift(x-191,y-612,61,85)
   return [n(x+z*6),n(y+warp-z*3)]
  },-.01,1,104).replace('L','M')
  pleats+=crease(0)
  glints+=crease(1)
 }
 return clip('chin',rect(65,409,1110,523,cream)+
 l(pleats,'#52364c',12,o(.14))+l(pleats,'#432844',4,o(.35))+l(pleats,'#49304c',1.25,o(.56))+l(glints,'#fff8ca',4.5,o(.46))+l(glints,'#fffbe2',1.05,o(.77))+
 l(lip,'#45223b',13,o(.27))+l(lip,'#ffe8a3',2,'transform="translate(0 9)"')+l(lip,'#7f766e',4)+
 l(lip,'#be7741',1.5,'transform="translate(0 6)" stroke-dasharray="4 3"'))
}
const cream=grad('cream2','ffcd80 fffee1/.21 ffe5ae/.39 d4aa84/.55 88758a/.72 484e71/.9 273657',.18,.97)

// Cross-sections from leading to trailing edge. Each tip closes to
// one vertex. The two halves of the tail meet at the central notch.
function wing(name,ribs,bands){
 function shape(u,v){
  const i=Math.min(Math.floor(u),ribs.length-2)
  const [x,y,X,Y,bow]=mix(ribs[i],ribs[i+1],u-i)
  return [n(x+(X-x)*v+bow*4*v*(1-v)),n(y+(Y-y)*v)]
 }
 cut(name,shape,bands)
 return makePanels(name)
}
const tailMesh=wing('tail',[
 [1084,39,1084,39,0],[1121,63,1103,145,-6],[1168,71,1159,191,-5],
 [1221,79,1201,210,4],[1269,98,1250,235,6],[1302,119,1289,271,4],
 [1330,158,1322,285,0],[1367,119,1350,283,-3],[1404,105,1402,228,-5],
 [1464,96,1442,199,-6],[1503,104,1483,145,-2],[1543,126,1543,126,0]
],[
 [0,[0,1,2,3,4,5,6,7,8,9,10,11]],
 [.32,[0,1.42,2.6,3.7,4.6,5.68,6.6,7.54,8.55,9.6,11]],
 [.66,[0,1.27,2,3,4,5.13,6.22,7,8,9,10.3,11]],
 [1,[0,1,2,3,4,5,6,7,8,9,10,11]]
])
mask('flukes',fluke)
let flukes=p(fluke,grad('fluke','218abb 254d8b 14255c 115876 3796a4'))+clip('flukes',
 tailMesh+
 p('M1081 39Q1113 135 1186 165T1290 251L1316 332L1453 229L1511 129C1465 155 1461 199 1394 204L1331 233Q1344 306 1184 279L1070 132Z',milk,o(.62))+
 l(fluke,'#fce9ab',8)+l(fluke,'#3e95aa',3)+l(fluke,milk,17,'stroke-dasharray="1 5" opacity=".64"'))
let upperLip='M90 461C167 400 317 474 424 516Q484 546 506 531'

let shadowLip=p('M94 453C188 399 311 471 422 506Q490 539 509 522C494 566 416 530 399 521C281 469 164 415 91 477','#051a3a')
let mouth=shadowLip+l(upperLip,'#fabc74',3,'transform="translate(0 4)"')+l(upperLip,'#ffde9e',1.3,'transform="translate(0 8)" stroke-dasharray="3 3"')+
 l(upperLip,'#4ba4b1',3,'transform="translate(0 -11)"')+l(upperLip,milk,1.1,'transform="translate(0 -8)" stroke-dasharray="3 2"')
const rim=grad('rim','fffce8/0/1 7ad9fc/.28/.9 4a8cfb/.6/.06 06235b/1/0')
// Load gathers in little folds around the lower row of rings.
function support([u,v,width,...curve]){
 const [cx,cy]=curve
 const bend=(curve.length===4?'Q':'C')+curve.join(' ')
 return {u,v,width,cx,cy,bend}
}
const poles=[
 [2.17,.95,12,234,732,319,830],
 [4.48,.68,14,669,717,578,924],
 [7.16,.926,11,999,587,860,813,856,876],
 [8.45,.956,11,1072,731,1018,862],
 [9.47,1,9,1174,731,1087,856],
 [10.5,1,10,1146,729,1206,854],
 [12.75,.947,9,1203,623,1384,834]
].map(support)
const hillPoles=[
 [1,1,12,103,1351,208,1434],
 [4,.58,14,406,1269,489,1391,405,1514],
 [7.16,1,11,547,1115,577,1157,569,1192,561,1227,537,1317,545,1371],
 [8.45,.964,10,664,1190,622,1359],
 [9.47,.966,8,600,958,736,1175]
].map(support)
const emptySockets=[.87,1.2,1.55,1.85,2.41,2.68,3.86,4.07,4.29,4.85,5.06,5.26,5.46,5.66,5.86,6.06,6.26,6.46,6.66,6.86,7.48,7.83,8.13,8.77,9.12,9.89,10.92,11.1,11.24,11.61,11.98,12.31,12.54,13.16,13.49].map(u=>({u,v:.979}))
// Only the near side of the row is visible in portrait.
const hillEmpty=[1.48,1.8,2.77,3.18,3.56,4.15,4.95,5.15,5.37,5.62,5.91,6.18,6.37,6.56,6.74,6.92,7.63,7.98,8.27,8.82,9.14,9.87,10.43,10.92,11.46,11.96,12.46,12.94].map(u=>({u,v:.994}))
function tension(hill){
 let s=''
 for(const {u,v,width} of hill?[...hillEmpty,...hillPoles]:[...emptySockets,...poles]){
  const [x,y]=point(u,v,hill),scale=width?width/11:Math.min(.57,1-u*.052)
  let wrinkles=''
  for(let j=-3;j<=3;j++){
   const length=r(.49,1)*(width?110:65),a=18*j+r(-6,6)
   const d='M-6 1C-18 -37 18 -62 0 -100C23 -65 -9 -29 5 2Z'
   wrinkles+=g(p(d,creaseDark)+p(d,creaseLight,'transform="translate(6 -2)"'),at(0,0,1,a)+' scale(1 '+n(length/100)+')')
  }
  if(width)wrinkles+=p('M-8 0Q-46 1 -53 73Q-34 8 -1 8Q40 15 51 118C50 31 29 -4 -8 0',creaseDark,o(.61))+
   p('M-16 4Q-38 22 -43 83Q-22 14 -8 10Q26 12 47 97Q35 14 -16 4',creaseLight)
  s+=g(e(0,1,43,41,radialPucker)+wrinkles,at(x,y,scale,hill?-34:0))
 }
 return s
}
const creaseLight=grad('pleatLight','ffe5aa/0/0 fff0d7/.66/.52 ffe4ab/1/0')
const creaseDark=grad('pleatDark','06153d/0/0 281539/.73/.46 301433/1/.79')
const radialPucker=radial('pucker','0a1031/0/.87 291536/.5/.44 31163c/1/0')
const sheen=grad('roll','72cfff/0/0 caf4ff/.34/.07 031036/.55/.15 031034/1/0',1,0)
function folds(){
 return [[225,340,115,362],[393,270,238,417],[609,178,593,524],[827,171,924,493],[1012,232,1145,475]].map(([x,y,u,v])=>
  p('M'+x+' '+y+'Q'+(u-40)+' '+((y+v)/2)+' '+u+' '+v+'Q'+(u+43)+' '+((y+v)/2)+' '+x+' '+y,sheen)).join('')
}
const hot=radial('heat','ffba6c/0/.28 fff2a0/.35/.11 ffbb44/.92/0',.22,.29,.68)
function reflectedLight(){
 return p('M88 394Q266 226 521 227Q279 310 235 367L203 365L90 441',hot)+
 p('M101 458Q256 444 317 602Q390 695 542 721L165 690Z',hot,o(.64))+
 e(322,711,59,35,radialPucker,o(.85))
}
const blue=grad('blue','407ac1 173479/.19 101f51/.39 175882/.59 167285/.73 092549/.95',.16,.98)
const depth=grad('undercut','041539/0/0 0e2046/.62/.24 160e2a/1/.77')
const underside=grad('bounce','ffcb85/0/0 ffbc6b/.8/.2 ffd292/1/.74')
function load(hill){
 const anchors=hill?[2.17,3.06,4.48,5.87,7.16,8.45,9.47]:[2.17,3.06,4.48,5.87,7.16,8.45,9.47,10.5]
 let s=''
 for(let i=1;i<anchors.length;i++){
  const start=anchors[i-1],stop=anchors[i]
  const d='M'+point(start,1,hill)+trace(u=>point(u,1,hill),start,stop,80)
  s+=l(d,depth,i===3||i===4?83:46)+l(d,underside,15)
 }
 return s
}
function bodyCloth(body,hill=false){
 return p(body,blue)+
 clip(hill?'hillBack':'back',skin+ribs(hill)+folds()+tension(hill)+load(hill)+reflectedLight()+mouth+
 l(body,url('rim'),14,o(.58))+l(body,'#ffdda2',3.2,o(.9))+l(body,sun,9,'stroke-dasharray="1 5" opacity=".36"')+
 p('M75 560Q159 508 191 404Q316 425 360 324L501 276L538 239L638 228L747 203L894 168L846 96L275 197L47 433Z',url('rim'),o(.35))+
 p('M1251 365Q1321 336 1413 215L1253 199Z','#153066',o(.25)))+beads+eye
}
let main=bodyCloth(body)
let far=p('M549 556Q318 710 58 590Q109 673 237 681Q240 693 253 688Q367 711 536 654Z',grad('far','1c486b 6d9ba8 e9ba7c'))+
 l('M75 605Q238 707 480 625','#ffdd99',2,'stroke-dasharray="3 4"')
let finMesh=wing('fin',[
 [766,450,766,516,0],[803,433,805,532,-4],[844,432,843,544,-5],
 [890,439,889,558,-5],[963,457,950,575,-8],[1040,478,1039,583,-8],
 [1121,494,1120,579,-5],[1201,488,1194,564,-2],[1284,461,1289,520,1],
 [1342,436,1347,480,1],[1395,407,1395,407,0]
],[
 [0,[0,1,2,3,4,5,6,7,8,9,10]],
 [.47,[0,.64,1.51,2.53,3.47,4.5,5.63,6.58,7.56,8.53,9.4,10]],
 [1,[0,1,2,3,4,5,6,7,8,9,10]]
])
// Bind the edging to the actual pattern so every seam meets the piping.
function edging(part){
 const boundary=new Map()
 for(const face of panels.filter(f=>f.part===part)){
  face.edges.forEach((edge,i)=>{
   if(boundary.has(edge))boundary.delete(edge)
   else boundary.set(edge,[face.vertices[i],face.vertices[(i+1)%3]])
  })
 }
 const next=new Map()
 for(const [edge,[a,b]] of boundary)next.set(a,[edge.control,b])
 let vertex=next.keys().next().value,d='M'+vertex.xy
 for(let i=0;i<next.size;i++){
  const [control,end]=next.get(vertex)
  d+='Q'+control+' '+end.xy
  vertex=end
 }
 return d+'Z'
}
const fin=edging('fin')
mask('pectoral',fin)
let near=p(fin,grad('flipper','2a8ca8 104468 247d91 66c1ba'))+clip('pectoral',
 p('M733 487C879 408 1020 663 1396 407L1460 610H738Z',grad('bone','ffffe7 ffd894/.49 fff1bb/.67 fffff0',.2,.97))+
 p('M798 458C970 434 1089 637 1375 435Q1091 606 937 509L764 464','#fff4d3',o(.7))+
 p('M817 446Q869 426 1014 486Q943 458 902 464','#9ad7ca',o(.66))+
 finMesh+l(fin,'#f9f6cd',6)+l(fin,'#15486c',1.5))+
 [[934,569],[1039,579],[1065,578],[1177,565],[1197,559],[1299,513],[1310,505],[1358,466]].map(([x,y],i)=>barnacle(x,y,i%2?.42:.72,-17)).join('')
let tulle=''
let lace=''
for(let i=0;i<4;i++){
 let u=7*i
 const d='M824 501C933 546 1122 594 1363 438C'+(1373+u)+' '+(515+u)+' '+(1298+u)+' '+(538+3*u)+' '+(1282+u)+' '+(604+u)+'Q1207 '+(570+u*3)+' 1168 '+(666-u*2)+'Q1074 '+(576+u*4)+' 1004 '+(643-u)+'Q928 '+(545+u*5)+' 819 533Z'
 lace+=p(d,grad('organdy'+i,'c0f9f1/0/.11 62dedc/.55/.29 15a5b6/.84/.22 ffe8b4/1/.39',.1*i,1))+l(d,i%2?'#368ea2':milk,1.5,o(.8))
 if(i===1){tulle=lace;lace=''}
}
lace+=many(42,i=>{
 const t=i/42,x=853+t*520,y=560+24*Math.sin(t*4)-132*t**6
 let a=r(65,110)*(1-t**5)
 return p('M'+x+' '+y+'q12 '+a*.56+' -31 '+a+'q27 -45 31 -'+a,i%3?milk:'#177692',o(r(.14,.45)))+e(x-31,y+a,1.6,2.4,milk)
})
// Glass in braided bezels, south-facing. Keep the space around the
// tailor's hands clear of trim.
const mirror=grad('mirror','fffdec 6cc5db/.45 b4fafe/.48 4583a7/.64 224c66',.32,1)
function medallion(x,y,s,a=0){
 return g(e(1,3,10,10,'#041232',o(.56))+e(0,0,9.8,10,gold)+e(0,0,8.2,8.3,navy)+e(0,0,6.9,7.3,mirror)+p('M-6 -1L1 -7L4 -5L-6 3M-4 4L5 -4L6 -2L-2 5',milk,o(.84))+
 many(8,i=>g(e(0,9,1.08,1.06,sun),at(0,0,1,45*i))),at(x,y,s,a))
}
const amber=radial('amber','fffde2 ffea86 ffbe4f e2892b 99502b',.34,.42,.7)
function lantern(x,y,s,a){
 return g(l('M0 0L0 26',leather,2.5)+l('M-1 0L-1 23',sun,1)+e(0,20,6,6,'none','stroke="#e89e52" stroke-width="2"')+
 e(1,43,15,18,amber)+p('M-15 38Q-7 28 15 36L8 23H-5ZM-10 54L-7 62L6 63L12 54Z',gold)+
 l('M-12 34Q-9 50 -6 56M11 33Q10 51 7 55M-3 30L-2 57M4 31V55','#ac5c26',1.8)+l('M-13 35L11 33M-8 56L10 55',sun,1.6)+
 e(-4,41,3,8,milk,o(.8))+e(0,64,3.7,3.8,brass)+p('M0 64L-5 82L6 83Z',ochre),at(x,y,s,a))
}
function embellish(){
 let s=''
 // Sash at the root of the flukes.
 s+=p('M1281 262L1302 226Q1321 251 1363 256L1345 285Q1300 276 1281 262',navy)+
 l('M1281 262Q1316 282 1346 283M1290 249Q1309 269 1351 274M1298 233Q1313 252 1360 259',gold,5)+
 many(6,i=>medallion(1295+i*11,246+6*i-.45*i*i,.46,-25))
 let cords=['M765 389Q818 439 888 402Q961 435 1023 399Q1094 409 1141 375Q1193 373 1221 338',
 'M758 394Q818 455 888 402Q963 454 1023 399Q1098 428 1141 375Q1196 383 1221 338']
 s+=l(cords[0],navy,5)+l(cords[0],gold,2.3)+l(cords[1],'#ffe6aa',2.6,'stroke-dasharray="1 4" stroke-linecap="round"')
 for(let [x,y,k,a] of [[818,421,.72,-3],[888,402,.83,-5],[959,425,.79,-7],[1023,399,.77,-6],[1088,410,.69,-8],[1141,375,.65,-11],[1187,367,.49,-8],[1221,338,.45,-14]]){
  s+=lantern(x,y,k,a)+button(x,y,k*1.18,18)
 }
 // A combination of nacre, shell and little glass discs.
 for(let [x,y,scl] of [[151,393,1],[215,384,.84],[288,429,.9],[350,383,.84],[396,409,.76],[489,375,.7],[531,475,.67],[538,539,.9],[590,564,1],[627,584,.85],[780,557,1],[832,590,.6],[894,321,1],[956,356,.6],[1086,341,.73],[1282,312,.5],[439,345,.62],[816,374,.76],[289,326,.46]]){
  s+=(rnd()<.5?medallion:button)(x,y,scl,r(-45,35))
  for(let i=0;i<10;i++){
   let a=r(-3.14,3.14),q=r(13,28)*scl
   s+=e(x+q*Math.cos(a),y+q*Math.sin(a)*.67,r(.65,2.1),r(.7,2),[milk,'#fcb35d','#82c8c5'][i%3],o(r(.52,.93)))
  }
 }
 for(let i=0;i<25;i++){
  let t=i/24
  s+=button(144+t*272,426-57*t+124*t*t,.25+.23*Math.sin(i*.79)**2,i*40)
 }
 return s
}
let details=layer('details',embellish())
function laundry(hill=false){
 const line=hill?'M839 322L1087 55L1463 148L1597 187':'M1087 55L1463 148'
 let s=l(line,'#543143',3.5)+l(line,'#ffcc78',1.4,'transform="translate(0 -1)"')+
 l('M1082 50L1091 62M1084 47L1094 61M1457 145L1465 155M1462 144L1469 153',leather,2.6)
 const shirt=(x,y,k,a,col)=>g(
 p('M-36 4L-13 0Q-4 19 12 0L30 3L53 29L43 40L30 29L34 80Q9 91 -30 75L-24 34L-38 39L-53 25Z',col)+
 p('M-26 20L-21 58L-26 75L-11 79L-12 18L-18 37ZM18 10L33 32L26 33L29 76L20 69L13 34L22 46Z','#416ca2',o(.32))+
 l('M-29 71Q-9 80 33 78M-15 1Q0 25 15 0','#72695e',2,o(.4))+l('M-28 -4L-29 9M26 -5L27 8','#a45e28',5),at(x,y,k,a))
 s+=shirt(1146,69,.63,21,milk)+shirt(1430,139,.51,14,'#fff3cd')
 s+=g(p('M-30 0H30L27 87L7 89L-3 33L-10 87L-33 83Z','#5b96ab')+
 p('M-18 5L-21 83L-10 81L-1 32L1 7M25 7L12 77L25 83Z','#225779')+l('M-22 -5V8M21 -6V8','#86512c',4),at(1235,91,.54,14))
 for(let [x,y,a] of [[1186,79,-7],[1358,122,-23]]){
  s+=g(p('M0 0H13L15 25L3 39Q-9 42 -7 32L1 24Z',milk)+rect(0,4,13,2.7,'#29879e')+rect(0,8,13,1.8,'#29879e')+rect(4,-5,3,10,leather),at(x,y,.83,a))
 }
 return layer('washing',s)
}
define('<pattern id="weft" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-29)"><path d="M0 0H4M0 2H2" stroke="#fbd697" stroke-opacity=".45" stroke-width=".6"/><path d="M2 2V4" stroke="#100e26" stroke-width=".7"/></pattern>')
add('body',main+clip('back',rect(67,158,1330,748,url('weft'),o(.32)))+details,76,150,1310,640,1.55)
add('fluke',flukes+laundry(),994,24,575,275,1.55)
add('near',near,752,396,657,204)
add('far',far,45,537,522,179,1.2)
add('lace',lace,804,413,600,300,1.15)
add('tulle',tulle,804,413,600,300,1.1)
add('button',button(0,0,2.3,-10),-30,-30,60,60,2.4)
// Include the pleated bib below the last row of blue panels.
for(const {part,vertices} of panels) if(part==='body')
 for(const v of vertices) if(v.uv[1]===1)v.hem=point(v.uv[0],1)
return panels
}
