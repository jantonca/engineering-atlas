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
  <path fill="url(#skin)" d="M82 63Q96 40 113 58L115 71L109 78H89Z"/>
  <path fill="url(#book)" d="M74 68Q73 36 103 42L113 57L87 61L86 74Z"/>
  <path fill="#29283e" d="M105 62h4v5h-4Z"/>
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
export const worker=`
  <path fill="#798ab3" opacity=".6" d="M1 111L64 89L92 117L50 131Z"/>
  <path fill="url(#leather)" d="M37 71H76L80 103L97 110L95 120H68L56 94L46 119H21L29 107Z"/>
  <path fill="url(#book)" d="M16 84Q24 22 62 30L81 60L66 96L28 91Z"/>
  <path fill="#ffa242" d="M23 52L78 70L72 80L18 62Z"/>
  <path fill="url(#skin)" d="M43 28L79 16L82 38L87 42L81 49L69 55L44 48Z"/>
  <path fill="#393045" d="M30 34Q41 9 71 15L82 30L59 40L59 51L39 48Z"/>
  <path fill="url(#letter)" d="M24 37Q19 5 54 3Q78 4 82 26L94 29L91 34L60 30L27 43Z"/>
  <path fill="#312d44" d="M74 36h4v5h-4Z"/>
  <path fill="#596693" d="M22 62Q22 42 41 50L63 78L43 89Z"/>
  <path fill="url(#leather)" d="M45 81L59 69L70 75L66 92L54 95Z"/>`
export const shovel='<path d="M3 14H103" stroke="#71443f" stroke-width="7"/><path fill="#4c5070" d="M81 6L120 4V30L81 24Z"/><path fill="url(#deepSnow)" d="M85 2L120 0L116 14L86 19Z"/><ellipse cx="38" cy="14" rx="11" ry="10" fill="#322944"/>'
export async function works({save,repeat,pine,snow}){
  await save('truck',truck,300,192)
  await save('worker',worker,100,134,1.4)
  await save('shovel',shovel,124,31,1.5)
  await save('receipt',use('rail',167,207,0,.76,.42)+
    '<path fill="url(#cedar)" d="M0 14H330V289H0Z"/><path fill="#fff" d="M0 24Q34 0 120 10L316 2L330 21L62 27L46 39L39 26Z"/>'+
    '<path fill="url(#paper)" d="M14 22L321 19L314 282L298 268L277 281L243 268L224 281L14 269Z"/><circle cx="165" cy="32" r="9" fill="#5d5574"/><path d="M43 209H289" stroke="#ba845a" stroke-width="2"/>',332,375,2)
  for(const s of [false,true]){
    const w=s?780:1500,h=s?1040:640;
    const rows=repeat(22,i=>{
      const x=i%2?(i*113%w):i*53%w;
      const y=i%2?h+(i*91%174):24+i*53%104;
      return '<path fill="#939fc2" opacity=".39" d="M'+x+' '+y+'l-174 31 165 -5Z"/>'+pine(x,y,101+i*23%168)
    })
    await save((s?'m-':'')+'aerial',snow(w,h)+
      `<path fill="#fffdf5" d="M0 94Q221 234 ${w} 48V${h}Q280 ${h-196} 0 ${h}Z"/>`+
      repeat(34,i=>use('tuft',(i*431+i*i*53)%w,i%2?i*37%112:h-i*41%123,17*Math.cos(i),.16+.15*Math.sin(i*7)**2))+
      rows+pine(w-38,h*.58,204)+pine(13,h*.52,153),w,h,1.2)
  }
}
