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
  await save('journey',snow+valley(1500,318)+town(619,319,1.05)+ridge+
    use('dip',103,-163,0,.9,.82)+pine(1477,416,426)+pine(1401,400,189)+
    use('office',899,218,0,.404)+use('bench',980,466,0,.45)+
    use('station',471,394,0,.68)+pine(29,701,415)+pine(1474,671,326)+edge(1500,800),1500,800,1.2)
  const stars=repeat(128,i=>`<circle cx="${i*481%1500}" cy="${i*i*37%175}" r="${i%3*.54+.57}" fill="#fffde5"/>`)
  await save('evening',night+'<rect width="1500" height="800" fill="url(#nightfall)" opacity=".61"/>'+stars+
    glow(1033,362,33)+glow(970,364,29)+glow(1098,365,29)+glow(522,374,31),1500,800)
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
  await save('last',night+snow+valley(1500,368)+town(721,361,1.52)+ridge+
    repeat(7,i=>pine(i<4?i*75:1500-(i-4)*85,456+i%3*44,574-i%4*123))+
    edge(1500,800)+'<rect width="1500" height="800" fill="url(#nightfall)" opacity=".69"/>'+stars+
    repeat(22,i=>glow(464+i*22,355+18*Math.sin(i*2),11+i%4*4))+
    '<path fill="none" stroke="#202448" stroke-width="5" d="M0 42Q749 234 1500 42"/>'+lights+
    lantern(193,501)+lantern(1303,501)+
    '<path transform="translate(23 90)" fill="#fffde5" d="M1107 96Q1076 150 1140 157Q1072 183 1071 124Q1077 102 1107 96"/>',1500,800,1.4)
}
