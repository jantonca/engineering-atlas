import { use } from './brush.js'

// Reuse the village illustrators' individual buildings, trees and ridges,
// changing the vantage, season and light on each card.
export async function stationery({save,repeat,valley,pine,village,snow}){
  const sheet=(w,h,color)=>`
    <path fill="#302443" opacity=".22" d="M8 19H${w-21}L${w} ${h-23}Q${w} ${h} ${w-23} ${h}L12 ${h-6}Z"/>
    <path fill="#b58b72" d="M4 13H${w-22}L${w-12} ${h-22}Q${w-13} ${h-9} ${w-31} ${h-11}L8 ${h-17}Z"/>
    <rect x="2" y="2" width="${w-21}" height="${h-23}" rx="13" fill="${color}"/>
    <path fill="#c79c76" opacity=".56" d="M2 29Q-3 0 28 2L10 7L5 14ZM${w-19} ${h-53}q4 39 -37 32l23 -5Z"/>`
  const scene=art=>sheet(450,306,'#fff5db')+
    '<clipPath id="frame"><rect x="17" y="16" width="398" height="246" rx="6"/></clipPath><g clip-path="url(#frame)">'+art+'</g>'
  for(let i=0;i<20;i++){
    const x=132+(i*79)%165,y=131+i%4*18
    const peak=i%3===1?'<path d="M-12 202L211 42L244 89L269 78L464 199Z" fill="#6d789d"/><path fill="#fff8f0" d="M104 119L211 42L244 89L269 78L330 119L272 97L207 67L186 110L189 77Z"/>':''
    const houses=repeat(i%5+1,j=>use(j%2?'cabin':'chalet',x-67+j*50,y+16-j%2*12,0,.79+(i*3)%7*.092))
    const spa=i%3!==0?use('water',x-151,y-23,0,.3,.32)+use('steamPlume',x,y+49,4,1.74):''
    const art='<g transform="translate('+(-i*47)+' 0)">'+valley(1350,y)+'</g>'+peak+
      '<path fill="url(#deepSnow)" d="M0 '+y+'Q224 '+(y+32)+' 450 '+(y-15)+'V280H0Z"/>'+
      houses+spa+pine(i%2?385:38,249,221-i%7*13)+pine(i%2?344:84,232,128-i%4*16)+
      '<rect width="450" height="280" opacity=".2" fill="#'+['ffd996','da97b9','5c6fca','ff996e','fbf9cc'][i%5]+'"/>'
    await save('card'+i,scene(art),450,306,.75)
  }
  const hill=snow(450,306)+valley(460,133)+village(78,142,.52)+
    use('dip',-74,0,0,.27,.36)+pine(420,204,167)+pine(395,209,117)+use('grass',49,239)
  await save('bare',scene(hill),450,306,2.4)
  const steam=use('steamPlume',242,183,0,2.18)+use('steamPlume',301,178,0,1.35)
  const blue='<linearGradient id="grey" x2="0" y2="1"><stop stop-color="#a1b2ca"/><stop offset="1" stop-color="#d2e0ea"/></linearGradient>'
  // The imagined pool has no warm-water pigment, even in the highlights.
  const imagined='<g id="dream"><ellipse cx="270" cy="197" rx="112" ry="31" fill="url(#grey)"/><path fill="#eff4ff" d="M184 197Q266 223 355 202Q301 230 184 197M285 183L357 192L270 189Z"/>'+steam+'</g>'
  await save('dream',blue+imagined,450,306,2.4)
  await save('curl',`<path fill="#3c3757" opacity=".38" d="M3 46Q244 73 396 12Q398 75 328 81L5 59Z"/>
    <path fill="#fffbea" stroke="#c9b897" stroke-width="2" d="M1 40Q218 62 396 2Q392 54 329 62L1 49Z"/>
    <path fill="#dfcfb4" d="M16 45Q262 62 378 18Q342 57 272 54Z"/>
    <path fill="#fffdf7" d="M252 50L396 2Q360 37 351 43L305 57Z"/>`,400,85,2)
  const pattern=scene(valley(450,165)+'<path d="M18 184L163 42L197 82L219 68L419 179Z" fill="#7d89b2"/><path fill="#fff9f0" d="M71 130L163 42L197 82L219 68L309 119L223 84L189 106L162 68L129 112L128 94Z"/>'+pine(37,227,196)+pine(87,207,146)+blue+imagined)
  await save('pattern',pattern,450,306,2.35)
  await save('blur','<filter id="blur"><feGaussianBlur stdDeviation="6"/></filter><g filter="url(#blur)">'+pattern+'</g>',450,306)
  await save('clip',`<path fill="none" stroke="#453749" stroke-width="8" d="M36 43L33 16Q35 3 19 7Q12 8 13 21L17 84Q19 101 34 98Q49 98 45 76L39 37Q37 24 27 32L29 78"/>
    <path fill="none" stroke="#f4daaa" stroke-width="3" d="M34 31L31 14Q15 0 11 21L15 81Q16 98 30 95M43 76L37 37Q32 24 25 32L27 72"/>`,60,108)
  await save('wire','<path d="M0 9Q750 17 1500 9" stroke="#493846" stroke-width="6" fill="none"/><path d="M0 7Q750 15 1500 7" stroke="#ffc899" stroke-width="2" fill="none"/>',1500,20)
  await save('exam',sheet(368,460,'#fff7de')+repeat(12,i=>'<path stroke="#c4c1c0" stroke-width="1.8" d="M17 '+(51+i*31)+'h313"/>')+
    '<path stroke="#ce946a" stroke-width="2" d="M54 17V431"/>',368,460,1.5)
  await save('plain',sheet(460,260,'#fff8e5'),460,260,1.5)
  const pin='<circle cx="214" cy="38" r="17" fill="#60424d" opacity=".42"/><circle cx="221" cy="29" r="15" fill="#353650"/><circle cx="224" cy="25" r="8" fill="#a1b3da"/>'
  for(const [key,color] of Object.entries({paper:'#fff8e5',old:'#f7dcaf',sky:'#deebfc',butter:'#ffdf89'})){
    await save(key,sheet(460,398,color)+
      '<path d="M317 375Q399 369 441 309L441 358L413 377Z" fill="#ba9274"/><path d="M331 375Q411 359 441 303L441 337Q419 378 331 375Z" fill="#fffcec"/>'+pin,460,398,1.5)
  }
  const plank=repeat(9,i=>`<g transform="translate(${75+119*i} 74)">
    <rect width="116" height="667" fill="url(#cedar)"/>
    <path d="M7 4L4 641M35 50Q49 329 33 543T59 639M106 147Q79 360 102 651" stroke="#ffe59c" opacity=".28" fill="none" stroke-width="3"/>
    <path d="M78 72Q49 177 78 389Q68 160 92 73M14 272L19 617L24 586Z" fill="#734337" opacity=".47"/>
    <ellipse cx="${26+i%3*26}" cy="${132+i*147%544}" rx="9" ry="28" fill="#563040" opacity=".59"/>
    <circle cx="56" cy="646" r="7" fill="#47323e"/></g>`)
  await save('board',use('rail',123,166,0,2,2.3)+use('rail',1061,166,0,2,2.3)+
    '<path d="M51 77H1150V765H51Z" fill="#4b3240"/>'+plank+
    '<path d="M29 66L1188 42V121L61 179Z" fill="#37273d" opacity=".5"/><path d="M8 76L69 33L1124 13L1196 54L1188 97L21 120Z" fill="url(#cedar)" stroke="#663b3e" stroke-width="8"/>'+
    '<path fill="url(#deepSnow)" d="M7 84Q-2 22 125 30Q369 16 424 27Q573 8 753 18Q1042 -7 1151 21Q1205 32 1196 64L1133 64L1122 124L1111 60L1093 78L1082 58Q435 101 182 79L164 136L151 81Z"/>',1200,960,1.25)
  // One continuous board with two posts. Split at the grain so the
  // halves meet exactly before the reader pulls the word apart.
  const sign=use('rail',206,76,0,1.13,.65)+use('rail',619,76,0,1.13,.65)+
    '<path fill="#573a3a" d="M12 45L817 24V188L18 201Z"/><path fill="#eeb57a" d="M4 28L817 12L803 172L9 188Z"/>'+
    '<path fill="#a37555" d="M23 166L772 149L62 159ZM31 55L758 31L256 49Z"/>'+
    '<path fill="#fffdfa" d="M1 39Q-5 11 58 16Q237 -2 443 14Q588 9 799 6L824 25L605 28L592 48L584 29L59 31L47 59L31 36Z"/>'
  for(let i=0;i<2;i++)await save('board-'+i,'<g transform="translate('+(-413*i)+' 0)">'+sign+'</g>',413,330,1.5)
}
