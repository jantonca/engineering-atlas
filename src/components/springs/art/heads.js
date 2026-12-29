// The bridge of the nose, visible cheek, ears, parting and accessories
// move by different amounts. Keep the rim light on the sunward side.
import { use } from './brush.js'
const ink='#392338', honey='#ffcd80', cream='#fff1c7'
const path=(fill,d,extra='')=>`<path fill="${fill}" d="${d}" ${extra}/>`
const stroke=(c,w,d)=>path('none',d,`stroke="${c}" stroke-width="${w}" stroke-linecap="round"`)
const oval=(c,x,y,w,h=w)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`
const place=(x,y,art,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle})">${art}</g>`
const fur='data-pile="fff5dd a6a0c0" data-nap="true"'
const dark='url(#hair)', light='url(#ivory)'

// The loose end falls behind the ear and down the nape, even in profile.
const stripe='#849ac0'
function towelEnd(q){
  const x=-52*Math.max(-1,Math.min(1,.8+1.7*q))
  return place(x,0,
    path('url(#hotel)','M-14 -66Q-28 -47 -19 -11C-14 11 -33 36 -22 58L-5 55L11 64Q20 58 24 61C14 31 31 21 22 -13L19 -63Z',fur)+
    path(stripe,'M-19 -13Q2 -23 22 -8L24 7Q4 -5 -18 3ZM-23 23Q-15 18 1 27Q16 35 23 29L20 45Q12 49 -4 40Q-13 34 -25 40Z')+
    path('#51487950','M-10 -60Q12 -41 -4 8Q-10 25 -4 55L-15 56Q-24 44 -10 12Q-5 -14 -10 -60M11 60Q6 43 13 13L15 57Z')+
    stroke('#fff9ed',3,'M-21 52Q-11 47 -4 51L10 58L21 55')+
    stroke('#9996b0',1.4,'M-22 48Q-12 43 -3 47L11 54L20 51'),x>0?-7:6)
}

function bathTowel(q){
  const front=36*q, bend=12*q, tuck=-62+34*q*q
  const wet=place(26*q,-49,
    path(dark,'M-22 -16Q-16 -2 -13 5Q-11 9 -15 14Q-5 11 -7 1Q-2 13 9 11Q1 4 6 -10Z')+
    stroke('#a96044',1.7,'M-15 -5Q-9 6 -12 11M-6 -7Q-5 4 2 8'))
  return wet+
    path('url(#milk)',`M-54 -13C-70 -22 -70 -62 -46 -75Q-39 -95 ${bend} -83C31 -90 71 -73 58 -46Q68 -29 49 -16Q45 -40 ${front*.76} -48C-23 -40 -26 -53 -42 -35Z`,fur)+
    path(stripe,'M-59 -61Q-50 -80 -33 -81Q-48 -66 -39 -39L-50 -21Q-61 -33 -59 -61M12 -83Q31 -86 40 -80Q25 -63 30 -43L13 -47Q6 -67 12 -83')+
    path('#706f9750','M-61 -57Q-63 -37 -45 -46Q-45 -23 -54 -14Q-67 -26 -61 -57M8 -56Q29 -40 58 -51Q58 -28 49 -17Q49 -38 8 -45Z')+
    (q===0?'':path('url(#white-fold)',`M${front+1} -68Q${-55*q} -59 ${-62*q} ${tuck}Q${-69*q} -94 ${-17*q} -91Z`,fur))+
    // A handful twisted up at the forehead, then tossed over the crown.
    place(front,-70,
      path('url(#white-fold)','M-27 -8Q-38 13 -9 16Q-3 26 10 21Q32 20 26 -3L16 -21Z',fur)+
      path(stripe,'M-28 0Q-29 8 -19 13Q4 10 20 -10L7 -17Q-3 -3 -28 0')+
      path('#73739480','M-10 14Q7 3 20 -7Q20 6 5 15L-1 19Z')+
      stroke(cream,3,'M19 17Q27 12 24 1'),q*27)+
    path('url(#milk)',`M${front-16} -60C${front-12} -72 ${bend-43} -64 ${bend-33} -89Q${bend-21} -109 ${bend+8} -103C${bend+42} -101 ${front+37} -77 ${front+15} -64Q${front+1} -55 ${front-16} -60`,fur)+
    path(stripe,`M${bend-20} -98Q${bend-12} -103 ${bend+2} -102Q${bend-3} -85 ${front+13} -64Q${front+7} -60 ${front-3} -60Q${bend-25} -78 ${bend-20} -98`)+
    stroke('#fff9df',3,`M${bend+11} -101Q${bend+35} -98 ${front+24} -79`)
}

function crown(id,q){
  const x=28*q
  switch(id){
    case 'white':
      return path(dark,`M-48 -4Q-67 -26 -51 -48Q-51 -67 -28 -68Q-11 -88 8 -76Q31 -83 44 -60Q54 -48 60 -58Q58 -38 39 -41L41 ${-32-q*17}Q18 -49 ${x} -45L${x-12} -40L${x-10} -48Q-40 -48 -48 -4`)+
        path('#975448','M-42 -58Q-16 -87 8 -74C37 -86 41 -44 59 -57Q53 -45 40 -52Q20 -69 6 -64L18 -56Q-12 -71 -19 -58Z')+
        stroke('#ffb85d',3,'M-11 -75Q-2 -80 9 -75Q29 -83 43 -60Q53 -50 59 -57')+
        stroke('#e79351',1.5,'M9 -72Q22 -75 34 -64M15 -69L22 -66')
    case 'ring':
      return path('url(#marigold)',`M-54 -14Q-73 -76 -6 -82Q60 -83 57 -15Q39 4 ${x+27} -35Q${x} -43 ${x-27} -33Q-43 5 -54 -14`)+
        path('#ffdb75','M-42 -62Q-12 -98 35 -72L49 -53Q20 -80 -24 -68L-10 -76Z')+
        [[-40,-43],[-19,-60],[1,-71],[32,-58],[46,-38],[-4,-48]].map(([a,b])=>use('petal',a+4*q,b,a,.73)).join('')+
        stroke('#4f2b44',8,`M-55 ${-46+12*q}Q${x} -54 56 ${-46-12*q}`)+
        stroke('#ef7142',2,`M-55 ${-46+12*q}Q${x} -54 56 ${-46-12*q}`)+
        [-1,1].map(side=>place(x+side*16,-54-5*side*q,
          path('#33223d','M-15 -2Q-15 -11 6 -11Q20 -10 13 5Q8 13 -9 8Q-16 7 -15 -2')+
          path('#897f99','M-10 -5L8 -7L9 2L-6 5Z')+path(cream,'M-10 1L2 -6L8 -6L-5 3Z'),-17*q)).join('')
    case 'laugh':return bathTowel(q)
    case 'search':
      return path('url(#goldSleeve)','M-54 -25Q-65 -76 -5 -83Q58 -87 55 -25Z')+
        path('#ffdf90','M-24 -79Q41 -98 54 -44Q43 -78 -24 -79')+
        place(0,-43,path('#e38a24','M-60 -9Q0 -24 60 -10L58 16Q0 6 -58 16Z')+
          stroke('#ffcf6e',4,'M-57 -8Q4 -22 59 -9')+
          Array.from({length:18},(_,i)=>`M${-54+i*6.25} ${-10+(i-9)**2*.066}l-1 18`).map(d=>stroke('#b9582a',2,d)).join(''),-10*q)
    case 'child':
      return place(-4,-46,path('url(#brick)','M-48 19Q-76 -42 -12 -48Q31 -55 47 -8L49 14Z')+
        path('#f78f40','M-35 -37Q24 -74 47 -13Q16 -42 -26 -28L-2 -41Z')+
        path('#ed5435','M-55 0Q-2 -18 55 -5L55 13Q4 3 -53 23Z')+
        stroke('#ffab55',5,'M-48 0Q9 -17 52 -5')+oval('#be413d',-35,-46,17)+oval('#ff7d4a',-38,-50,11,9),-12*q)
    case 'peer':
      return path(light,`M-46 -9Q-64 -58 -19 -71Q31 -88 48 -43L44 ${-21-q*16}Q${x+18} -39 ${x} -57Q${x-17} -32 -46 -9`)+
        stroke(cream,5,'M-25 -67Q21 -86 44 -45')+
        stroke('#9c8d9b',2,`M${x} -62Q-18 -38 -44 -31M${x-3} -60Q-23 -52 -39 -52`)
    case 'ice':
      return path(dark,`M-46 -17Q-62 -58 -20 -69Q34 -83 48 -38L48 -20Q37 -42 ${x} -48L${x+5} -33L${x-15} -43L${x-20} -32Q-37 -35 -46 -17`)+
        path('#844036','M-39 -47Q-21 -82 17 -62L-11 -57L2 -48L-24 -56Z')+
        stroke('#ffab5b',3,'M-10 -71Q32 -77 47 -44')+
        stroke('#eb5035',9,Math.abs(q)<.5?'M-42 -48Q0 -81 43 -47':`M${-45*q} -15Q${-60*q} -68 2 -71`)+
        stroke('#ff9858',3,Math.abs(q)<.5?'M-28 -61Q0 -75 29 -59':`M${-53*q} -46Q${-38*q} -74 1 -74`)
  }
}

function eye(id,side,q,front){
  const near=side*q<0
  const w=near?11:10-6*Math.abs(q)
  if(!near&&Math.abs(q)>.8)return ''
  const x=side*17*(1-.35*q*q)+q*34
  const y=-16
  const brow={white:side*15+7,ring:side*15,laugh:side*7,ice:side*-17,peer:side*12,search:0,child:-6}[id]
  const pupil=q===0?-side*1.7:Math.sign(q)*w*.46
  const laughing=front&&id==='laugh'
  const glasses=['white','search','peer'].includes(id)
  const lid=front&&id==='ring'?1:id==='white'?6:4
  return place(x,y,
    place(0,-(id==='child'?15:id==='white'?14:11),path(ink,`M-12 2Q-9 -7 9 -3L12 2Q-1 -2 -12 2`),brow)+
    (laughing?stroke(ink,3,'M-9 2Q0 -8 10 2'):
      path('#fff3dd',`M${-w} 0Q0 ${-lid*2} ${w} -1Q0 10 ${-w} 0`)+
      oval('#2c2034',pupil,.3,Math.min(w*.6,4.3),id==='child'?6:4.4)+
      stroke(ink,2.8,`M${-w} 0Q0 ${-lid*2} ${w} -1`)+oval('#fff8ed',pupil+1,-1,1.1))+
    (glasses?place(0,id==='peer'?8:4,
      stroke('#443043',2.5,`M${-w-4} -5H${w+4}Q${w+5} 10 0 10Q${-w-5} 10 ${-w-4} -5L${near?side*28:0} -6`)+
      stroke(cream,2,'M5 5L9 1')):''))
}

function mouth(id,front){
  switch(id){
    case 'white':return path('#4b2833','M-31 -5Q-22 3 -11 -3Q-1 -9 3 -3Q12 -9 20 -2L31 -5Q21 9 3 3Q-22 10 -31 -5')+
      stroke('#793442',2.8,front?'M-10 10Q-3 10 10 8':'M-9 9Q1 17 12 7')
    case 'search':return path(ink,'M-33 -16Q-26 4 -8 -6L0 -4Q17 -1 29 -13Q33 12 20 26L2 32L-18 25Q-28 20 -33 -16')+
      path('#774047','M-18 11Q-5 15 20 7L14 20L5 15L-2 25Z')+stroke('#ffb175',2,'M-6 4L9 4')
    case 'ring':return stroke(ink,3,'M-11 8Q2 4 11 8')
    case 'child':return front?
      path('#934042','M-7 4Q0 -3 7 4Q8 12 0 12Q-8 11 -7 4')+path('#fa896e','M-5 9Q0 4 5 9Q0 13 -5 9'):
      path('#ab4744','M-8 4Q-2 8 7 5Q3 15 -4 10Q-7 8 -8 4')+stroke('#ffdcac',1.5,'M-3 6Q1 8 5 6')
    case 'laugh':return front?
      path('#753345','M-16 0Q0 6 16 0Q4 24 -16 0')+path(cream,'M-13 2L13 2Q1 10 -13 2'):
      path('#914044','M-11 2Q-2 5 10 1Q3 19 -11 2')+path(cream,'M-9 3L9 2Q2 9 -9 3')
    case 'ice':return front?stroke('#652239',3.1,'M-10 8Q2 10 13 4'):
      path('#963d39','M-7 6Q-4 5 2 7L8 5Q3 11 -7 6')+stroke('#f19066',1.5,'M-2 9L3 9')
    case 'peer':return stroke('#823e44',2.5,'M-9 7Q2 14 11 5')
  }
}

// Draw the silhouette, then the planes of the face, then the hair over the temples.
export function head(id,frame,joy=false){
  const q=[1,.72,.41,0,-.4,-.7,-1,-1.05][frame]
  const brown=id==='search'||id==='ice'
  const face=brown?'url(#umber)':'url(#skin)'
  const hair=id==='peer'?light:dark
  const cheek=brown?'#a64c40':'#e67b58'
  const x=q*35, w=41-10*q*q, c=q*13
  const bun=['ice','peer'].includes(id)
  const front=frame>1&&frame<5
  const back=frame===7
  const profile=Math.abs(q)>=1
  const roll=id==='laugh'
  const softJaw=roll||id==='child'||id==='ice'
  const knot=bun?place(-43*q,-59,oval(hair,0,0,23)+stroke(id==='ice'?'#e07848':cream,5,'M-14 -14Q4 -30 19 -8')):''
  const scarf=id==='ice'?place(-41*q,-26,path('#ec5134','M0 0L-23 51L-5 40L3 19L17 45L27 49L17 -6Z')):''
  const jaw=id==='white'?25:18
  const outline=profile&&softJaw?(q>0?
    'M-22 -40Q9 -68 44 -35L44 -3Q43 17 31 19Q-4 25 -22 -10Z':
    'M-44 -35Q-18 -65 23 -36L17 -5Q3 22 -31 20Q-43 19 -44 -2Z'):
    `M${c-w} -35Q${c} -84 ${c+w} -35L${c+w} -4Q${c+w-5} 21 ${c+13} ${jaw}L${c-9} ${jaw}Q${c-w-3} 21 ${c-w} -35`
  const skin=path(face,outline)+
    path(brown?'#813338':'#b6594c',`M${c-w} -33L${c-12} -36L${c-17} -6L${c-4} 18Q${c-w} 15 ${c-w} -33`)+
    (profile&&softJaw&&q<0?'':path(honey,`M${c+w-8} -39L${c+w+1} -34L${c+w} 1L${c+w-10} 14L${c+w-3} -3Z`))
  const nose=place(x,-11,
    path(brown?'#964038':'#cc654b',`M-3 -6L${q*15-6} 7L${q*12+4} 8L5 -5Z`)+
    path(brown?'#e38951':'#ffbd7c',`M-3 -8L${q*15-6} 4L${q*15+4} 6L3 -11Z`)+
    stroke(honey,2,`M2 -6L${q*15+3} 4`))
  const features=(q>-.5?oval(cheek,x-22,-4,10,5):'')+(q<.5?oval(cheek,x+22,-4,10,5):'')
  const ear=side=>{
    const ex=softJaw&&profile?-2*q:side*(41-32*q*q)+21*q
    return place(ex,-6,oval(brown?'#bd5f45':'#e58b63',0,0,8,11)+
      stroke('#a84f4b',2,'M-4 -1Q0 -7 3 2')+
      (bun||roll?oval('#ffd674',1,11,4,5):''))
  }
  const ears=(q<.5?ear(1):'')+(q>-.5?ear(-1):'')
  const locks=q>0?path(hair,`M-45 -47L${q*33-36} -51L${q*33-33} -5L-35 -6Z`):
    path(hair,`M41 -46L${q*33+36} -49L${q*33+32} -2L39 -14Z`)
  const temple=profile&&softJaw?path(hair,q>0?
    'M-41 -38L7 -49L0 -11L-16 3L-34 -1Z':'M-8 -47L41 -46L35 2L13 1L3 -10Z'):
    profile?path(hair,q>0?'M-41 -38L17 -49L11 -6L1 11L-31 5Z':'M-13 -46L41 -46L34 8L-8 3Z'):''
  const roots=roll?towelEnd(q)+oval(hair,0,-40,46,35):oval(hair,0,-30,47,44)
  return knot+scarf+roots+(back?'':skin)+
    (back?'':profile?oval(cheek,x*.57,-4,9,5):features)+temple+
    (back?path(hair,'M-47 -42Q-3 -49 46 -50L37 3Q0 24 -39 6Z') :
      (joy?place(x,-15,stroke(ink,3,'M-24 2Q-16 -10 -8 1M7 1Q15 -10 22 1')):eye(id,-1,q,front)+eye(id,1,q,front))+nose+
      place(x*.77,2,joy?path('#823846','M-16 -1Q0 5 16 -2Q1 27 -16 -1')+path(cream,'M-13 0Q0 4 13 0Q2 10 -13 0'):mouth(id,front),q*5))+
    (profile?'':locks)+
    ears+crown(id,q)
}
