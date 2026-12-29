import {head} from './heads.js'
import {terry,use} from './brush.js'
import {cast} from '../figures.ts'

const robes=['plum','milk','sage','marigold','night','sage','hotel']
const cloth=['#592b52','#9aa9c3','#637256','#df7a28','#24304b','#2e5243','#ecdfd5']
const suit=['#51344e','#6675a0','#596744','#ffb234','#353e65','#d65b38','#39609e']
const collar=(color,w,d)=>`<path stroke="${color}" stroke-width="${w}" stroke-linecap="round" d="${d}" fill="none"/>`

export function bather(j,jump=false){
  const id=cast[j],turn=[2,3,2,4,3,2,5][j]
  const skin='url(#'+(id==='ice'||id==='search'?'umber':'skin')+')'
  const face=terry(head(id,turn,id==='child'))
    .replace('M-11 8Q2 4 11 8','M-12 5Q1 17 11 4')
    .replace('M-6 4L9 4','M-7 3Q1 10 9 2')
  const ring=id==='ring'?`<ellipse cy="76" rx="101" ry="34" fill="url(#ring-white)"/>
    <path d="M-99 72Q-93 50 -63 50L-43 88L-84 95ZM-26 82H18V111H-28ZM55 65L88 60L94 87L53 103Z" fill="url(#ring-red)"/>`:''
  const wet=['peer','white','ice'].includes(id)?`<path transform="translate(${id==='peer'?8:0} 0)" d="M33 -37Q35 -8 28 -5Q39 -5 38 -35M42 -31Q42 -10 38 -9L47 -25" fill="${id==='peer'?'#a59ba9':'#442938'}"/><path d="M42 25Q38 33 41 35Q45 36 42 25" fill="#fcffff"/>`:''
  const body=`<path d="M-18 16L-21 37${jump?"L-45 45L-43 80H45L45 44":"Q-58 40 -64 58L-76 83Q-3 95 69 77L58 52Q48 39"} 19 37L15 15Z" fill="${skin}"/>
    <path d="M-34 40Q-32 60 -18 66Q23 79 29 39L42 42L51 85H-56L-47 43Z" fill="${suit[j]}"/>
    <path d="M-51 44Q-15 29 15 33L24 44L-1 57Z" opacity=".25" fill="#5c3045"/>`
  const limbs=jump?collar('#db8059',18,'M-37 46L-82 -2L-95 -31M40 49L78 5L95 -35')+
    collar('#e58d64',5,'M-99 -32L-103 -47M-95 -34L-96 -48M-90 -32L-88 -45M-90 -25L-80 -32M90 -28L80 -33M90 -39L88 -49M95 -40L96 -52M100 -38L104 -48')+
    collar('#ec9664',12,'M-66 123L-68 137M71 152L87 153')+
    collar('#db7d52',25,'M-24 104L-37 129L-64 121M22 103L55 121L73 149')+
    '<path fill="#2d436a" d="M-49 76H48L52 122L-1 103L-46 120Z"/>':''
  return `<g transform="translate(110 110)">${limbs+body+ring+face+wet}</g>`
}
function robe(j){
  return `<g transform="translate(${68+119*j} 28) rotate(${[-4,2,6,0,-3,3,7][j]}) scale(1 ${j===5?.77:1})">
    <path fill="#533849" d="M-7 6Q-10 -18 5 -13Q16 -10 4 7L1 19H-6Z"/>
    <path fill="url(#${robes[j]})" d="M-10 2Q-20 17 -43 22L-56 90L-40 99L-31 68L-39 159Q-13 165 36 155L31 63L43 94L54 87L39 21L9 1Z"/>
    <path fill="#4a3658" opacity=".29" d="M-30 31L-24 100L-14 149L-18 91L4 80L-6 55L-28 18M31 49L15 88L23 157L33 156Z"/>
    ${collar(cloth[j],10,'M-17 9L19 79M17 6L-11 73L-22 151M-31 80L34 80M9 77L18 122')}
    ${collar('#fff8e0',3,'M-12 7L3 38L17 8M-31 76L30 77')}
    ${j===6?collar('#bd4530',15,'M-29 16L-36 123'):''}
    ${j===5?collar('#e59843',21,'M-33 45L30 53'):''}
  </g>`
}
export async function baths(save){
  for(const [j,id] of cast.entries())await save('swim-'+id,bather(j),220,198,1.6)
  await save('jump',bather(5,true),220,281,1.3)
  for(const [i,id] of cast.entries()){
    await save('hang-'+id,`<g transform="translate(${-119*i} 0)">${robe(i)}</g>`,137,204,1.5)
  }
  await save('clipboard','<rect fill="#502e38" x="6" y="8" width="592" height="492" rx="26"/><rect fill="url(#cedar)" width="593" height="486" rx="22"/><path fill="#383648" d="M208 0H390V45H208Z"/><path fill="#edca94" d="M221 9H376V31H221Z"/>',600,508)
  const hooks=cast.map((_,i)=>`<path stroke="#493846" stroke-width="7" fill="none" d="M${68+119*i} 34v22q-1 16 -12 14l-3 -11"/>`).join('')
  await save('rail',use('rail',21,24,0,.63,.47)+use('rail',829,24,0,.63,.47)+'<path fill="url(#cedar)" d="M0 4H850V44H0Z"/><path fill="#fffcf0" d="M0 12Q264 -4 849 5V16L612 11L195 20Z"/>'+hooks,850,215)
  await save('ripples','<path d="M3 8Q65 16 126 8L216 13L167 20L56 22L21 13Z" fill="#44ded0"/><path d="M6 9L93 16L190 8L127 20ZM117 31L204 24L156 35Z" fill="#effff7"/>',220,39)
  await save('splash',use('splash',100,96),201,140)
}
