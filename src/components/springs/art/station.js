import {use} from './brush.js'

// The shell, wheel truck and upper station are from the accepted cable-car sketch.
export async function station({save,repeat,valley,pine,snow,edge}){
  for(const small of [false,true]){
    const w=small?780:1500,h=small?1040:640;
    const deck=small?848:518;
    const base=snow(w,h)+valley(w,small?460:325)+
      pine(w-19,deck,small?400:370)+pine(w-110,deck+20,233)+pine(9,deck-83,347)+
      use('station',w*.91,h*.123,0,small?.49:.73)+
      `<path fill="#463554" d="M0 ${deck+49}h${w*.76}l-40 80H0Z"/>
      <path fill="url(#cedar)" d="M0 ${deck+32}h${w*.76}l-34 58H0Z"/>
      <path fill="url(#deepSnow)" d="M0 ${deck-35}q${w*.46} 52 ${w*.74} 19l${w*.26} -85V${h}H0Z"/>
      <path fill="#fffdf6" d="M0 ${deck-41}q264 30 ${w*.57} 24l-48 8L0 ${deck-14}Z"/>`+edge(w,h)
    await save((small?'m-':'')+'station',base,w,h,small?1:1.25)
  }
  await save('car',use('shell',8,34)+use('paint',8,34)+repeat(15,i=>use('wheel',78+i*55,334,0,.26)),944,394,1.55)
  await save('clamp',use('arm',152,28)+use('trolley',152,28),304,146,2)
  await save('door','<path fill="#fffaf2" opacity=".14" d="M2 0H400V215H2Z"/><path fill="#fffef2" opacity=".22" d="M152 0H198L49 215H3ZM348 0H368L219 215H199Z"/><path fill="url(#brass)" d="M0 0H8V215H0ZM392 0H400V215H392Z"/><path fill="#45405e" d="M378 97H399V153H378Z"/>',400,215)
  await save('box','<path fill="url(#cedar)" d="M2 10H194V158H2Z"/><path fill="#5d3950" d="M0 29H195V38H0ZM12 7H26V161H12ZM159 6H177V161H159Z"/><path fill="url(#brass)" d="M82 24H109V49H82Z"/><path fill="#fff2cd" d="M32 60H154V122H32Z"/>',196,162,2)
  await save('bundle',repeat(5,i=>`<path transform="translate(${i*4+5} ${10-i*2}) rotate(${i-3} 84 100)" fill="url(#paper)" stroke="#ad7666" stroke-width="2" d="M1 5H134L170 39V188H1Z"/>`)+
    '<path fill="#8f94bc" d="M27 107L79 45L96 66L107 58L161 110Z"/><path fill="#fff" d="M49 80L79 45L102 72L77 57Z"/><path fill="#986441" d="M1 115H199V124H1Z"/><path fill="#aa7f6a" d="M44 145h112v4H44ZM44 158h71v4H44Z"/>',200,202,1.6)
  await save('roll','<path fill="url(#periwinkle)" d="M1 15Q32 2 63 18V183Q33 201 1 184Z"/><ellipse cx="32" cy="15" rx="31" ry="14" fill="#f6f5ff"/><path fill="none" stroke="#7673a4" stroke-width="4" d="M5 17Q19 -1 51 10Q70 20 38 23Q11 22 25 13L44 16"/><path fill="#735270" d="M0 92Q31 105 64 92V109Q32 119 0 110Z"/><path fill="#ffe198" d="M0 94L64 98V101L0 97Z"/>',64,194,1.6)
  await save('slip','<path fill="url(#letter)" stroke="#b57642" stroke-width="2" d="M2 2H83L110 28V158H2Z"/><path fill="#fffbe9" d="M82 1L110 28H79Z"/><path fill="#9e663c" d="M14 41h74v5H14ZM14 55h52v5H14ZM14 125h76v5H14Z"/>',112,160,2)
  await save('seat','<path fill="#493855" d="M7 71H116V161H107V97H17V161H7Z"/><path fill="url(#book)" d="M6 85V17Q6 2 22 2H103Q115 2 115 17V89Z"/><path fill="#ffa243" d="M1 75H121V98H1Z"/><path stroke="#ffd687" stroke-width="7" fill="none" d="M3 11Q64 126 118 11M9 14L3 14V133M109 16H118V137"/>',123,163,2)
  await save('counter',use('bench',22,141),377,163,1.7)
  await save('mail','<path fill="url(#paper)" d="M0 0H218V126H0Z"/><path fill="#c8987d" d="M1 0L108 87L217 0L108 101Z"/><path fill="#fff4dc" d="M0 0H218L108 89Z"/><circle cx="108" cy="88" r="15" fill="#585778"/>',218,127,2)
  await save('step',`<path fill="#393651" d="M0 16H523V88H0Z"/>
    <path fill="url(#cedar)" d="M0 32H520V63H0ZM0 68H520V92H0Z"/>
    <path fill="#5b3947" d="M0 90H520V99H0Z"/>
    <path fill="url(#bank)" d="M0 0H508L542 31H0Z"/>
    <path fill="#fffdf4" d="M0 19Q160 15 239 22T409 23L514 12Q538 12 544 33L472 29L438 41L393 31H0Z"/>
    ${repeat(6,i=>`<circle cx="${i*84+64}" cy="47" r="4.5" fill="#503946"/><circle cx="${i*84+53}" cy="79" r="3.6" fill="#47324a"/>`)}`,550,104)
  await save('porter',porter,174,302,1.7)
  for(const side of [0,1]){
    await save('leg-'+side,`<path fill="#302d48" d="M17 0H66L59 103H18Z"/>
      <path fill="#555377" d="M19 21L54 37L30 98H19Z"/>
      <g transform="translate(${side?0:80} 0) scale(${side?1:-1} 1)">
        <path fill="url(#leather)" d="M16 88H57L76 109Q82 126 64 126H14Z"/>
        <path fill="#22243c" d="M14 120H77V128H14Z"/>
      </g>`,80,130,2)
  }
  for(const side of [0,1]){
    await save('mitt-'+side,`<g transform="translate(${side?0:54} 0) scale(${side?1:-1} 1)">
      <path fill="#393148" d="M3 29L6 48L45 55L49 34Z"/>
      <path fill="url(#leather)" d="M7 36Q-2 16 11 8Q21 1 37 5Q50 8 48 26Q44 41 37 44Z"/>
      <path fill="#824938" d="M11 32Q-4 14 6 13Q12 10 21 24Z"/>
      <path fill="#dc965b" d="M15 8Q39 -1 45 14Q37 10 26 11Z"/>
      <path fill="#633e48" d="M13 34L40 40L38 47L9 42Z"/>
      </g>`,54,56,2)
  }
}

export const porter=`
  <path fill="#d18a5a" d="M52 52H130L137 64L128 70L118 89H64Z"/>
  <path fill="#553746" d="M44 29H116V76L99 103H55Z"/>
  <path fill="url(#book)" d="M27 188L32 115Q34 86 70 78H112Q143 85 147 123L149 193Q67 212 27 188Z"/>
  <path fill="#6781a7" d="M31 178L40 108Q59 88 119 91L141 110L130 187L83 192Z"/>
  <path fill="#476388" d="M51 151L63 187L110 190L130 165L66 176Z"/>
  <path fill="#ffb652" d="M33 79Q70 93 129 73L137 91Q88 112 34 97Z"/>
  <path fill="#3b3c5d" d="M32 59Q15 6 79 4Q122 0 132 40L122 55Z"/>
  <path fill="#869abb" d="M24 52Q73 32 132 33L135 55Q67 51 29 71Z"/>
  <path fill="#ffda91" d="M36 54L114 38L133 40L38 60Z"/>`
