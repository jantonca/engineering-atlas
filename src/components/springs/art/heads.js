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

function turban(q){
  const fold=23*q
  return path('url(#white-fold)',`M-56 -17Q-78 -77 -24 -88Q42 -104 61 -56Q66 -19 48 -9Q18 -61 -56 -17`,fur)+
    path('#aaa4bf',`M-55 -25Q-53 -66 14 -73L-15 -57L44 -47L27 -34Q-14 -47 -55 -25`)+
    path('url(#hotel)',`M-63 -27Q-62 -41 ${fold-20} -61Q43 -98 61 -57L53 -28Q42 -58 ${fold-3} -42Q-56 -3 -63 -27`,fur)+
    stroke('#666a97',3,`M-60 -27Q-35 -29 ${fold} -54Q43 -78 58 -52M-59 -21Q-33 -24 ${fold+2} -49`)+
    place(fold,-70,
      path('#827d9d','M-23 21Q-24 -6 15 -20L28 -14Q19 14 -23 21')+
      path('url(#milk)','M-25 17Q-27 1 -13 -6Q-4 -23 23 -25L32 -9Q19 -11 12 2Q-2 13 -25 17',fur)+
      path('#b2adc3','M-22 10Q5 -7 10 -21Q8 -5 27 -13L16 -5Q4 -1 -2 10Z')+
      stroke('#77739b',3,'M16 -22Q18 -16 26 -11M-21 6L-14 12')+
      stroke(cream,3,'M-12 -6Q-2 -23 22 -24'))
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
    case 'laugh':return place(0,-7,turban(q))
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
    case 'child':return path(ink,front?'M-9 5Q0 -6 9 5Q8 19 0 18Q-10 17 -9 5':'M-19 -1Q1 4 18 -1Q5 30 -19 -1')+
      path(front?'#f57b63':cream,front?'M-5 13Q0 7 5 13Q0 17 -5 13':'M-16 0H16Q5 9 -16 0')
    case 'laugh':return path(ink,'M-17 -1Q0 6 18 0Q5 31 -17 -1')+path(cream,'M-14 1L15 2Q1 10 -14 1')
    case 'ice':return stroke('#652239',3.1,front?'M-10 8Q2 10 13 4':'M-9 6L8 7')
    case 'peer':return stroke('#823e44',2.5,'M-9 7Q2 14 11 5')
  }
}

// Draw the silhouette, then the planes of the face, then the hair over the temples.
export function head(id,frame){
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
  const curl=roll?oval('#51233a',-32,-9,25,36)+oval('#51233a',32,-9,24,33):''
  const knot=bun?place(-43*q,-59,oval(hair,0,0,23)+stroke(id==='ice'?'#e07848':cream,5,'M-14 -14Q4 -30 19 -8')):''
  const scarf=id==='ice'?place(-41*q,-26,path('#ec5134','M0 0L-23 51L-5 40L3 19L17 45L27 49L17 -6Z')):''
  const jaw=id==='white'?25:id==='child'?15:18
  const skin=path(face,`M${c-w} -35Q${c} -84 ${c+w} -35L${c+w} -4Q${c+w-5} 21 ${c+13} ${jaw}L${c-9} ${jaw}Q${c-w-3} 21 ${c-w} -35`)+
    path(brown?'#813338':'#b6594c',`M${c-w} -33L${c-12} -36L${c-17} -6L${c-4} 18Q${c-w} 15 ${c-w} -33`)+
    path(honey,`M${c+w-8} -39L${c+w+1} -34L${c+w} 1L${c+w-10} 14L${c+w-3} -3Z`)
  const nose=place(x,-11,
    path(brown?'#964038':'#cc654b',`M-3 -6L${q*15-6} 7L${q*12+4} 8L5 -5Z`)+
    path(brown?'#e38951':'#ffbd7c',`M-3 -8L${q*15-6} 4L${q*15+4} 6L3 -11Z`)+
    stroke(honey,2,`M2 -6L${q*15+3} 4`))
  const features=(q>-.5?oval(cheek,x-22,-4,10,5):'')+(q<.5?oval(cheek,x+22,-4,10,5):'')
  const ear=side=>{
    const ex=side*(41-32*q*q)+21*q
    return place(ex,-6,oval(brown?'#bd5f45':'#e58b63',0,0,8,11)+
      stroke('#a84f4b',2,'M-4 -1Q0 -7 3 2')+
      (bun||roll?oval('#ffd674',1,11,4,5):''))
  }
  const ears=(q<.5?ear(1):'')+(q>-.5?ear(-1):'')
  const locks=q>0?path(hair,`M-45 -47L${q*33-36} -51L${q*33-33} -5L-35 -6Z`):
    path(hair,`M41 -46L${q*33+36} -49L${q*33+32} -2L39 -14Z`)
  const temple=profile?path(hair,q>0?'M-41 -38L17 -49L11 -6L1 11L-31 5Z':'M-13 -46L41 -46L34 8L-8 3Z'):''
  return knot+curl+scarf+oval(hair,0,-30,47,44)+(back?'':skin)+
    (back?'':profile?oval(cheek,x*.57,-4,9,5):features)+temple+
    (back?path(hair,'M-47 -42Q-3 -49 46 -50L37 3Q0 24 -39 6Z') :
      eye(id,-1,q,front)+eye(id,1,q,front)+nose+
      place(x*.77,2,mouth(id,front),q*5))+
    (profile?'':locks)+
    ears+crown(id,q)
}
