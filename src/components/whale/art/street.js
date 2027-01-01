import {p,l,e,r,many,rect,g,at,o,layer,clip,mask,grad,rnd,ink,milk,hair,leather,sun,gold,sky,chalk,peach,skinLit,bronze,plum} from './brush.js'
// Whitewash, blue timber and wrought iron. x and y are the near jamb.
const glass=grad('glass','183962 235984 5897ac',.6,1),shutter='#4e9d9c',littoral='#36778c'
export function windowBay(x,y,w,h,span=1,balcony=false,col=shutter){
 let c=span>0?'#f5d9a7':'#fffbde'
 let s=rect(-6,-7,w+12,h+12,c)+rect(0,0,w,h,glass)+
 p('M0 0H'+w+'L0 '+h*.66,'#112b4e',o(.56))+rect(4,5,3,h-9,littoral)+rect(w*.52,2,w*.046,h-3,c)+rect(3,h*.4,w-4,3.8,c)+rect(0,h-7,w,8,littoral)
 for(let i of [-1,1]){
  let sw=Math.max(9,w*(i==1?.4:.33))
  s+=g(p('M-2 0H'+sw+'l7 9v'+h+'L-2 '+h,'#406587',o(.65))+
   rect(0,0,sw,h,col)+rect(3,4,sw-6,h-9,'#164464',o(.47))+
   many(Math.floor((h-13)/6),k=>rect(4,k*6+6,sw-8,3.7,col)+rect(4,k*6+5,sw-8,1.35,'#bbefe2',o(.66)))+
   rect(0,0,2,h,'#b4dbcd')+rect(sw-4,h*.68,4,11,ink),at(i===1?w+1:-sw-1,0))
 }
 s+=p('M-12 -5L-15 -16H'+(w+15)+'l-3 10Z',milk)+rect(-10,-6,w+20,4,'#cb975b')+
 rect(-13,h-1,w+28,10,'#ffefc6')+p('M-13 '+(h+8)+'h'+(w+28)+'l-12 9h-'+(w-6), '#967758')
 if(balcony){
  let len=w+46,rail='#1a4261'
  s+=g(p('M-4 0H'+len+'L'+(len-17)+' 68H15Z','#406797',o(.4))+
  p('M8 9L26 58L27 12M'+(len-35)+' 8l14 46 6 -45','#385877')+
  rect(-7,0,len+14,14,'#ffe0a5')+rect(-7,1,len+15,5,sun)+rect(-5,10,len+11,7,'#976445')+
  many(9,i=>g(l('M0 -59V0M0 -39Q-11 -25 0 -12Q11 -25 0 -39',rail,2.6)+e(0,-42,2.8,2.7,rail)+rect(-2.8,-11,5.6,8,rail),at(len*i/8,0)))+
  rect(-4,-61,len+8,5,rail)+rect(-1,-52,len+2,1.8,rail)+rect(-4,-63,len+8,2,'#be914e')+rect(-3,-5,len+7,3,rail),at(-26,h))
 }
 return g(s,'translate('+x+' '+y+') skewY('+span+')')
}
function facade(x,w,top,bottom,col,slant,k){
 let y=top+w*slant
 let d='M'+x+' '+top+'l'+w+' '+(w*slant)+'V'+(bottom+w*.07)+'l-'+w+' -'+(w*.07)+'Z'
 let s=p(d,col)
 mask('facade'+k,d)
 let limestone=many(154,i=>{
  let a=r(x,x+w),b=r(top-170,bottom+70),len=r(2,19)
  return p('M'+a+' '+b+'l'+len+' '+(len*slant*r(-.12,.4))+'l-2 '+r(.6,4)+'h-'+len,i%2?'#834337':'#fff',o(r(.03,.19)))
 })
 let ridge='M'+x+' '+top+'l'+w+' '+(w*slant)
 return s+clip('facade'+k,limestone+l(ridge,'#4775a0',w*.77,o(.18))+l(ridge,'#38648e',w*.4,o(.24)))+
 l(ridge,'#c98c4a',w*.12)+l(ridge,'#fff6d9',w*.07,'transform="translate(0 -5)"')
}
const water=grad('sea','358cbf 5dcdd1 1d90bc 9fe5d6')
export function harbour(){
 let s=rect(785,704,595,73,water)+p('M947 714L1111 681L1164 694L1211 691L1262 704L1340 678V717Z','#91c4d0')+rect(1050,711,290,4,'#dbf0dc')
 s+=many(66,i=>rect(r(1010,1345),r(718,760),r(4,27),r(.5,2),i%4?milk:'#0c6bb0',o(r(.28,.83))))
 for(let [x,y,k] of [[1222,743,.88],[1251,732,.49],[1192,726,.34],[1020,737,.8]]){
  s+=g(l('M0 0V-73','#507797',1.6)+p('M-32 -4H26L15 2H-24Z','#174567')+p('M-27 -8L-2 -66L-3 -10ZM3 -59L19 -13L3 -10Z','#fffdf2')+
  p('M-27 -8L-2 -66L-14 -11Z','#ffdd96')+rect(-21,4,34,1,sun),at(x,y,k))
 }
 return s
}
let town=harbour()+
 // Far side of the bend
 facade(1279,50,528,761,'#ffeab4',-1.23,0)+
 windowBay(1290,589,19,52,-24,false,'#739d9e')+windowBay(1294,674,26,74,-10)+
 facade(1320,78,406,780,'#fff2cc',-1.2,1)+windowBay(1341,542,34,74,-21,false,'#669c96')+p("M1320 642L1385 618V786L1320 769Z",chalk)+
 facade(1376,102,222,805,'#fee0ad',-1.49,2)+
 windowBay(1404,323,44,90,-20,true,'#659ab0')+windowBay(1406,477,44,116,-16,true,'#2c84a0')+
 rect(1379,701,99,104,'#f3d39b')+rect(1407,651,59,151,glass)+
 facade(1447,237,-70,810,chalk,-.81,3)+windowBay(1507,171,89,151,-17,true,'#31899a')+
 windowBay(1512,423,88,142,-10,false,'#478e92')+
 p('M1447 630L1650 612V844L1447 816Z','#f7d69e')+
 p('M1447 761L1650 770V844L1447 816Z','#d7ad79')+
 p('M1486 831V691C1491 617 1580 607 1594 683V840Z','#fff1cc')+
 p('M1498 834V684C1506 629 1576 634 1582 682V840Z',glass)+
 rect(1516,681,66,149,'#276d88')+many(6,i=>rect(1519+i*11,684,1.7,143,'#194674'))+
 rect(1546,678,4.8,157,'#184368')+e(1536,766,5,6,gold)+
 p('M1447 638L1599 623L1590 670L1553 701L1447 715Z','#214b86',o(.36))+
 p('M1417 654L1451 598L1628 571L1615 643Z','#236792')+
 many(10,i=>p('M'+(1418+i*20)+' '+(654-i*1.25)+'l'+(33-i*2)+' '+(-55-i*1.6)+'l16 -2L'+(1438+i*20)+' '+(652-i*1.25)+'v14q-9 10 -20 0Z',i%2?'#ffefc0':'#2b8ca9'))+
 p('M1447 44L1455 36V605L1447 613Z','#ffe9b9')+
 // Backlit row to the left
 facade(938,130,154,723,'#f1ce93',.55,5)+windowBay(1021,224,40,78,23,true)+
 facade(865,128,80,724,'#fff5cf',.58,6)+windowBay(913,171,43,103,18,true)+
 facade(689,180,-38,728,'#b9d7ee',.61,7)+windowBay(750,82,70,142,17,true,'#568eae')+
 p('M942 622H1083V711L942 717Z','#c1e6f2')+p('M978 708L1005 685L1027 691L1078 696V715L957 718Z','#98bbcf')+rect(935,714,130,19,'#399bc3')+rect(944,725,107,2.3,'#68c9d5')+p('M1013 735L1022 705V736Z',sun)+p('M-210 -750H700L729 283L725 560L719 808L-200 877Z',chalk)+
 p('M-100 213L110 287L209 866L-100 892Z','#ecd29e')+
 p('M-10 588L245 627L242 828L-20 884Z','#628fc1')+
 p('M-50 470L232 584L231 692L-5 647Z','#a5c5dd')+
 p('M-10 529L163 574L141 676L-22 664Z','#315e95')+
 rect(-15,605,68,239,glass)+
 windowBay(-117,306,155,188,19,false,'#437c91')+
 // Eave of the sunlit house, and a shutter closed against the heat.
 p('M511 -31L725 43L725 112L653 74L650 50Z',grad('plasterShadow','8f978f/0/.38 ffdea2/1/.12'))+
 p('M564 -9L727 39L727 60L649 27L646 19Z','#d5ae70',o(.66))+
 l('M560 -11L729 36','#fff7db',13)+
 l('M597 6L723 43','#ddad6d',2)+
 p('M-24 196L203 265L286 314L-23 222Z','#dbab69',o(.22))+
 l('M-12 192L273 279','#ffe9bc',6)+
 l('M-16 198L279 287','#ddba84',2)+
 g(p('M-7 0H79L108 123L5 109Z','#6986a8',o(.25))+
 rect(-5,-6,85,111,'#e8c488')+rect(0,0,76,98,'#677574')+
 [0,1].map(i=>g(rect(0,0,35,94,'#9cb9a5')+rect(4,5,27,84,'#698f86')+
 many(14,j=>rect(5,6+j*5.8,25,4.2,'#a8c5ac')+rect(5,5+j*5.8,25,1.1,'#e9e2b9'))+
 rect(31,0,1.5,93,'#dfe1ad')+rect(2,44,31,6,'#a3baa2')+
 rect(i?22:0,46,13,3,'#677267'),at(i*37+2,1))).join('')+
 rect(-10,-12,96,8,'#fff5d9')+rect(-8,98,95,10,'#fff2c6')+rect(-7,108,92,4,'#c19b67'),
 'translate(24 240) skewY(16)')+
 p('M19 337L107 362L121 404L101 402L52 375Z','#7a92a3',o(.24))
town+=p('M1640 -520L2240 -525V900L1640 845Z',chalk)+windowBay(1737,112,102,170,-16,true)+windowBay(1741,401,124,157,-13,true)+windowBay(1750,698,103,168,-7)+
 p('M-630 -600H-194V910H-630Z',chalk)+windowBay(-330,319,72,203,20,true)+windowBay(-222,590,122,264,11)
let houses=layer('houses',rect(-680,-750,2990,1860,sky)+town)
let paving='M-680 980Q470 750 1197 762L1740 852L2310 939V1510H-680Z'
mask('paving',paving)
function pavement(){
 let s=p(paving,grad('ground','fffde9 f7e5bc/.23 fcebc5/.4 e0bc91'))
 let sunlit='',joints='',y=761
 for(let j=0;j<11;j++){
  let h=(6+j**2*.9)
  let x=-300
  while(x<1900){
   let w=r(4,8)*h,Y=y+r(-1.2,1.2),X=x+w
   let dx=(x-1210)*h/(y-742)*.56,dX=(X-1210)*h/(y-742)*.56
   sunlit+=p('M'+x+' '+Y+'H'+X+'L'+(X+dX)+' '+(y+h-1)+'H'+(x+dx)+'Z',rnd()<.7?'#fffefa':'#bb874d',o(r(.05,.26)))
   joints+='M'+x+' '+Y+'h'+w+'M'+x+' '+y+'l'+dx+' '+h
   x+=w
  }
  y+=h
 }
 s+=clip('paving',sunlit+l(joints,'#885435',1.1,o(.26))+
 p('M1231 761Q1433 787 1980 975V1073Q1390 808 1231 761','#dcae71')+
 p('M1231 761Q1455 791 1980 965V1050Q1395 799 1231 761','#fff1cf')+
 p('M1240 767L1510 832L1620 842L1620 766L1510 758Z','#3461a1',o(.46))+
 p('M-210 895L408 824L531 836L385 880L-210 932Z','#5485b9',o(.72)))
 s+= many(620,()=>rect(r(0,1600),r(795,1080),r(.4,6),r(.5,1.5),rnd()<.7?'white':'#693924',o(r(.12,.44))))
 return layer('street',s)
}
let street=pavement()
// Side balconies and their two spectators.
export function spectators(part){
 const child=g(
 p('M-14 549L-3 478Q18 450 45 464L59 506L48 539Z','#ffbc34')+
 p('M5 483L37 462L52 506L20 486L28 525L3 523Z','#f79416')+
 p('M13 460L13 481L34 475L31 457Z',bronze)+
 boyFace()+
 p('M14 476Q10 487 21 499L67 481L85 417L76 412L54 466Z',bronze)+
 p('M14 481L62 469L76 413L84 418L66 477L24 494Z',peach)+
 p('M74 423L69 404Q70 400 74 404L77 407L78 390Q81 386 82 391L82 401L86 388Q89 386 89 391L87 401L93 393Q97 392 96 396L91 407L96 402Q101 400 98 406L88 422Z',peach)+
 l('M83 422L91 405M64 476L79 429',skinLit,2)+
 p('M-2 491Q1 467 28 468L38 492L13 507Z',milk)+l('M24 473L34 493','#458991',4),
 'translate(25 66) scale(.763 .864)')
 const balcony=p('M-32 542L98 566L82 621L-25 605Z','#1e456c',o(.65))+
 p('M-25 529L89 549L89 569L-25 554Z','#d79052')+
 p('M-20 536L91 555L120 548L121 564L85 575L-20 557Z','#fff3c6')+
 l('M-15 550L87 566L117 558','#ba8157',4)+
 p('M93 494L128 488L126 550L93 558Z','#22425c',o(.61))+
 g(many(6,i=>g(l('M0 0V61M0 13Q-13 32 0 47Q13 32 0 13',ink,3.2)+e(0,13,4,4,gold),at(i*20,0)))+rect(-8,-4,115,6,ink)+rect(-10,5,116,2,ink)+rect(-6,54,110,4,ink)+rect(-8,-6,113,2,'#ffa958'),'translate(-9 486) skewY(9)')
 if(part==='rail') return balcony
 const cat=g(
 l('M47 5C54 -30 27 -59 48 -72C57 -77 64 -66 60 -60','#251f36',8,'stroke-linecap="round"')+
 p('M24 -24Q40 -41 51 -21L52 5L59 20H42L44 5L30 2L24 18L15 18L20 -3L8 0L3 20L-7 20L-2 -2L-10 -14L-7 -25Z','#261f32')+
 p('M-8 -15L-15 -26L-14 -43L-5 -37L4 -38L16 -44L11 -21L6 -17L-3 -13Z','#191e34')+
 e(-8,-30,3.5,4,'#fbea76')+e(1,-30,3.5,4,'#fbea76')+e(-10,-30,1.3,3,ink)+e(-.5,-30,1.5,3,ink)+
 p('M-13 -24L-5 -22L3 -27L-3 -9L7 -2L-1 0L-10 -13Z',milk)+p('M-12 -40L-7 -36L-11 -35M7 -36L12 -40L9 -34',peach)+
 l('M-7 -23L-24 -26M-7 -22L-23 -20M-5 -22L8 -18',milk,.8)+
 l('M6 -5L-16 7L-20 4','#201e34',6)+l('M-17 6L-22 3M3 18H-7M18 17H25',milk,3.8),at(1539,546,.93,-9))
 return part==='cat'?layer('cat',cat):part==='balcony'?layer('balcony',child+balcony):layer('spectators',layer('balcony',child+balcony)+layer('cat',cat))
}
const place=(x,y,u,v,s)=>at(x,y,s)+' translate('+(-u)+' '+(-v)+')'
function steepStreet(crowd){
 const town=
  rect(-350,-300,1480,1500,sky)+
  g(harbour(),'translate(-563 392)')+
  p('M-680 -680H1490V142L452 204L-330 658Z',chalk)+
  p('M-680 414L154 306L246 1027L406 1300L-300 1640Z','#f8dda9')+
  p('M110 453L257 533L338 1085L188 1280Z','#fff5d6')+
  p('M239 588L355 675L456 1030L313 1151Z','#8cb8de')+
  p('M-460 444L90 575L161 1428L-460 1760Z',chalk)+
  windowBay(-5,703,77,162,21,true)+windowBay(191,627,55,91,16,true)+
  windowBay(-65,973,118,186,6)+
  // At the turn the wall steps back, leaving a landing for the carriers.
  p('M-438 1430L121 1235L143 1332L-438 1564Z','#edc890')+
  p('M121 1235L178 1255L188 1343L143 1332Z','#996948')+
  p('M-438 1421L122 1225L180 1246L178 1256L121 1237L-438 1433Z',milk)+
  l('M-342 1432L128 1265L184 1283M-330 1464L136 1298L186 1313M22 1272L27 1301M75 1284L80 1318M3 1309L9 1341','#ba8157',2,o(.78))+
  p('M790 157L1450 -73V1260H790Z','#ffeabb')+
  p('M708 530L1450 -10V1248L728 1134Z','#ffedc7')+
  windowBay(742,712,65,95,-22,true)+windowBay(753,929,76,160,-18)+
  (crowd?g(spectators('balcony'),'translate(7 684) scale(.87)')+
  g(spectators('cat'),place(185,694,1541,545,.74)):'')+

  windowBay(88,360,70,116,18,true)+windowBay(800,196,80,139,-18,true)+
  windowBay(948,483,116,221,-19,true)+windowBay(980,851,123,319,-9,false,'#3b72a0')+
  windowBay(-249,467,112,252,19,true)+windowBay(-292,1165,117,297,10,true)+
  p('M-450 182L433 182L403 189L-430 533Z','#f7dbab',o(.46))
 const stones='M-680 1623L143 1332L188 1343L578 1146L780 1121L1450 1251V2300H-680Z'
 mask('stones',stones)
 let grade=p(stones,grad('hill','fff6d5 fcdcb0 fff7d9'))+
  clip('stones',p('M-540 1490L145 1312L224 1348L-540 1654Z','#7f8ea6',o(.56))+
  many(12,i=>l('M'+(-522+i*118)+' 1820L671 1142','#a57653',1.8,o(.21)))+
  many(9,i=>l('M-230 '+(1160+i*i*8.3)+'L890 '+(1150+i*i*6),'#906344',1.2,o(.29))))+
  many(290,i=>rect(r(0,840),r(1380,1760),r(1,8),r(.5,3),i%2?'white':'#9f6a43',o(.34)))
 return town+grade
}

export function streetView(hill,crowd=true){
 return hill?steepStreet(crowd):houses+street+(crowd?spectators():'')
}

export function boyFace(puzzled=false){return (
 p('M-1 446Q-2 416 28 414L49 424L52 438Q66 445 54 448Q54 467 38 467L12 458Z',peach)+
 p('M41 422L52 438L59 444L52 446L50 455L31 446Z',skinLit)+
 p('M15 463Q5 468 -3 457Q-18 457 -11 442Q-19 426 0 420Q2 403 20 410Q39 399 47 413Q66 414 56 429L41 425L33 436L28 430L25 450L12 444Z',hair)+
 p('M-11 431Q-4 420 7 424Q9 411 24 414L31 410L47 413L32 420L35 423L11 426L2 438Z','#774134')+
 e(22,448,6,8,peach)+l('M19 449Q20 442 24 449',bronze,1.8)+
 e(43,437,5.1,6.5,milk)+e(45,437,3.1,4.4,hair)+e(46,435,1.3,1.4,'white')+
 l(puzzled?'M35 424L46 428':'M36 431Q40 426 46 429',hair,2.2)+
 (puzzled?e(47,456,4,4.5,hair):p('M38 451Q45 454 53 450Q49 467 38 451',plum)+l('M41 452Q47 454 52 451',milk,1.8))+
 e(34,446,5.5,3.6,'#f08042')+e(33,445,1,1,leather)+e(37,446,.9,.9,leather)+e(34,449,.9,.9,leather)) }
