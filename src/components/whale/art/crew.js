import {p,l,e,many,rect,g,at,o,grad,ink,milk,red,navy,deep,hair,leather,brass,sun,gold,peach,skinLit,bronze,plum,pants,coral,hi,cherry,faceRed} from './brush.js'
// Brass ferrules go into the same stitched leather cups all along the hem.
function socket(x,y,s,a){
 return g(e(0,-3,17,10,'#101335',o(.38))+
 p('M-15 -15Q0 -19 15 -15L12 1H-12Z','#512538')+
 p('M-13 -13L10 -13L8 0L-10 1Z','#a7532d')+
 l('M-13 -13Q0 -16 13 -13M-11 -8H11',gold,2)+
 e(0,0,13,7,gold)+e(0,0,9.7,5,'#180f27')+
 l('M-6 5Q2 7 10 2',sun,1.4)+e(-9,-10,1.3,1.5,milk)+e(9,-10,1.3,1.5,milk),at(x,y,s,a))
}
// The line of the pole passes behind curled fingers, in front of the palm.
function grip(x,y,s=1,a=0,f=peach,c=bronze,flip=1){
 return g(p('M-9 8Q-14 0 -10 -7L-5 -9Q6 -13 10 -7L9 6Q7 11 -4 10Z',c)+
 many(4,i=>g(p('M-6 -1Q-4 -3 7 -2Q11 -1 8 1Q3 3 -5 2Z',f)+l('M4 -1L7 -1',sun,.72,o(.64)),at(1-i*.48,-8+i*4.2,1-i*.05,-6)))+
 p('M-9 7Q-16 -6 -9 -11Q-6 -12 -6 -8Q-4 -6 1 -4Q4 0 -1 0L-7 -2Z',f)+l('M-10 -8Q-8 -6 -2 -4',sun,1.1,o(.55)),at(x,y,s,a)+' scale('+flip+' 1)')
}
function shoe(x,y,s=1,a=0,flip=1){
 return g(p('M-12 -15L10 -15L13 -2Q12 4 3 4H-28Q-37 2 -31 -4L-19 -8Z',deep)+p('M-28 -5L-15 -12L-8 -10L-16 -6L-26 -3Z','#507499')+
 p('M-33 0Q-16 3 13 -1L12 4H-28Z','#fff0be')+l('M-17 -9L-13 -5M-13 -11L-8 -7M-8 -12L-4 -8',sun,1.4),at(x,y,s,a)+' scale('+flip+' 1)')
}
const sweat=(x,y,a)=>g(p('M0 0Q-7 9 -1 11Q5 10 0 0',sun)+e(4,14,1.6,1.8,sun),at(x,y,1,a))
let chinHead= p('M325 735L329 760Q348 775 363 751L352 734Z',plum)+p('M316 713Q311 739 327 750L342 750L356 736L355 709Z','#d9773a')+
 p('M317 714L313 735L307 738L320 742L330 738L337 720Z',peach)+
 p('M306 707Q303 702 320 701Q342 697 355 713L368 720Q370 730 362 738L352 748L342 736L339 723L324 718L308 716Z',hair)+
 p('M306 707Q313 699 339 704Q324 703 309 711Z','#643b3c')+
 e(345,731,5.5,7,'#ed934c')+
 p('M313 737Q323 730 336 741L345 740Q345 749 321 746Q309 748 306 741Z',hair)+
 l('M315 724L324 727L316 729M316 720L328 723',hair,2)+sweat(304,715,32)+sweat(365,735,-29)
let proudHead= p('M516 731L520 753L546 746L546 722Z',plum)+
 p('M506 690L546 686L558 705L545 725L531 742L506 740L503 728L494 726L506 715Z',faceRed)+
 p('M548 690L559 704L558 727L551 737L532 734L539 723L531 714L528 699Z',hair)+e(539,717,6,8,'#eb733f')+
 p('M504 718L493 724L505 727Z','#ffaf58')+p('M501 717L505 707L517 710L511 717Z',sun)+e(506,713,2.55,3.8,deep)+
 p('M500 704Q505 700 518 706L509 706L500 708M500 727Q505 723 514 726Q523 729 526 721Q529 732 515 731L500 729Z',hair)+p('M503 731Q514 734 526 729Q512 746 503 731',plum)+p('M504 731Q513 734 524 730Q511 738 505 734Z',milk)+e(523,718,8,5,'#ee3623',o(.71))+
 p('M494 696Q496 674 530 674L554 684L556 705L498 703Z',milk)+p('M524 675L542 683L548 698L533 697Z','#a3cfdb')+
 p('M492 694L553 699L557 706L516 702L489 696L470 688Z','#164d68')+
 p('M479 684L514 694L546 701L502 696L470 687Z',sun)+l('M499 697L539 701',brass,2)+sweat(485,703,19)+sweat(556,708,-26)
const liftedHead=g(
 p('M951 641Q975 617 984 644T1012 664Q1000 684 984 670Q979 663 975 659Q976 674 963 681L949 649Z',hair)+
 p('M906 658Q917 632 936 644L956 663L952 678L935 695L920 685L922 676Z','#9e3a25')+
 p('M910 645L937 645L939 665L924 679L909 673L908 663L900 659Z','#e68040')+
 p('M900 657L911 649L916 661L908 667L908 661Z','#ffbe60')+
 p('M898 645Q909 619 936 628Q970 630 959 667L948 675L936 667L927 649L909 652Z',hair)+
 p('M951 634Q964 646 959 659L960 641L966 636L960 630Z',brass)+
 l('M902 644L934 640L957 658',sun,3)+e(934,662,5,6,'#e88045')+e(935,669,2.7,2.7,milk)+
 e(914,654,3.7,4,milk)+e(913,652,1.9,2.6,deep)+p('M912 670Q917 664 920 670L915 673Z',hair)+sweat(972,662,-44),at(958,674,.94,21)+' translate(-926 -657)')
let veteranHead=
 p('M1075 672L1101 659L1111 696L1098 711L1076 692L1067 684Z',peach)+
 p('M1072 675Q1064 655 1084 654Q1104 637 1115 660L1111 682L1097 681L1098 667L1082 667Z','#d6caba')+
 p('M1070 661L1080 650L1090 652Q1112 640 1116 665L1097 659L1099 665L1075 667Z',sun)+
 p('M1070 683L1082 686L1097 677L1104 687L1093 705L1079 703L1068 695Z','#b5b0ac')+
 p('M1076 683L1070 689L1064 686L1069 694L1085 692L1098 684L1091 698L1095 700L1086 706L1075 699Z',milk)+
 e(1099,676,5,6,peach)+l('M1070 673L1082 674L1097 669',hair,2)+e(1079,679,4.7,4.3,milk)+e(1077,679,2.7,3,deep)+sweat(1118,669,-23)
let smallHead= g(
 p('M1330 691L1354 694L1359 713L1347 727L1330 711L1321 704Z',peach)+
 p('M1335 695L1330 687Q1331 669 1353 683Q1365 683 1363 705L1353 711L1340 696L1334 693Z',hair)+
 p('M1327 687Q1328 674 1357 683L1349 685L1337 688Z','#844127')+e(1333,700,3.2,4,milk)+e(1332,699,2,2,ink)+
 p('M1327 707Q1337 703 1335 711L1329 710',hair)+sweat(1364,696,-24),'translate(-12 -7)')

export {grip,shoe,sweat}
export function crew(add){
add('socket',socket(0,0,1,0),-20,-21,40,32,2)
add('hand',grip(0,0,1.13),-18,-16,36,32,2)
add('shoe',shoe(0,-4,1.1),-40,-24,59,27,2)
add('drop',sweat(0,0,0),-8,-3,18,23)
const faces=[[chinHead,336,753],[proudHead,528,742],[liftedHead,955,696],[veteranHead,1091,699],[smallHead,1332,707]]
faces.forEach(([head,x,y],i)=>add('face'+i,g(head,at(-x,-y)),-66,-76,143,100,2))
const hat=p('M-31 -44Q-16 -76 20 -57Q34 -51 31 -36L12 -43L-20 -44L-50 -37L-49 -41Z',milk)+l('M-30 -44Q-14 -51 29 -40','#36778c',5)
add('face5',g(chinHead,at(-336,-753))+hat,-60,-72,110,96,2)
add('face6',g(veteranHead,at(-1091,-699))+p('M-24 -32Q-36 -68 9 -56L27 -45L16 -31Z',navy)+l('M-35 -31L17 -29',brass,4),-52,-72,102,96,2)
add('face7',g(smallHead,'scale(1.22) translate(-1332 -707)')+hat,-60,-72,108,96,2)
// The second rank includes a pair of neighbours, schoolchildren
// and older relatives. Keep the expression separate from the haircut.
for(let j=0;j<9;j++){
 const dark=j%3===1, skin=dark?'#bb592e':j%2?'#ed8752':peach
 const curls=[hair,'#241c37','#8a3824','#f6dec0'][j%4]
 const cheek=p('M-21 -38Q-39 -17 -28 -10L-23 -2Q-12 4 4 0L15 -14L14 -39Z',skin)+p('M-25 -24L-38 -13L-21 -14Z',skin)+
 e(-22,-22,5,6,milk)+e(-24,-22,2.6,3.4,navy)+e(-14,-13,6,4,'#df5034',o(.56))+
 l('M-30 -31L-16 -30',hair,2.6)+
 (j%2?e(-24,-8,4,3,hair):p('M-29 -10Q-24 -6 -12 -11Q-19 2 -29 -10',hair)+l('M-26 -9L-18 -9',milk,2))
 const cut=p('M-33 -31Q-23 -61 9 -46Q33 -41 24 -17L16 -6L3 -12L-4 -34L-24 -27Z',curls)+
 (j%3===0?many(7,i=>e(-20+i*7,-42-7*Math.sin(i*.68),11,12,curls)):j%3===1?e(21,-47,16,18,curls):p('M4 -45Q39 -43 32 -14Q28 6 42 11Q13 21 14 -10Z',curls))
 const trim=j===1||j===5?hat:j===2||j===4?l('M-29 -33Q-5 -41 23 -27',milk,6):j===7?l('M-31 -23L8 -21',navy,3)+e(-24,-21,10,10,'none','stroke="#112850" stroke-width="3"'):''
 add('face'+(8+j),cheek+cut+e(3,-17,6,8,skin)+trim,-57,-71,109,92,1.4)
}
for(let i=0;i<3;i++){
 const hue=[coral,grad('cherry','ff885f f34732/.4 d42928/.82 951932',1,.6),grad('currant','ff8454 f74632 a11527',.42,1)][i]
 const shirt=p('M-13 -90L14 -93L16 -70L-13 -69Z',bronze)+
 p('M-38 -54Q-31 -81 -14 -83Q0 -72 12 -84Q38 -82 39 -55L41 -31L49 -3Q20 7 -42 0Q-48 -24 -38 -54',hue)+
 p('M-36 -60Q-24 -79 -12 -79Q-39 -52 -30 -23L-23 -6L-39 -14Q-45 -41 -36 -60',hi)+
 p('M25 -63Q20 -26 -7 -22Q16 -19 31 -32L41 -8L3 -1L49 -3Z',cherry,o(.61))+
 l('M-41 -7Q3 1 44 -10M-14 -82Q2 -71 13 -84',i===1?milk:'#ff9959',2.5)
 add('shirt'+i,shirt,-54,-100,110,111)
}
add('shorts',p('M-39 -8Q-5 -4 39 -9L39 18L-36 22Z',pants)+p('M-34 -2L13 1Q-19 5 -29 19Z','#396083'),-44,-13,90,40)
add('pole',rect(-6,0,12,256,leather)+rect(-4,0,8,256,'#d0792b')+rect(-3,0,3.2,256,'#ffdd84')+
 many(5,i=>g(rect(-6,0,12,3,leather)+rect(-6,4,12,2,brass)+rect(-6,7,12,2,leather),at(0,8+i*51)))+
 rect(-6,0,12,8,gold)+rect(-6,245,12,11,leather)+rect(-6,247,12,2,brass),-8,0,16,256,2)
// Long axis of each limb is local +y. Width stays constant at the joint.
function limb(name,w,c,h,trim='',end=''){
 add(name,g(p('M-10 2Q-10 -10 0 -10Q10 -10 10 2L9 49Q9 59 0 59Q-9 59 -9 49Z',c)+
 p('M-8 2Q-8 -7 -1 -8L-4 46L-8 48Z',h)+trim+end,'scale('+(w/20)+' 1)'),-w*.6,-12,w*1.2,74,2)
}
limb('sleeve',32,bronze,peach,p('M-11 3Q-11 -15 2 -12Q11 -9 11 3L11 31H-11Z',red)+p('M-10 0Q-7 -13 0 -10L-6 4L-7 29H-11Z',hi)+rect(-11,26,22,2.6,'#ffca82'))
limb('arm',17,bronze,skinLit,rect(-6,0,11,51,peach))
limb('thigh',35,pants,'#3e6282',rect(-10,38,20,3,'#8094a0'))
limb('calf',22,bronze,peach,rect(-9.5,25,19,25,milk)+rect(-9.5,29,19,3,'#29758b'))
limb('stripe',32,navy,'#355271',rect(-6,0,2,50,brass))
limb('boot',27,navy,'#355271',rect(-6,0,2,46,brass)+rect(-10,32,20,18,milk)+rect(-10,37,20,3,brass))
add('wave',p('M-6 5L-16 -12Q-17 -17 -13 -15L-8 -9L-11 -26Q-9 -32 -6 -26L-3 -16L-2 -31Q1 -36 3 -30L3 -16L7 -29Q12 -33 11 -25L9 -14L14 -21Q19 -23 17 -15L8 5Z',peach)+l('M-6 -10Q0 -13 5 -6',bronze,2),-22,-39,44,50)
add('rope',rect(0,-1,100,2.7,leather)+rect(0,-1,100,1,sun),0,-3,100,6)
}
