import { g,at,path,line,oval,rect,grad,clip,ref,reseed,range,pick,many,blur,wash,pt,horizontal,rand } from './brush.js'
const {sin,cos,PI,pow,abs,min}=Math
function cirrus(){
 reseed(8441)
 const blushed=grad('cirrus',[[0,'#ffbe9a',0],[.40,'#ffdacc',.35],[.76,'#fff2cf',.86],[1,'#ffe7cd',0]],horizontal)
 let p=''
 for(const [x,y,w,h,a] of [[-95,343,300,18,6],[280,318,492,7,-4],[62,362,147,5,3],[337,297,226,5,-4],[-157,196,353,9,5],[420,172,354,6,-6],[1434,404,435,15,-8],[974,292,294,5,-4],[898,400,241,5,-5],[1090,-60,787,26,-5],[1168,-148,558,9,-5],[688,-331,394,15,8],[1380,-579,507,9,-8]]){
  const body=many(13,i=>{
   const u=range(0,w*.5),v=range(-1.1,1.1)*h,l=range(w*.18,w*.56),q=range(.13,.42)*h
   return path('M'+pt(u,v)+'q'+pt(l*.36,-q*.54)+' '+pt(l*.47,-q)+'t'+pt(l*.23,.02*q)+'l'+pt(l*.3,q*.74)+'Z',blushed,range(.19,.76))
  })
  p+=g('wisp-'+y,body,'translate('+x+' '+y+') rotate('+a+')','opacity="'+(x<720&&y>0&&y<390?.05:y<0?.44:.73)+'"')
 }
 return p
}
// Keep the upper air deep blue all the way across the valley. Low sunlight
// colours the horizon and the wisps in the east, clear of the title.
function sky(){
 const color=grad('air',[[0,'#204668'],[.4,'#225177'],[.54,'#2a5c83'],[.602,'#2d6288'],[.621,'#32698d'],[.634,'#4c7e9b'],[.649,'#a1b8c2'],[.662,'#f2caca'],[.679,'#f9e5be'],[1,'#fad89a']])
 const glow=wash('daybreak',[[0,'#fffce4',1],[.24,'#fff2c0',.91],[.54,'#ffc695',.56],[1,'#ffc59f',0]])
 const cloud=grad('vapor',[[0,'#f9ece3',0],[.46,'#fff3d7',.68],[1,'#fff5d3',0]],horizontal)
 let p=rect(-1800,-5600,5300,6100,"#204668")+rect(-1400,-850,4700,2000,color)+oval(260,510,824,116,glow,.9)+
   oval(1620,356,1180,653,wash('east',[[0,'#fff3dd',.96],[.38,'#b8dee2',.81],[.69,'#8dc6e4',.44],[1,'#7ab8e2',0]]))
 const banks=[[950,-408,450,7],[1235,-83,799,20],[823,-164,348,6],[1577,-621,385,4],[-22,366,379,13],[342,322,390,17],[940,238,780,6],[1290,381,400,18],[886,412,700,6],[-90,421,638,12],[328,461,230,7],[577,323,258,4],[1456,174,454,10],[32,244,160,4]]
 for(const [x,y,w,h] of banks){
  let wisps=''
  for(let j=0;j<14;j++){
   const X=x+range(-.36,.36)*w,Y=y+range(-1,1)*h,W=w*range(.1,.65),H=h*range(.11,.58)
   wisps+=path('M'+pt(X-W,Y)+'q'+pt(W*.72,-H*.41)+' '+pt(W*.94,-H)+'t'+pt(W,0)+'q'+pt(-W*.79,H)+' '+pt(-1.94*W,H)+'Z',cloud,range(.19,.53))
  }
  p+=g('cloud'+x,wisps,'rotate('+(x<260?4:-3)+' '+x+' '+y+')','opacity="'+(x<1000&&y<390?.05:.54)+'" '+blur(1))
 }
 p+=cirrus()+oval(274,495,215,102,glow,.71)
 return p
}
// Broken contours for successive folds of the valley.
function contour(keys,rough,step=2){
 let d='M'+pt(...keys[0])
 for(let i=1;i<keys.length;i++){
  const [x,y]=keys[i-1],[x1,y1]=keys[i]
  const n=Math.ceil((x1-x)/step), freq=range(.05,.1)
  for(let j=1;j<=n;j++){
   const u=j/n, p=x+u*(x1-x)
   const shift=(sin(p*freq)+cos(p*.162)+.45*sin(p*.57)+range(-.65,.65))*rough*sin(PI*u)**.5
   d+='L'+pt(p,y+(y1-y)*u+shift)
  }
 }
 return d
}
function fog(id,x,y,w,h,n,color,o){
 const p=many(n,()=>{
  const u=range(-1,1)
  return oval(x+w*u,y+h*range(-1,.7),w*range(.07,.48),h*range(.23,.95),color,range(.1,.65)*(1-.58*abs(u)))
 })
 return g(id,p,'','opacity="'+o+'" '+blur(h>15?8:3))
}
function hills(){
 reseed(182)
 const peak=grad('summits',[[0,'#a892a8'],[.61,'#ddb2b1'],[1,'#ffe0b7']])
 const blue=grad('eastern-face',[[0,'#767999'],[.42,'#9293ad'],[.78,'#e6bbc0'],[1,'#f5ddc4']])
 const flank=grad('flank',[[0,'#4b6480'],[.6,'#788da0'],[.96,'#cfc4c9']])
 const front=grad('near-face',[[0,'#3c526e'],[.36,'#576f82'],[.88,'#a1b7bb']])
 let p=''
 function ridge(id,points,c,r=1.4,inlay=''){
  const d='M-2200 '+points[0][1]+'L'+contour(points,r).slice(1)+'H3800V786H-2200Z'
  const ymin=min(...points.map(a=>a[1]))
  p+=g(id,rect(-2200,ymin-12,6000,724-ymin,c)+inlay,'',clip('mask-'+id,d))
 }
 ridge('mountains',[[-310,510],[0,449],[38,468],[54,466],[117,493],[166,483],[234,526],[272,534],[311,520],[333,527],[393,498],[412,500],[445,483],[473,488],[524,463],[559,471],[638,436],[824,484],[933,510],[1062,460],[1128,471],[1298,414],[1399,476],[1490,422],[1566,443],[1638,389],[1703,407],[1740,399],[1808,418],[1870,402],[1906,415],[1954,386],[2022,410]],peak,2.3,
  path('M270 543L373 484L475 466L518 450L585 434L631 430L599 448L573 474L522 471L470 508L481 488L445 489L397 520L418 499L362 536L329 527Z M1310 491L1550 387L1489 429L1459 472L1466 444L1370 503Z M940 497L1070 440L1059 466L1029 489L1046 467Z','#ffceb2',.72))
 ridge('blue-range',[[-310,440],[0,488],[79,495],[134,522],[155,518],[216,546],[287,571],[368,563],[418,534],[458,535],[546,496],[568,507],[654,487],[730,530],[814,546],[918,535],[975,543],[1028,520],[1135,531],[1246,493],[1322,512],[1420,470],[1470,480],[1590,438],[1686,424],[1728,434],[1780,422],[1844,462],[1896,430],[1925,437],[2010,408]],blue,1.8,
 path('M332 577L444 519L497 502L550 478L481 546L523 511L492 523L407 576L438 541L413 546L366 570Z M864 582L1015 515L1108 508L1277 457L1209 509L1171 518L1130 550L1092 530L1068 542L1044 523L996 549L1022 527L962 559Z M1391 542L1572 429L1627 431L1485 524L1547 467Z','#f0bbaa',.53))
 p+=fog('high-fog',774,559,990,21,106,'#ffe3cc',.49)
 ridge('eastern-hills',[[-301,464],[0,516],[111,537],[197,570],[261,588],[320,601],[423,585],[531,547],[580,541],[647,516],[803,560],[956,567],[989,578],[1052,561],[1164,555],[1309,514],[1390,515],[1458,536],[1541,521],[1651,478],[1768,463],[1828,482],[1878,454],[1902,458],[1998,429]],flank,1.4,
 path('M309 604L462 554L594 531L563 547L528 552L487 567L520 561L490 573L359 610L420 588L379 596Z M935 597L1106 540L1225 542L1161 554L1134 562L1094 562L1068 575L1083 563L1026 580Z M1465 562L1650 474L1587 519L1532 535L1590 511Z','#e2a59a',.65)+
 path('M506 567L639 533L604 552L461 602Z M864 543L1012 594L1157 612L846 623Z','#495781',.47))
 p+=fog('pink-fog',331,601,614,19,82,'#ffe4cf',.76)+fog('low-cloud',1346,590,673,20,65,'#ffeadc',.55)
 ridge('blue-spur',[[-310,501],[10,551],[90,567],[130,585],[217,600],[304,624],[429,618],[559,594],[656,591],[783,610],[854,605],[921,617],[1003,607],[1154,615],[1280,592],[1443,583],[1545,556],[1685,524],[1798,528],[1872,540],[1950,505],[2003,513]],front,1.1,
 path('M-13 561L86 585L50 572L117 603L-23 576Z M328 646L608 574L800 608L619 611L708 594L600 596L570 602L591 604L552 610L475 617L522 608Z M900 620L1018 600L1120 610L1034 610L937 626Z M1350 606L1624 531L1592 553L1471 591L1532 573L1472 583Z','#f2b18e',.57))
 p+=fog('silver-fog',680,639,1289,19,150,'#f6eade',.85)
 p+=oval(269,516,411,208,wash('mist-gold',[[0,'#fff0bd',.8],[.22,'#ffcb90',.56],[.67,'#ffb999',.2],[1,'#fb927b',0]]))
 return p+oval(274,514,173,112,ref('daybreak'),.57)
}
function valley(){
 reseed(202)
 const water=grad('water',[[0,'#fbd3b1'],[.3,'#faf7d2'],[.44,'#badae2'],[1,'#8ab1c0']])
 const shimmer=grad('reflection',[[0,'#ffdca9',0],[.45,'#fff3b8',.3],[.56,'#fffedd'],[.7,'#ffd395',.6],[1,'#fffccd',0]],horizontal)
 let p=rect(-2200,621,6000,125,grad('plain',[[0,'#cab7af',0],[.47,'#98adac',.82],[1,'#719391']]))
 p+=many(145,i=>{
  const x=range(-120,1630),y=range(642,707),w=range(7,169)
  return path('M'+pt(x,y)+'l'+pt(w,-range(-4,4))+'l'+pt(-w*.4,range(1,6))+'Z',pick(['#475c76','#566b7e','#eacf9a','#f9bb87','#ffe9b3']),range(.2,.67))
 })
 const bend='M324 622C364 625 401 624 434 632S294 643 284 649C263 661 560 659 521 677S304 690 242 717L45 719C152 677 448 684 464 673S206 661 270 647C315 637 489 635 324 622Z'
 p+=path(bend,water)+g('ripples',rect(24,600,477,129,shimmer)+many(72,i=>rect(range(140,514),range(634,707),range(4,73),range(.3,1.8),pick(['#eefefe','#fffeda','#6699b5']),.66)),'',clip('bend',bend))
 p+=path(contour([[-1620,525],[-322,491],[-160,568],[10,590],[55,603],[157,614],[232,630],[262,646],[314,655],[359,668],[263,673],[167,677],[20,701]],1)+'H-1620Z',grad('bench',[[0,'#263e59'],[.57,'#59657a'],[1,'#b6a899']]))
 p+=path(contour([[396,664],[498,645],[544,641],[565,634],[644,631],[730,652],[846,671],[1158,634],[1276,640],[1360,610],[1468,622],[1541,601],[1673,571],[1810,565],[2076,480],[3220,491]],1)+'L3220 720L671 703L565 670Z',grad('farmland',[[0,'#233e59'],[.63,'#526d77'],[.86,'#9f9f8e'],[1,'#cfb89c']]))
 p+=path('M421 661L559 635L585 638L543 647L499 648L538 645L554 640L478 657Z M499 658L647 634L686 639L644 639L617 646L562 652L582 647Z M1040 666L1166 640L1224 642L1137 650L1085 663Z M1430 646L1622 588L1583 610L1536 615L1495 631L1559 620Z','#ffce87',.7)
 p+=fog('river-mist',650,679,1195,12,108,'#fff3dc',.44)
 return p
}
function poplar(x,y,s,lit=1){
 const foliage=path('M0 -106C-6 -99 -17 -24 -6 -18L-1 -12L6 -21C16 -43 6 -98 0 -106Z','#21354a')+
 path('M0 -106L-4 -93L-7 -60L-1 -79L4 -65L3 -88Z','#384d51')+
 many(83,i=>{
  const t=rand(),v=(sin(t*PI)**.64)*(5+7*t),u=range(-v,v)
  return oval(u,t*80-99,range(.8,2.9),range(2,6.3),u<-v*.4?pick(['#546655','#3f5b57','#475454']):pick(['#263f4b','#223345','#162b40']),range(.45,.94))
 })+
 path('M-2 0L-1 -37L-6 -52L-1 -42L0 -82L1 -38L7 -47L1 -30L2 0Z','#302539')+
 many(36,()=>{
  const t=rand()
  return path('M'+pt(lit*((5+9*t)*pow(sin(t*PI),.65)+range(-2,1)),t*87-104)+'l'+pt(-lit*range(.8,2.8),range(2,10))+'l'+pt(lit*.4,-range(6,11))+'Z',pick(['#c28847','#ffcc6b','#ffdf9f']),range(.36,.83))
 })
 return '<g transform="'+at(x,y,s)+'">'+foliage+'</g>'
}
function cottage(x,y,s){
 return '<g transform="'+at(x,y,s)+'">'+
 path('M0 0V-25L19 -42L74 -39V-2Z','#9d6452')+
 path('M37 -26L19 -43L1 -25V0H37Z','#ffdaa1')+
 path('M37 -29H75V0H37Z','#724758')+
 path('M-4 -25L18 -45L58 -46L79 -26L35 -25L17 -40Z','#502d3d')+
 path('M16 -45L59 -46L78 -29L38 -29Z','#ab4d39')+
 line('M-5 -25L17 -46H59L79 -28','#ffbc73',2)+
 rect(46,-51,6,14,'#743d3b')+rect(46,-51,2,14,'#ffba78')+
 rect(45,-52,9,3,'#423249')+rect(16,-13,8,13,'#2d2641')+
 [6,25,42,62].map(a=>rect(a,-22,4,7,'#352234')+rect(a+3,-21,1,6,'#fcbc7d')).join('')+
 rect(15,-32,5,6,'#6f3b35')+rect(47,-12,13,12,'#301f34')+
 path('M-11 -8L-7 -13L-9 -17L1 -15L7 -8L12 -9L15 0L-11 1Z M66 0L60 -5L67 -13L73 -10L80 -14L87 -3L96 -6V2Z','#313249')+'</g>'
}
function orchard(x,y,w,h,c,n){
 const d=many(n,i=>{
  const X=x+range(0,w),H=h*range(.3,1.4),W=range(.12,1)*H
  return 'M'+pt(X-W,y)+'q'+pt(W*.5,-H*.31)+' '+pt(W*.33,-H*.52)+'q'+pt(W*.6,-H)+' '+pt(W,-H*.11)+'l'+pt(.39*W,-.05*H)+'L'+pt(X+W,y)+'Z'
 })
 return path(d,c,.9)
}
function village(){
 reseed(354)
 let p=''
 for(const [x,y,s] of [[476,654,.23],[509,650,.32],[536,651,.18],[549,647,.21],[595,642,.18],[195,646,.2],[229,655,.12],[1138,652,.22],[1105,656,.17],[1505,626,.27],[1523,625,.15]]){
  p+=g('distant-'+x,cottage(x,y,s),'','opacity=".72"')
 }
 p+=orchard(461,659,147,7,'#485670',56)+orchard(-16,625,115,16,'#364d62',42)+orchard(1060,662,106,7,'#435775',34)+orchard(1423,639,148,13,'#38465f',53)
 p+=fog('drifting',530,667,316,8,43,'#ffe5bd',.53)
 p+=path(contour([[-1800,676],[-222,686],[0,677],[133,690],[261,705],[371,709],[510,693],[600,688],[733,709],[900,700],[1048,690],[1170,694],[1409,690],[1521,679],[1699,654],[1834,679],[3200,612]],1.1)+'V772H-1800Z',grad('meadow-ridge',[[0,'#2f4655'],[.54,'#7b8e81'],[1,'#fec986']]))
 p+=orchard(406,704,133,15,'#4d6563',32)+orchard(921,706,192,12,'#4d6464',63)+orchard(1422,696,228,25,'#3d5d5b',88)+
 poplar(512,703,.6,-1)+poplar(528,705,.74,-1)+poplar(488,701,.4,-1)+
 cottage(421,705,.65)+cottage(461,703,.37)+poplar(395,711,.47,-1)+
 orchard(381,711,224,10,'#334955',108)+
 poplar(1591,705,1.09,-1)+poplar(1561,706,.79,-1)+poplar(1534,706,.48,-1)+orchard(1443,710,282,16,'#284353',73)
 p+=fog('field-mist',900,712,906,13,77,'#f5e3bf',.66)+
 fog('wisps',241,655,254,6,21,'#fff6df',.67)+fog('light-over-pines',1041,665,219,8,27,'#ffe4bd',.47)
 return p
}
const meadow=grad('meadow',[[0,'#ffd484'],[.055,'#f8c978'],[.13,'#cbaf6c'],[.25,'#97a471'],[.39,'#668378'],[.63,'#364f59'],[.85,'#203447'],[1,'#17283d']])
const lightPool=wash('glaze',[[0,'#fff5bb',1],[.35,'#f5e098',.7],[1,'#f3b571',0]])
function field(){
 reseed(1432)
 const edge=contour([[-1800,704],[-350,718],[-20,719],[137,723],[235,721],[417,712],[612,718],[830,707],[936,710],[1163,704],[1510,715],[1830,701],[3200,707]],.75,1.4)
 let ground=rect(-1800,699,5000,371,meadow)+
 oval(286,784,495,139,lightPool,.89)+oval(1030,794,510,99,lightPool,.46)+oval(1403,838,314,99,lightPool,.56)
 // Bands of shadow pass through the glancing light.
 ground+=path('M-510 768Q500 718 1100 740L658 745L627 749L835 751L575 754L329 753L245 759L567 771L90 769L23 778Z M1100 780L1780 719L1754 740L1550 751L1642 753L1499 769Z M-1030 792L133 795L98 803L465 802L501 822L-35 813Z','#3f625e',.39)+
 path('M-900 626L415 912L359 909L752 984L670 984L968 1086H-894Z','#17354c',.31)+
 path('M-10 730L582 810L429 802L646 842L534 831L-94 775Z M508 707L860 774L781 772L494 711Z M861 854L1561 799L1621 820Z','#385463',.36)
 const fleck=many(965,()=>{
   const x=range(-280,1950),y=range(709,978),u=(y-700)/300,w=range(7,75),h=range(.4,6)*u+.55
   const c=y<810?pick(['#fff3bd','#ffdb89','#9c8759','#425d5d','#566b69']):pick(['#97b389','#e1bf70','#112c41','#87a0a4','#405067'])
   return path('M'+pt(x,y)+'l'+pt(w,-h*.52)+'l'+pt(-w*.5,h)+'l'+pt(-w*.17,-h*.44)+'Z',c,range(.07,.44))
 })
 return g('meadow-light',rect(-1800,1060,5000,649,'#17283d')+ground+fleck+tracks(),'',clip('grass-line',edge+'V1720H-1800Z'))
}
function tracks(){
 const wheel=grad('wet-track',[[0,'#fff3bf'],[.26,'#ffc473'],[.46,'#dfaa6d'],[.58,'#b17553'],[.79,'#677376'],[1,'#284356']])
 let p=path('M-262 1050C-29 853 638 786 460 716C687 779 271 888 180 1050Z','#bdd88b',.13)
 for(const [a,b,c,d] of [[-283,11,640,457],[99,278,718,474]]){
  const run=(f,h=0)=>'M'+pt(a+f*86,1055+h)+'C'+pt(b+f*45,837+h)+' '+pt(c+f*14,783+h)+' '+pt(d+f*3,716)
  const edge=run(0)+'l3 0C'+pt(c+14,783)+' '+pt(b+45,837)+' '+pt(a+86,1055)+'Z'
  p+=line(run(.5),'#c6c68c',15,.37,'filter="url(#soft3)"')+
   path(edge,wheel,.5)+line(run(.96),'#2b3f4c',5,.4,'filter="url(#soft3)"')+line(run(.13),'#ffdc87',3,.51)
  let glints=many(98,()=>{
   const t=rand(),q=1-t
   const y=1055*q*q*q+3*837*q*q*t+3*783*q*t*t+716*t*t*t
   const x=a*q*q*q+3*b*q*q*t+3*c*q*t*t+d*t*t*t
   return path('M'+pt(x-25*q,y)+'l'+pt(range(30,128)*q+5,-range(1,6))+'l'+pt(-31*q,range(.5,8)*q)+'Z',pick(['#314152','#2e4152','#fdf9d6','#fff5ac','#a3cfde']),range(.19,.76))
  })
  for(let i=0;i<115;i++){
   const t=rand(),q=1-t
   const y=1055*q*q*q+3*837*q*q*t+3*783*q*t*t+716*t*t*t
   const x=a*q*q*q+3*b*q*q*t+3*c*q*t*t+d*t*t*t
   glints+=path('M'+pt(x,y)+'l'+pt(196*q+8,-range(4,16))+'l'+pt(-82*q,range(1,8)*q)+'Z',pick(['#41404a','#586253','#f7ffc1','#e6a156']),range(.22,.86))
   const k=pick([.04,.93])
   p+=path('M'+pt(x+k*(86*q*q*q+135*q*q*t+42*q*t*t+3),y)+'l'+pt(range(0,18)*q,-range(3,14)*q)+'l'+pt(-range(7,14)*q,range(3,13)*q)+'Z',pick(['#344857','#d6b570','#526857']),.72)
  }
  p+=g('wake'+a,glints,'',clip('tread'+a,edge))
 }
 return p
}
function homestead(){
 reseed(32)
 let p=poplar(6,752,1.99)+poplar(42,750,1.67)+poplar(66,748,1.16)+
 cottage(18,754,.93)+cottage(74,748,.55)+
 orchard(-22,754,46,19,'#23354a',26)+orchard(93,754,62,10,'#4d5650',29)+
 path('M-5 753L127 747L290 777L209 771L311 792L92 765L263 800L-11 757Z','#193249',.52)
 for(let j=0;j<10;j++){
  const x=135+j*21,y=754-1.73*j
  p+=path('M'+pt(x,y)+'l50 11l-47 -13Z','#313a47',.62)+rect(x,y-21+j,3.1,21-j,'#48323c')+rect(x+2,y-21+j,1,18-j,'#ffe58b')
 }
 return p+line('M135 736L325 729M135 744L325 732','#67433b',1)
}
// Layered brushstrokes get longer as the ground gets closer.
function grass(){
 reseed(881)
 let p=''
 const near=['#a3ad7b','#111e36','#20364a','#49635d','#5c8075','#b2995e','#568686']
 const far=['#877857','#5d7464','#f6d388','#ffedab','#a3ac77','#6c8666']
 for(let j=0;j<32;j++){
  let d={}
  const z=(j+1)/32,y=713+z*z*312
  for(let i=0;i<312;i++){
   const X=range(-410,2040),Y=y+range(-1,1)*(z*20+2)
   const s=(.12+z*z)*range(.27,1.16)
   const c=pick(Y<820?far:near)
   d[c]=(d[c]||'')+many(5,()=>{
    const h=range(2,20)*s,l=range(-.5,1)*h
    return 'M'+pt(X+range(-18,18)*s,Y)+'l'+pt(l,-h)+'l'+pt(-l+2.5*s,h*.92)+'Z'
   })
  }
  for(const c in d)p+=path(d[c],c,range(.33,.75))
 }
 return p
}
export function seedHeads(){
 reseed(956)
 let p=''
 for(const [x,y,s,n] of [[41,1015,1.03,49],[104,1015,.77,27],[350,1015,.57,12],[504,1008,.5,31],[576,1012,.72,25],[822,1015,.68,16],[926,1012,.45,10],[1093,1012,.69,29],[1155,1020,.46,15],[1512,1019,.67,31],[1592,1012,1.3,72],[1776,1013,.86,15],[-121,1014,.77,37]]){
  const c=x<680?'#ffdc82':'#d3b973'
  for(let i=0;i<n;i++){
   const X=x+range(-66,66)*s,Y=y+range(-8,13)
   const h=range(28,117)*s,q=range(-.44,.68)
   const d='M'+pt(X,Y)+'q'+pt(q*h*.07,-h*.56)+' '+pt(q*h,-h)
   p+=path(d+'Q'+pt(X+q*h*.11+3*s,Y-h*.53)+' '+pt(X+4*s,Y)+'Z',pick(['#0f2036','#1b3945','#3a5753','#5a7261']),.84)
   if(i%5===1){
    const a=X+q*h,b=Y-h
    p+=line(d,c,.85,.72)+
     path('M'+pt(a,b)+'q'+pt(4*s,6*s)+' '+pt(-q*14*s,15*s)+'q'+pt(-4*s,-2*s)+' '+pt(q*14*s,-15*s)+'Z',c,.8)+
     oval(a,b,range(.72,1.7),1.08,'#fffacc',.92)
   }
  }
 }
 return p
}
function dew(){
 let light='',mist=''
 for(let i=0;i<1250;i++){
  const x=i<620?range(-50,1710):range(120,490)+range(-112,112),y=range(732,1004)
  const z=(y-710)/290,s=range(.23,1.38)*(.39+z)
  if(y>858&&x>638)continue
  if(i%7===0)mist+=oval(x,y,s*4,s*2.7,lightPool,.72)
  light+=oval(x,y,s*range(.5,2.4),s*.65,pick(['#ffec8f','#fffcce','#fff','#ffd276']),range(.2,.91))
 }
 return g('dew-halo',mist,'',blur(1))+light
}
export function valleyPlate(){
 reseed(122)
 return sky()+hills()+valley()+village()+field()+homestead()+grass()+dew()
}

// A higher viewpoint for the queue leaves space to see all four rows.
export function launchGround(){
 reseed(122)
 const distance=g('distance',sky()+hills()+valley()+village(),'translate(185 15) scale(.82 .46)')
 const close=g('close',field()+grass()+dew(),'translate(185 -1126) scale(.82 2.06)')
 return distance+close
}
