import {p,e,rect,o,grad,radial,milk,navy,brass,sun} from './brush.js'
export function light(add){
add('shadow',e(0,0,49,9,'#112951',o(.8)),-52,-11,104,22)
add('shade',e(0,0,99,36,radial('contact','091937/0/.83 11234e/.4/.57 102858/1/0')),-100,-40,200,80)
add('spark',p('M0 -21Q1 -2 15 0Q1 0 0 20Q-1 1 -15 0Q-1 -2 0 -21',milk)+e(0,0,4,4,'white'),-17,-23,34,46)
add('sparkle',rect(0,-1,100,2,milk),0,-3,100,6)
add('gull',p('M-32 -11Q-17 -11 0 -2Q16 -15 33 -9Q14 -10 0 5Q-12 -5 -32 -11',milk),-35,-18,70,28)
for(const [i,col] of [sun,brass,'#41b6b2',navy].entries())add('paper'+i,rect(-5,-9,10,18,col),-8,-13,16,26)

 add('cast',p('M138 907Q221 853 517 832L511 821L858 823Q1130 779 1290 791L1240 799L1348 806L1214 812L1162 809L1088 824Q1209 847 1280 826Q1220 866 1029 850C916 933 476 949 138 907',grad('cast','5d93c4 577eb9 41649e 26497c'),o(.91)),130,770,1230,180,.8)
}
