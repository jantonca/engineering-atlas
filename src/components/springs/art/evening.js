import {use} from './brush.js'

export async function evening({save,valley,pine,town,repeat,edge}){
  const night=`<linearGradient id="nightfall" x2="0" y2="1"><stop stop-color="#16245d"/><stop offset=".24" stop-color="#463c81"/><stop offset=".63" stop-color="#5265ae"/><stop offset="1" stop-color="#152556"/></linearGradient>
    <radialGradient id="gold"><stop stop-color="#ffffc7"/><stop offset=".18" stop-color="#ffb661" stop-opacity=".86"/><stop offset="1" stop-color="#ff9855" stop-opacity="0"/></radialGradient>`
  const glow=(x,y,k)=>`<circle cx="${x}" cy="${y}" r="${k}" fill="url(#gold)"/><circle cx="${x}" cy="${y}" r="${k*.096}" fill="#ffffba"/>`
  const lantern=(x,y)=>`<g transform="translate(${x} ${y})">
    <path fill="#443954" d="M-9 0L-7 -109H7L11 0ZM-19 -112L-27 -157H24L17 -112Z"/>
    <path fill="#fffba5" d="M-20 -150H14L11 -119H-14Z"/>
    <path fill="#2e2b4a" d="M-32 -154L0 -182L33 -154Z"/><path fill="#efeaff" d="M-34 -158Q-4 -198 12 -177L32 -159L1 -167Z"/>
    ${glow(0,-136,89)}<ellipse cy="4" rx="60" ry="11" fill="#42517d" opacity=".5"/></g>`
  const snow='<rect width="1500" height="800" fill="url(#deepSnow)"/>'
  const ridge='<path fill="url(#deepSnow)" d="M0 405Q650 507 1500 217V800H0Z"/>'
  const chairs=(x,y)=>`<g transform="translate(${x} ${y}) scale(${x<300?.78:1})">
    <path stroke="#302843" stroke-width="6" d="M-560 -281L49 -22M-560 -254L49 5"/>
    <path fill="#4f435e" d="M-263 -132L-259 60H-240L-248 -126Z"/>
    <path fill="#433551" d="M-288 -138L-220 -119V-104L-288 -123Z"/>
    ${repeat(4,i=>`<g transform="translate(${-427+i*118} ${-223+i*50})">
      <path stroke="#37324a" fill="none" stroke-width="6" d="M0 0V32L-34 42V81H32V43L0 32"/>
      <path fill="#804350" d="M-29 51H28V75H-29Z"/>
      <path fill="#ef994d" d="M-38 74H38V85H-38Z"/>
      <path fill="#f9fafc" d="M-36 74Q-8 61 38 74L22 77Z"/>
      <path stroke="#413750" stroke-width="4" d="M-21 86l-11 18M24 86L9 104"/>
      </g>`)}
    </g>`
  const bowl=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k}) translate(-1280 -530)">
      ${use('dip')}${repeat(6,i=>use('leap',1175+i*35,495+i*13,24,.78))}</g>`
  await save('journey',snow+valley(1500,268)+town(657,250,1.05)+ridge+
    bowl(1245,211,1.03)+pine(1477,416,310)+pine(1401,400,134)+
    use('office',866,248,0,.376)+use('bench',939,475,0,.45)+
    chairs(474,386)+use('station',475,389,0,.68)+pine(29,701,415)+pine(1474,671,326)+edge(1500,800),1500,800,1.2)
  await save('m-journey','<rect width="780" height="800" fill="url(#deepSnow)"/>'+valley(780,165)+town(366,168,.87)+
    '<path fill="url(#day-slope)" d="M0 338Q321 210 780 101V800H0Z"/>'+
    bowl(595,199,.81)+pine(774,380,168)+pine(32,618,310)+
    use('office',478,259,0,.41)+use('bench',536,507,0,.48)+
    chairs(212,406)+use('station',214,410,0,.67)+edge(780,800),780,800,1.35)
  await save('drift',`<linearGradient id="drifting" x2="0" y2="1">
      <stop stop-color="#fffdf4"/><stop offset=".47" stop-color="#e7e9f4"/>
      <stop offset=".8" stop-color="#a6b1d2"/><stop offset="1" stop-color="#8d98c2" stop-opacity="0"/>
    </linearGradient>
    <path fill="url(#drifting)" d="M0 146Q41 113 46 69Q59 40 89 48Q135 9 167 31Q178 21 216 29Q261 11 286 49Q311 47 327 84Q334 119 375 133L347 163Q182 184 39 160Z"/>
    <path fill="#fffdf4" d="M41 92Q42 41 81 44Q101 21 143 27Q189 9 229 25Q277 8 297 48Q326 56 330 90Q298 64 269 67Q247 43 208 59Q170 35 118 63Q94 53 84 66Z"/>
    <path fill="#b4c1df" d="M27 124Q66 105 113 123Q63 117 27 124M260 95Q308 98 337 120Q313 108 260 95"/>
    ${repeat(32,i=>`<circle fill="#fffef4" cx="${i*47%227+42}" cy="${i*17%54}" r="${i%6+1}"/>`)}`,375,174)
  const stars=repeat(128,i=>`<circle cx="${i*481%1500}" cy="${i*i*37%175}" r="${i%3*.54+.57}" fill="#fffde5"/>`)
  await save('evening',night+'<rect width="1500" height="800" fill="url(#nightfall)" opacity=".61"/>'+stars+
    glow(987,377,33)+glow(929,382,29)+glow(1044,385,29)+glow(522,374,31),1500,800)
  await save('m-evening',night+'<rect width="780" height="800" fill="url(#nightfall)" opacity=".61"/>'+stars+
    glow(610,405,34)+glow(546,409,27)+glow(673,409,30)+glow(271,394,31),780,800)
  await save('gate',`<path fill="#505486" opacity=".4" d="M51 171L245 165L168 199L0 183Z"/>
    <path fill="url(#cedar)" d="M62 38H224V176H62Z"/>
    ${repeat(7,i=>`<path stroke="#643540" stroke-width="2" d="M${i*23+72} 55v124"/>`)}
    <path fill="#573545" d="M60 144L197 43H220L85 159H60ZM60 48H225V63H60ZM60 138H225V156H60Z"/>
    <path fill="#fff5c5" d="M86 71H201V118H86Z"/>
    <circle cx="194" cy="95" r="3" fill="#714243"/><circle cx="92" cy="95" r="3" fill="#714243"/>
    ${[37,220].map(x=>`<g transform="translate(${x} 0)"><path fill="#553444" d="M0 25H30V178H0Z"/>
      <path fill="#985747" d="M0 35H19V176H0Z"/><path fill="#f7eee4" d="M-5 36Q0 5 26 21L36 35L15 43Z"/></g>`).join('')}
    <path fill="url(#deepSnow)" d="M24 182Q37 149 84 168L109 175L213 170Q234 146 265 175L252 183Z"/>
    <path fill="#fffaf6" d="M33 49Q12 11 79 17Q168 -1 240 21L254 46L208 40L197 53L148 45L83 53Z"/>`,287,208,1.5)
  const lights=repeat(19,i=>{
    const x=30+i*80,y=48+91*Math.sin(i*Math.PI/18)
    return glow(x,y,33)+`<ellipse cx="${x}" cy="${y}" rx="6" ry="8" fill="#ffef97"/>`
  })
  const garland=repeat(13,i=>{
    const x=12+i*63,y=38+80*Math.sin(i*Math.PI/12)
    return glow(x,y,39)+`<ellipse cx="${x}" cy="${y}" rx="6" ry="9" fill="#fff3a5"/>`
  })
  await save('m-last',night+'<rect width="780" height="1000" fill="url(#deepSnow)"/>'+
    valley(780,395)+town(383,391,1.48)+pine(32,477,356)+pine(752,478,413)+edge(780,1000)+
    '<rect width="780" height="1000" fill="url(#nightfall)" opacity=".69"/>'+stars+
    repeat(20,i=>glow(154+i*24,383+18*Math.sin(i*2),11+i%4*4))+
    '<path d="M0 35Q390 201 780 35" fill="none" stroke="#202448" stroke-width="5"/>'+garland+
    lantern(83,516)+lantern(698,516)+
    '<path transform="translate(-537 48)" fill="#fffde5" d="M1107 96Q1076 150 1140 157Q1072 183 1071 124Q1077 102 1107 96"/>',780,1000,1.25)
  await save('last',night+snow+valley(1500,368)+town(721,361,1.52)+ridge+
    repeat(7,i=>pine(i<4?i*75:1500-(i-4)*85,456+i%3*44,574-i%4*123))+
    edge(1500,800)+'<rect width="1500" height="800" fill="url(#nightfall)" opacity=".69"/>'+stars+
    repeat(22,i=>glow(464+i*22,355+18*Math.sin(i*2),11+i%4*4))+
    '<path fill="none" stroke="#202448" stroke-width="5" d="M0 42Q749 234 1500 42"/>'+lights+
    lantern(193,501)+lantern(1303,501)+
    '<path transform="translate(23 90)" fill="#fffde5" d="M1107 96Q1076 150 1140 157Q1072 183 1071 124Q1077 102 1107 96"/>',1500,800,1.4)
}
