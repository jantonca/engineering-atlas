import {road} from '../road.ts'
import {input,output} from '../budget.ts'
import {use} from './brush.js'

// Three-quarter overhead view. The blade and two tracks are separate
// from the spray so that a cache hit can drive through without a plume.
export const truck=`
  <ellipse cx="145" cy="127" rx="138" ry="59" fill="#8795bc" opacity=".45"/>
  <rect x="33" y="30" width="168" height="67" rx="25" fill="#242840"/>
  <rect x="23" y="111" width="185" height="58" rx="25" fill="#242840"/>
  <path fill="#536384" d="M44 119H190Q212 125 193 155H48Q21 147 44 119"/>
  ${[56,91,126,161,188].map(x=>`<circle cx="${x}" cy="138" r="14" fill="#23273e"/><circle cx="${x}" cy="138" r="8" fill="url(#brass)"/>`).join('')}
  <path fill="#b56632" d="M54 32L183 29L220 52L207 125L53 119Z"/>
  <path fill="url(#letter)" d="M32 74L53 18L161 19L158 79L222 84L206 112L41 104Z"/>
  <path fill="#4d516d" d="M40 69L59 28L144 27L181 56L159 98L48 92Z"/>
  <path fill="#7f9bbd" d="M50 70L71 37L130 41L111 86L57 85Z"/>
  <path fill="#30334e" d="M118 87L139 39L172 59L151 91Z"/>
  <path fill="url(#skin)" d="M82 63Q96 40 113 58L119 68L113 70L109 78H89Z"/>
  <path fill="url(#book)" d="M74 68Q73 36 103 42L113 57L87 61L86 74Z"/>
  <path fill="#29283e" d="M104 62h5v6h-5Z"/>
  <path fill="#fff1bf" d="M88 78L114 74L120 81L109 87L88 85Z"/>
  <path fill="#ffb344" d="M32 51L55 8H142L130 52Z"/>
  <path fill="#fffaf1" d="M32 44L48 10Q93 -1 147 9L139 33L115 44L79 38L60 48Z"/>
  <path fill="url(#letter)" d="M162 87L178 54L225 66L213 109L161 103Z"/>
  <path fill="#34324b" d="M179 95L209 96L205 120L169 117Z"/>
  <path d="M184 99L180 116M194 99L190 116M201 99L197 116" stroke="#8285a5" stroke-width="3"/>
  <circle cx="170" cy="104" r="6" fill="#fffeab"/><circle cx="212" cy="106" r="6" fill="#fffeab"/>
  <path fill="#49395a" d="M201 126L265 73L268 128L217 141Z"/>
  <path fill="#b45027" d="M222 152L255 16L293 3L277 145L231 173Z"/>
  <path fill="#faa234" d="M227 147L259 20L287 9L263 133Z"/>
  <path fill="#fff5de" d="M222 152L257 17L269 14L233 150Z"/>
  ${[0,1,2,3,4].map(i=>`<path fill="#42324b" d="M${246+i*6} ${129-i*23}l20 -15 -2 10 -20 15Z"/>`).join('')}`
// Looking down on the cab as the blade rounds each hairpin.
const turn=`
  <ellipse cx="118" cy="145" rx="95" ry="128" fill="#52628a" opacity=".35"/>
  ${[28,147].map(x=>`<rect fill="#24283e" x="${x}" y="17" width="43" height="165" rx="18"/>
    ${Array.from({length:10},(_,i)=>`<rect x="${x+2}" y="${i*15+27}" rx="3" width="39" height="7" fill="#485270"/>`).join('')}`).join('')}
  <path fill="#623b49" d="M45 26H171V168L149 205H74L45 171Z"/>
  <path fill="url(#letter)" d="M45 19H171V142L151 181H64L45 146Z"/>
  <path fill="#3a3e5d" d="M48 34H166V125L154 151H62L48 119Z"/>
  <path fill="#7895bc" d="M61 73H155L148 132H67Z"/>
  <path fill="#343555" d="M84 120V98Q101 75 124 96L132 121Z"/>
  <path fill="url(#skin)" d="M96 103H122L119 115L107 120L96 113Z"/>
  <path fill="#35364e" d="M102 109h4v4h-4ZM114 109h4v4h-4Z"/>
  <path fill="url(#book)" d="M91 106Q94 74 122 90L128 103Z"/>
  <path fill="#ffb43f" d="M43 13H173V82L163 99H55L43 82Z"/>
  <path fill="#fff9df" d="M42 11L123 9L178 16L167 76L106 66L85 81L48 72Z"/>
  <path fill="#ffc84b" d="M53 138H161L151 173H65Z"/>
  <path fill="#392d47" d="M84 153H133V168H84ZM74 184H91V219H74ZM124 185H143V214H124Z"/>
  <path fill="#fff" d="M63 145H82V157H63ZM134 145H154V157H134Z"/>
  <path fill="#af5135" d="M9 176Q106 228 210 176L205 224Q107 269 11 226Z"/>
  <path fill="#ffb53f" d="M8 175Q108 205 211 175L206 213Q110 245 12 213Z"/>
  <path fill="#fff8d9" d="M10 207Q104 239 207 205L205 218Q109 251 12 218Z"/>
  ${[0,1,2,3,4,5,6].map(i=>`<path fill="#47354b" d="M${21+i*26} ${192+19*Math.sin(i*.52)}l14 -6l2 9l-14 6Z"/>`).join('')}`
export const worker=`
  <path fill="#798ab3" opacity=".6" d="M1 111L64 89L92 117L50 131Z"/>
  <path fill="url(#leather)" d="M37 71H76L80 103L97 110L95 120H68L56 94L46 119H21L29 107Z"/>
  <path fill="url(#book)" d="M16 84Q24 22 62 30L81 60L66 96L28 91Z"/>
  <path fill="#ffa242" d="M23 52L78 70L72 80L18 62Z"/>
  <path fill="url(#skin)" d="M43 28L79 16L82 38L87 42L81 49L69 55L44 48Z"/>
  <path fill="#393045" d="M30 34Q41 9 71 15L82 30L59 40L59 51L39 48Z"/>
  <path fill="url(#letter)" d="M24 37Q19 5 54 3Q78 4 82 26L94 29L91 34L60 30L27 43Z"/>
  <path fill="#312d44" d="M74 36h4v5h-4Z"/>
`
export const shovel='<path d="M3 14H103" stroke="#71443f" stroke-width="7"/><path fill="#4c5070" d="M81 6L120 4V30L81 24Z"/><path fill="url(#deepSnow)" d="M85 2L120 0L116 14L86 19Z"/><ellipse cx="38" cy="14" rx="11" ry="10" fill="#322944"/>'
export async function works({save,repeat,pine,snow,valley,town}){
  await save('truck',truck,300,192,1.6)
  await save('west','<g transform="translate(300 0) scale(-1 1)">'+truck+'</g>',300,192,1.6)
  await save('turn',turn,220,262,1.45)
  await save('worker',worker,100,134,2)
  await save('lantern','<path fill="#372943" d="M5 29H45V39H5Z"/><path fill="#ff7c21" d="M9 29V13Q10 3 26 3T41 13V29Z"/><path fill="#ffe28c" d="M15 28L16 11L30 9L27 28Z"/>',50,40,2)
  await save('spray',`<path fill="#d9dff2" d="M15 183Q45 12 125 55Q49 50 46 207Z"/>
    <path fill="#fffef7" d="M12 189Q33 7 154 43Q114 47 107 61Q43 63 53 205L35 177L25 215Z"/>
    ${repeat(100,i=>`<circle fill="${i%3?'#fffef9':'#dbe2ff'}" cx="${22+(i*43%164)}" cy="${(i*47%88)+14+Math.pow((i*43%164-90)/9,2)}" r="${i%7+1}"/>`)}`,205,221,1.5)
  await save('west-spray','<g transform="translate(205 0) scale(-1 1)"><path fill="#fffef7" d="M12 189Q33 7 154 43Q114 47 107 61Q43 63 53 205L35 177L25 215Z"/>'+repeat(97,i=>`<circle fill="#fff" cx="${22+(i*43%164)}" cy="${(i*47%88)+14+Math.pow((i*43%164-90)/9,2)}" r="${i%7+1}"/>`)+'</g>',205,221,1.4)
  await save('shovel',shovel,124,31,1.5)
  await save('worker-left','<g transform="translate(100 0) scale(-1 1)">'+worker+'</g>',100,134,2)
  await save('shovel-left','<g transform="translate(124 0) scale(-1 1)">'+shovel+'</g>',124,31,1.5)
  await save('receipt',`<path fill="#53547b" opacity=".35" d="M0 311L125 263H390L254 321Z"/>
    <path fill="url(#cedar)" d="M78 249H101V309H78ZM318 251H341V309H318Z"/>
    <path fill="url(#cedar)" d="M9 16L412 13V279L9 285Z"/>
    <path fill="#5a3747" d="M9 276L412 272V285L9 291Z"/>
    <path fill="url(#paper)" d="M23 23L399 19L397 269L374 264L361 268L344 263L23 268Z"/>
    <path fill="#fffef3" d="M6 29Q5 5 118 9Q286 -4 407 9L418 24L284 21L230 33L140 24Z"/>
    <circle cx="41" cy="41" r="6" fill="#66516b"/><circle cx="382" cy="41" r="6" fill="#66516b"/>
    <path d="M48 207H369" stroke="#ba845a" stroke-width="2"/>`,420,325,1.6)
  await save('fare',`<path fill="url(#brass)" stroke="#9f571d" d="M3 10H69V18Q38 35 3 18Z"/>
    <ellipse cx="36" cy="10" rx="33" ry="9" fill="#ffdc70" stroke="#a05a19" stroke-width="2"/>
    <ellipse cx="36" cy="10" rx="24" ry="6" fill="#ec9e31" stroke="#fff9bb" stroke-width="2"/>
    <path fill="#ffeda1" d="M35 4L43 10L36 15L26 10Z"/>`,73,29,2.4)
  await save('mile',`<path fill="#7d809f" opacity=".48" d="M66 96L128 79H151L102 96Z"/>
    <path fill="url(#cedar)" d="M118 47H134V93H118Z"/>
    <path fill="#603748" d="M2 14H253L247 74H3Z"/>
    <path fill="url(#cedar)" d="M2 7H251V66H2Z"/>
    <path d="M19 54L73 52M149 16L208 19M12 26L39 25" stroke="#a87348" stroke-width="3"/>
    <path fill="#fffef3" d="M0 14Q2 -1 123 5Q245 -2 255 9L221 16L123 11L72 18Z"/>`,256,96,1.7)
  for(const s of [false,true]){
    const w=s?780:1500,h=s?1040:640;
    const {line,point}=road(s);
    const d=line(0,input+output)
    const tree=(x,y,z)=>`<path fill="#485587" opacity=".38" d="M${x} ${y}l${-z*1.18} ${z*.35}l${z*.39} ${-z*.21}l${-z*.14} 1l${z*.88} ${-z*.24}Z"/>`+pine(x,y,z)
    const grove=(x,y,z,count)=>repeat(count,i=>tree(x+(i*83%count-count/2)*z*.365+z*.073*Math.sin(5*i+y),
      y+Math.sin(x+i*71)*z*.19,z*(.54+.58*Math.sin(i*71+x+y)**2)))
    const hill=snow(w,h)+valley(w,s?166:119)+
      `<path fill="url(#deepSnow)" d="M0 140Q300 60 ${w} 95V${h}H0Z"/>
      <path fill="url(#day-slope)" d="M0 198Q420 2 ${w} 252V${h}H0Z"/>
      <path fill="url(#bank)" d="M0 ${h*.7}Q${w*.52} ${h*.31} ${w} ${h*.65}V${h}H0Z"/>
      <path fill="#fffdf5" opacity=".84" d="M0 ${h*.71}Q${w*.64} ${h*.94} ${w} ${h*.51}V${h}H0Z"/>`+
      repeat(8,i=>`<path fill="#889ac3" opacity=".13" d="M0 ${i*h/7}q${w*.22} -83 ${w*.39} -31t${w*.61} -37q${-w*.25} 113 ${-w*.63} 49T0 ${i*h/7}"/>`)+
      town(s?190:1195,s?131:90,s?.94:1.13)+
      repeat(45,i=>use('stone',i*173%w,142+(i*i*67)%(h-155),-8+i%17,.21+i%6*.09))+
      repeat(65,i=>use('tuft',i*149%w,i*111%h,0,.24))+
      (s?grove(32,95,103,4)+grove(534,211,115,9)+grove(565,423,79,5)+grove(23,434,156,4)+grove(762,560,190,6)+grove(371,595,128,6)+grove(60,813,186,6)+grove(504,786,78,4)+grove(747,987,208,5)+grove(279,1071,135,6)+use('chalet',129,433,0,1.42)+use('cabin',490,571,0,1.8):
        grove(578,116,121,8)+grove(1431,258,186,6)+grove(793,262,122,7)+grove(433,406,99,6)+grove(261,403,200,7)+grove(963,454,110,5)+grove(1413,617,170,6)+grove(22,566,222,5)+grove(194,627,111,7)+grove(522,650,116,5)+grove(940,660,151,5)+use('chalet',1240,616,0,2.3)+tree(1040,278,130)+tree(1131,326,126)+use('chalet',1238,274,0,1.85)+use('cabin',646,438,0,2.12))
    const station=use('station',s?95:102,s?211:427,0,.73)+
      `<path fill="none" stroke="#3d3951" stroke-width="5" d="M0 ${s?110:307}l116 91M0 ${s?127:324}l106 83"/>`
    const poles=repeat(s?26:37,i=>{
      const [x,y]=point(100+i*(s?286:197),i%2?33:-33)
      return `<g transform="translate(${x} ${y})"><path fill="#7a84a5" d="M-36 8L2 -2V2Z"/><path stroke="#664459" stroke-width="5" d="M0 1V-35"/><path stroke="#ffc345" stroke-width="6" d="M0 -36V-23"/><path stroke="white" stroke-width="5" d="M0 -23V-13"/></g>`
    })
    const split=s?
      '<path fill="url(#rock)" d="M0 408L84 440L191 399L327 472L528 408L780 471V560L0 488Z"/><path fill="url(#snowcap)" d="M0 398L96 442L194 392L321 461L514 390L783 443L783 540L525 435L322 493L172 447L0 465Z"/>'+grove(678,514,215,6)+grove(153,476,124,7)+town(170,706,.92)+grove(763,982,204,6):
      '<path fill="url(#rock)" d="M471 640L633 372L678 332L728 152L852 0L892 43L811 160L820 288L711 483L654 640Z"/><path fill="url(#snowcap)" d="M392 640L636 384L672 331L720 143L823 0L866 0L744 211L765 349L642 449L613 640Z"/>'+grove(685,330,164,6)+grove(613,480,244,4)+grove(469,633,182,6)+town(270,244,1.2)+grove(58,500,209,4)
    await save((s?'m-':'')+'valleys',hill+split,w,h,1.15)
    const buried=`<g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="${d}" stroke="#abb2cc" stroke-width="85" transform="translate(0 5)"/>
      <path d="${d}" stroke="#fffef5" stroke-width="88"/>
      <path d="${d}" stroke="#e6e9f2" stroke-width="67"/>
      <path d="${d}" stroke="#faf9f1" stroke-width="62" transform="translate(0 -3)"/>
      <path d="${d}" stroke="#c5d0eb" stroke-width="52" stroke-dasharray="3 38 2 18" opacity=".3"/>
      <path d="${d}" stroke="#fffcf0" stroke-width="52" stroke-dasharray="13 25 7 42" transform="translate(-4 -4)"/></g>`
    await save((s?'m-':'')+'aerial',hill+`<rect width="${w}" height="${h}" fill="#f4f7ff" opacity=".28"/>`+buried+poles+station,w,h,1.25)
  }
}
