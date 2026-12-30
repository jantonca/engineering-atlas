// Adapted from the side view in sketch A. Bake together with the match cast.
import {g,trans,line,oval,path} from './brush.js'
import {drawings} from './poses.js'
import {file} from './canvas.js'
import {createRequire} from 'node:module'
const require=createRequire(import.meta.url)
const sharp=require(require.resolve('sharp',{paths:[require.resolve('astro')]}))
let defs=''
function gradient(name,[x,y,a,b],colors){
  defs+='<linearGradient id="'+name+'" gradientUnits="userSpaceOnUse" x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'">'+
    colors.map(([stop,tint])=>'<stop offset="'+stop+'" stop-color="'+tint+'"/>').join('')+'</linearGradient>'
  return 'url(#'+name+')'
}
const teal=gradient('paint',[0,-8,0,53],[[0,'#a4e6ce'],[.16,'#52bcb1'],[.48,'#379898'],[.64,'#367b80'],[.92,'#185064'],[1,'#16334a']])
const glass=gradient('glass',[117,-166,94,-16],[[0,'#c7ece7'],[.5,'#7eafc1'],[1,'#3d6980']])
const chrome='#f3f3cb',dark='#162432'
function wheel(t){
  return g(trans(t,40),oval(6,0,30,31,'#12202a')+oval(-4,-2,29,30,'#0b1924')+
    oval(3,-1,28,30,'#273548')+oval(3,-.5,24,26,'#192535')+
    oval(3,-1,17,19,'#698390')+oval(3,-1,16,17,'#ced5c0')+
    oval(4,0,12.5,13.5,'#405562')+oval(3,-2,10,11,'#859ca3')+
    path('M-6 -6Q-4 -16 7 -12L12 -8L9 -5L6 -7L2 -4Z',chrome)+
    path('M-4 5L10 -2L13 0L5 9L-2 7Z','#455c6a')+oval(-4,-7,2,2,'#fff'))}
const hood=path('M0 37Q-6 15 0 0L51 -100Q57 -113 70 -115L390 -115Q413 -112 414 -98V-59L348 44L301 43L137 50H28Z','#143944')+
  path('M-1 16Q-4 -4 9 -21L51 -101Q55 -114 66 -115L393 -115Q409 -113 411 -103L353 9L22 8Z','#80cfc1')+
  path('M0 10L-1 5Q-1 -4 9 -22L52 -103Q58 -114 72 -115H167L106 -9L34 -6L20 -3Z','#b4e4cd')+
  path('M23 -13L72 -106L148 -108L93 -15Z','#8ecabd')+
  line('M21 -12L70 -106L144 -108M5 -15L54 -103L61 -109',chrome,2)+
  path('M-9 2L-8 -12L50 -102L51 -99L52 -74L-4 32Z','#459692')+
  path('M-8 -3L40 -86L41 -54L-6 30Z',dark)+
  line('M-7 4L40 -78M-7 12L40 -70M-7 20L40 -62','#b1d3c9',2)+
  path('M-11 25L45 -66L47 -54L-4 43L-12 39Z','#27506a')+
  line('M-11 25L45 -66',chrome,3)
let coach=path('M-5 35L-3 9Q-4 -4 18 -5L91 -8L128 -66L304 -66Q318 -64 332 -18L349 -8Q360 0 350 38L340 46L329 47Q327 5 295 6Q264 7 260 46H93Q90 6 55 6Q26 6 22 47L8 46Q-6 46 -5 35',teal)+
  line('M4 4L347 1M91 38L259 38M-4 36L22 36M330 36L353 33','#c3e8ce',2.7)+
  line('M4 9L28 9M77 9H268M318 8L348 7M95 42H258','#264c5b',3)+
  line('M93 -5L98 34Q99 39 107 39H221L225 -3M255 39L266 -1M324 -3L333 11','#205d64',1.5)+
  path('M185 7H213L211 12H186Z M285 5H307L304 9H284Z',dark)+
  line('M185 7L210 7M284 5H307',chrome,2.8)+
  path('M-6 34H18L16 45H-4L-8 42Z M334 33H358L355 41L335 43Z','#466573')+
  path('M-6 34H19L16 39H-7Z M334 33H358L357 37H334Z',chrome)+
  path('M337 -9Q352 -6 353 4L348 19H340Z','#304c59')+path('M340 -7L352 -1L351 6H340Z','#d1ded5')
for(let [a,b] of [[46,-88],[0,-1]])coach+=g(trans(a,b,.75,1),oval(0,1,15,14,'#31686e')+
  oval(-2,0,13,14,chrome)+oval(-5,1,12,12,'#607d83')+oval(-7,0,10,11,'#fff7bf')+
  path('M-16 1Q-18 -10 -7 -10L-1 -6L-10 -5L-10 0Z','#fffef1'))
let cabin=path('M63 -8L123 -110L176 -165H354L322 -56L345 -6L342 -2H87Z','#32696e')+
  path('M159 -115L174 -164L360 -165L407 -102L357 -5L341 -15L313 -65Z','#69b9ae')+
  path('M309 -61L363 -155L399 -107L351 -18L340 -23Z',glass)+
  path('M67 -10L121 -111L176 -165L121 -61L97 -7Z',dark)+
  path('M71 -14L123 -110L174 -158L123 -62L95 -12Z',glass)+
  path('M81 -31L117 -95L155 -138L106 -44Z','#bddee1')+
  line('M79 -21L106 -75M103 -67L128 -110',dark,2)+
  path('M95 -5L128 -62H304L335 -6Z','#193749')+
  path('M104 -7L133 -59H216V-7Z','#101f2e')+
  path('M157 -55H208L183 -31H143Z','#416073')+
  path('M226 -58H296Q305 -52 320 -8L227 -7Z',glass)+
  path('M241 -55L270 -54L238 -12L227 -11V-30ZM285 -55H298L266 -11H255Z','#97bbc7')+
  path('M267 -17L318 -23L320 -9L260 -9Z','#38556b')+
  line('M92 -5L125 -63M221 -7L221 -61M332 -6L308 -60','#a4d9bf',5)+
  line('M90 -4L337 -4',chrome,2.5)+
  path('M113 -59L170 -167L185 -177H356L372 -167L318 -61L301 -56H128Z','#756e69')+
  path('M114 -63L170 -171Q174 -179 190 -180H354Q372 -178 372 -172L322 -74Q315 -60 302 -60Z','#fff0c9')+
  path('M120 -64L174 -171Q179 -178 203 -178H350L325 -169L193 -167L138 -70Z','#fffce3')+
  path('M127 -63L293 -67L316 -76L349 -137L366 -164L320 -74Q314 -61 299 -61Z','#e3d5b8')+
  line('M114 -61H309L320 -67','#fffde8',2)
// The side window is open. The driver rests one arm across the sill.
const driver=path('M173 -30Q201 -42 202 -7H152Z','#44596a')+
  line('M114 -5Q117 -37 134 -24L146 -6','#486171',4)+
  path('M162 -28Q158 -20 138 -18L131 -24L125 -22L122 -16L132 -16Q154 -4 168 -11Z','#c28470')+
  path('M165 -30Q175 -35 184 -26L192 -5H144L148 -19L161 -23Z','#f0dfa0')+
  path('M172 -33L175 -24L158 -16L160 -28Z','#9a5b59')+
  path('M146 -45Q153 -58 169 -51L177 -43L173 -32L167 -31Q164 -20 151 -23L148 -31L143 -33L147 -39Z','#da9780')+
  path('M149 -48L161 -48L157 -39L160 -35L149 -31L143 -33L147 -39Z','#f9cda2')+
  path('M145 -46Q141 -50 152 -55Q168 -60 177 -50L181 -40L176 -32L169 -33L163 -38L159 -46Z','#adb6bb')+
  path('M144 -46Q140 -53 155 -56Q169 -60 176 -50L165 -53L161 -50L153 -51L154 -48Z',chrome)+
  path('M148 -33L160 -34L163 -30L158 -29L152 -30L149 -28Z','#e7d4b5')+
  path('M145 -42L156 -42L155 -36Q145 -34 145 -42M154 -42L168 -43V-41L154 -40Z',dark)+
  line('M147 -41L152 -41','#d2dee1',1.1)+oval(167,-38,2.7,3.4,'#e5ad89')+
  path('M159 -18Q174 -26 179 -17L183 -5L169 1L155 -5Z','#fff2bf')+
  path('M160 -8L163 2Q152 6 142 3L131 3Q126 3 125 9L127 13L136 11L138 9L166 14Q175 14 174 6L171 -10Z','#a4625f')+
  path('M160 -8L164 3L138 1L128 3L124 8L125 12L132 9L139 7Q169 12 171 8L169 -6Z','#f6b791')+
  line('M140 1L139 8',dark,4)+oval(140,4,3,3,'#c6d7c6')+
  path('M83 -6L93 -6L102 7L93 9L88 3L76 3Z',dark)+oval(81,-3,11,6,chrome)+oval(85,-3,8,5,'#57747a')
const art=hood+wheel(52)+wheel(292)+coach+cabin+driver
const poses=drawings()
// Three running strides, first surprise and the full reaction.
const cast=[
  ['nineRun0','captain0','blow0','seven0','appealRun0','save0','ball'],
  ['nineRun5',null,null,null,'appealRun5','save5'],
  ['nineRun11',null,null,null,'appealRun11','save11'],
  ['nine4','captain3','blow8','seven4','appeal4','keeper4'],
  ['nine9','captain6','card12','seven9','appeal9','keeper9']
]
const players=cast.map((row,i)=>row.map((id,j)=>{
  // Only the runners use the two intermediate strides.
  if(!id)return ''
  const {figure,contact,shadow}=poses[id]
  return g(trans(j*144+55,i*148+463,.587),g('opacity=".5"',contact+shadow)+figure)
}).join('')).join('')
const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1008" height="1089"><defs>'+defs+'</defs>'+
  g(trans(30,242,1.29),art)+players+'</svg>'
await sharp(Buffer.from(svg)).webp({quality:82}).toFile(file('motorist.webp'))
