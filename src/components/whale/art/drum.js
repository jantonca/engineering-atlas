import {p,l,e,many,rect,g,at,grad,milk,navy,deep,hair,brass,sun,gold,plum} from './brush.js'
import {grip} from './crew.js'
const uniform=grad('linen','fffdef fff5d7/.49 b1c4d5/.53 6580a2',.88,.66)
let brassBand=grad('metal','794127 f7b239/.13 ffd764/.28 fff7b5/.35 f9b631/.43 b34d10/.67 f6a51c/.85 ffe5a2',1,.15)
const vellum=grad('drumface','fff6bb f3cf84 b67538',.53,1)
function drum(){
 const shell=p('M51 805L154 819L145 894L42 880Z',brassBand)+e(148,857,15,39,'#613425','transform="rotate(8 148 857)"')
 let detail=''
 for(let i=0;i<5;i++)detail+=g(l('M0 0L9 60L19 1','#7a381a',3.6)+l('M1 0L10 60L20 1','#ffed9b',1.65)+rect(-3,-2,8,9,navy)+rect(6,54,7,10,navy)+e(0,0,2,2,sun),at(56+i*19,814+i*2.5,1,7))
 return shell+detail+
 p('M48 797L155 812L159 825L49 810ZM42 875L150 888L147 900L37 885Z',navy)+
 l('M54 806L157 819M41 879L149 893',brass,3)+
 g(e(0,0,32,46,brassBand)+e(-4,0,28.5,43,navy)+e(-6,0,25,40,vellum)+
 e(-8,-2,21,36,'#fff5c5')+p('M-19 -32Q-42 16 -4 34Q-15 28 -17 11Z','#edc57c')+l('M-27 -14Q-12 -53 7 -28',sun,3),at(50,842,1,8))
}
const drumCoat= p('M149 756L179 737L181 703L196 703L208 747L169 792Z','#974122')+
 p('M179 743L181 704L189 704L190 736Z','#e88641')+
 grip(190,708,1.1,-9,sun,'#a8b8c3')+
 p('M147 739L178 729L204 772L165 785Z',uniform)+
 p('M159 731L187 723L200 756L164 758Z',navy)+
 // Short jacket, diagonally slung strap
 p('M117 739L164 727Q191 742 188 787L182 817L207 863L165 847L156 857L100 838Z',uniform)+
 p('M109 755L121 743L133 805L114 818Z',navy)+
 p('M148 734L169 736L112 826L95 818Z',navy)+
 l('M154 737L105 818',brass,3)+rect(138,755,14,16,brass,'transform="rotate(29 145 763)"')+
 p('M130 822L183 806L190 827L137 836Z',navy)+
 p('M117 749L111 728L155 716L162 736Z',navy)+l('M118 745L161 733',brass,3)+
 // Head high, looking straight ahead
 g(e(158,702,19,18,hair)+e(166,714,14,14,hair)+
 p('M104 691Q102 718 116 730L143 730L151 707L143 685Z','#9e3922')+
 p('M102 685L100 701L90 711L100 715L105 728L119 730L131 711L131 688Z','#cb642f')+
 p('M98 701L90 711L104 711L101 706L109 694L131 692L108 685Z','#ffb958')+
 p('M105 700Q112 694 120 699L111 698Z',deep)+p('M103 705Q109 700 116 704L108 708Z',milk)+e(106,705,2.4,3,deep)+
 p('M102 718L120 715L113 723L106 722Z',plum)+l('M103 718L116 717',sun,2)+
 p('M128 695Q131 682 152 686Q166 692 160 719L146 724L140 707L133 709Z',hair)+
 e(137,710,6,8,'#e38241')+e(138,718,4,5,brass)+
 p('M96 687L83 625L154 620L151 688Z',navy)+p('M87 625L106 625L114 680L99 684Z','#31577d')+
 p('M91 654L89 641L155 638L153 651Z',milk)+l('M86 628L155 624M96 680L153 677',brass,4)+
 p('M97 682L146 677L124 690Q93 701 72 692Z',deep)+l('M74 693Q98 698 119 691',brass,2)+
 e(109,662,10,12,brassBand)+e(107,661,6,8,sun)+
 p('M101 625C87 621 110 600 83 585Q124 596 110 625Z',gold)+
 l('M145 685Q155 741 109 729',brass,2.5), 'rotate(-9 126 699)')+
 drum()+
 p('M170 739Q194 746 201 783L165 799L150 780Z',uniform)+
 p('M153 742Q177 731 190 745L194 756L157 764Z',navy)+
 l('M156 750L191 743',brass,4)+many(8,i=>l('M'+(156+4.5*i)+' '+(749-i)+'l5 14',brass,2.5))+
 p('M199 779L204 814L157 836L144 819L181 803L176 790Z','#8e341d')+
 p('M188 789L199 785L198 805L152 830L148 822L181 803Z','#df7736')+
 p('M165 788L201 773L206 791L172 804Z',navy)+l('M169 795L202 783',brass,3)
export function drummer(add){
add('drum',drumCoat,8,569,216,346)
add('baton',l('M-13 0H139',navy,8)+l('M-12 0H139',brass,3.6)+e(139,0,13,11,navy)+e(139,0,10,8,gold)+e(137,-3,5,2,milk),-17,-15,174,30,2)
add('mallet',l('M-17 0H103','#753926',7)+l('M-17 1H103','#ffd778',3.3)+e(103,0,11,10,navy)+e(105,2,5,4,'#6291ae'),-20,-13,141,26,2)
add('glove',grip(0,0,1.3,0,milk,'#9dafb4'),-21,-20,42,40,2)
add('hit',l('M-14 -19L-24 -41M-18 -6L-44 -16M-21 7L-45 17M-9 17L-20 38',sun,5,'stroke-linecap="round"'),-51,-50,56,100)
}
