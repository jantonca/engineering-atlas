import { drawing, repeat } from './materials';
import { grounds } from './glasshouse';
import { pipe, joint } from './copper';
import { crystalEdge, pin, pots, shadow, tray } from './objects';
import { growerHut, submission } from './growerHut';
import { vehicle } from './yard';

function luggage(small: boolean) {
  const shape = 'M-121 112L-65 53H66L121 112V318Q121 332 107 332H-107Q-121 332-121 318Z';
  return `<g transform="translate(${small ? '286 303' : '940 189'}) scale(${small ? 0.66 : 0.94})">
   <circle r="10" fill="url(#bar)" stroke="#633019" stroke-width="3"/>
   <g data-string>
     <path d="M0 0Q-36 27 0 84Q36 27 0 0" stroke="#462914" stroke-width="9" fill="none"/>
     <path d="M0 0Q-36 27 0 84Q36 27 0 0" stroke="#ffcb72" stroke-width="4" fill="none"/>
     <g data-tag>
       <path d="${shape}" transform="translate(7 8)" fill="#2b170d" opacity=".69"/>
       <path d="${shape}" fill="url(#stock)" stroke="#6f3217" stroke-width="5"/>
       <path d="${shape}" fill="url(#fibres)" stroke="#ffe8b3" stroke-width="2"/>
       <path d="M-109 117L-59 65H60L109 117V319H-109Z" stroke="#a76933" stroke-width="2" stroke-dasharray="6 4" fill="none"/>
       <circle cy="84" r="16" fill="url(#cast)" stroke="#653411" stroke-width="3"/>
       <circle cy="84" r="8" fill="#382214"/>
       <path d="M0 82V45" stroke="#ffcd75" stroke-width="4"/>
     </g>
     <g data-front visibility="hidden" fill="#321912" font-size="20">
       <path d="M-103 112H103V147H-103Z" fill="#76301d"/>
       <text y="138" fill="#fff4cc" font-size="24">Trade owns it</text>
       <text y="175">Save date on order</text>
       <text y="203">Head of dispatch</text><text y="226">closes it</text>
       <path d="M-90 238H90" stroke="#744126" stroke-width="2"/>
       <text y="263">Review · 30 April</text><text y="287">or 3 hold nights</text><text y="310" font-size="19">Whichever is first</text>
     </g>
     <g data-closed transform="rotate(-8 0 207)">
       <path d="M-53 164l37 30 67-69" stroke="#105441" fill="none" stroke-width="15"/>
       <path d="M-102 210H102V276H-102Z" fill="#154339"/>
       <text y="259" font-size="46" fill="#fff9cc">Closed</text>
     </g>
   </g>
 </g>`;
}

function dock(small: boolean) {
  const w = small ? 380 : 555,
    h = small ? 268 : 406;
  const roof = small ? 23 : 69,
    depth = small ? 24 : 44;
  return `<g transform="${small ? 'translate(0 224)' : 'translate(510 38)'}">
  ${shadow(w / 2, h + 25, w * 0.69, 48)}
  <path d="M23 15H${w - 15}V${h}H23Z" fill="url(#wash)"/>
  <path d="M23 35H${w - 15}V${h}H23Z" fill="#0b1820" opacity=".54"/>
  <path d="M27 ${roof}H${w - 37}V${h}H27Z" fill="#0b262b" stroke="#2c1511" stroke-width="6"/>
  <path d="${repeat(15, (i) => `M30 ${roof + 10 + ((h - roof - 14) * i) / 15}h${w - 69}`)}" stroke="#315052" stroke-width="5"/>
  <path d="M0 ${h}l32-30H${w}l-28 30v${depth}H0Z" fill="url(#plank)" stroke="#452820" stroke-width="4"/>
  <path d="M0 ${h}l32-30H${w}l-28 30Z" fill="url(#zinc)"/>
  <path d="M0 ${h}H${w - 28}l28-30" stroke="#def3ed" fill="none" stroke-width="5"/>
  ${[22, w - 35, w - (small ? 59 : 122)]
    .map(
      (x) => `<g transform="translate(${x} 0)">
    <path d="M-14 9H14V${h - 5}H-14Z" fill="url(#wash)" stroke="#321d19" stroke-width="4"/>
    <path d="M-12 34V${h - 15}" stroke="#e1a163" stroke-width="3"/>
    <path d="M-15 ${h - 37}h30v33h-30Z" fill="url(#zinc)"/>
    <path d="M-14 ${roof + 12}L${x < 30 ? 60 : -67} ${roof - 5}L0 ${roof + 73}" fill="none" stroke="url(#plank)" stroke-width="11"/>
  </g>`,
    )
    .join('')}
  <path d="M2 ${roof}L42 0H${w}L${w - 27} ${roof}V${roof + 14}H2Z" fill="url(#zinc)" stroke="#0d2533" stroke-width="4"/>
  <path d="${repeat(13, (i) => `M${15 + (i * (w - 49)) / 13} ${roof - 3}l34 ${-roof + 4}`)}" stroke="var(--slate)" stroke-width="6"/>
  <path d="M2 ${roof - 1}H${w - 26}L${w} 1" stroke="var(--ice)" stroke-width="7" fill="none"/>
  ${crystalEdge(9, roof, w - 34, 20)}
  ${
    small
      ? ''
      : `<g transform="translate(284 94)">
    <path d="M-41 0L-17-22H17L41 0Z" fill="url(#verdigris)"/>
    <ellipse rx="33" ry="7" fill="#ffedaa"/>
    <ellipse cy="35" rx="107" ry="104" fill="url(#glow)"/>
  </g>`
  }
 </g>`;
}

function outlets(small: boolean) {
  return `<g transform="${small ? 'translate(39 277) scale(.64)' : 'translate(67 409) scale(1.12)'}">
   ${['Web', 'Kiosks']
     .map(
       (name, i) => `<g transform="translate(${i * 114} 0)">
     <path d="M-46 29V${small ? 48 : 69}M45 29V${small ? 48 : 69}" stroke="#452619" stroke-width="10"/>
     <path d="M-53-24l18-16H65L52-24V36l13-12V-40" fill="url(#zinc)" stroke="#193743" stroke-width="3"/>
     <path d="M-51-26H51V36H-51Z" fill="url(#verdigris)" stroke="url(#zinc)" stroke-width="5"/>
     <text y="-3" fill="#fff7c9" font-size="22">${name}</text>
     <g data-shutter><path d="M-42 2H42V30H-42Z" fill="#caeeff"/><text y="24" fill="#0e2434" font-size="21">Hold</text></g>
   </g>`,
     )
     .join('')}
 </g>`;
}

function calendar(small: boolean) {
  return `<g transform="${small ? 'translate(286 272) scale(.69)' : 'translate(940 148)'}">
   <path d="M-85-40H85V46H-85Z" fill="url(#verdigris)" stroke="url(#lip)" stroke-width="5"/>
   <text y="-7" font-size="23" fill="#fff5bf">Trade</text>
   <g data-shutter><path d="M-67 2H67V34H-67Z" fill="#cfeeff"/>
    <text y="26" font-size="21" fill="#192532">Feed ✓</text></g>
   <g data-trade-book visibility="hidden">
    <path d="M-82-56H83V43L60 56H-82Z" fill="url(#stock)" stroke="#682f18" stroke-width="4"/>
    <path d="M-81-54H82V-17H-81Z" fill="#83351a"/>
    <text y="-27" fill="#fff0c2" font-size="21">Trade · April</text>
    <path d="M-81-15H81V36H-81ZM-28-15V36M28-15V36" stroke="#ab7544" stroke-width="2" fill="none"/>
    ${[10, 16, 22].map((d, i) => `<text x="${(i - 1) * 54}" y="19" font-size="23" fill="#462216">${d}</text>`).join('')}
    <circle data-mark cx="0" cy="10" r="20" fill="none" stroke="#ad3228" stroke-width="4"/>
    ${pin(-7, -53)}
   </g>
 </g>`;
}

function feed(small: boolean) {
  const d = small
    ? 'M360 113V211Q360 224 347 224H183Q166 224 166 241V269'
    : 'M488 95H510Q528 95 528 114V144Q528 160 544 160H641';
  return `${pipe(d, 'cold')}
  ${joint(small ? 360 : 528, small ? 168 : 133, true)}
  <g transform="${small ? 'translate(176 280) scale(.68)' : 'translate(647 159)'}">
   <rect x="-45" y="-31" width="90" height="60" rx="6" stroke="#422715" stroke-width="4" fill="url(#bar)"/>
   <path d="M-35-24H35V4H-35Z" fill="#103838"/>
   <text y="-3" font-size="21" fill="#fff6cf">Feed</text>
   <path d="M-31 16H31" stroke="#1e1614" stroke-width="10" stroke-linecap="round"/>
  </g>
  <g data-frost-post visibility="hidden">
   <rect x="-36" y="-16" width="72" height="32" rx="15" fill="#c3edff" stroke="#2d5265" stroke-width="3"/>
   <text y="6" font-size="18" fill="#123045">Hold</text>
  </g>`;
}

function trial(small: boolean) {
  const size = small ? 0.69 : 1;
  return repeat(3, (i) => {
    const y = small ? 320 + (2 - i) * 37 : 210 + (2 - i) * 55;
    return [0, 1]
      .map((side) => {
        const x = small ? (side ? 151 : 53) : side ? 748 : 602;
        const start = small ? (side ? '286 296' : '176 291') : side ? '940 172' : '647 175';
        return `<path data-route="match${i * 2 + side}" d="M${start}Q${x} ${y - 37} ${x} ${y}" fill="none"/>
    <g data-match transform="translate(${x} ${y})"><g transform="scale(${size}) rotate(${side ? 2 : -2})">
      ${shadow(0, 24, 83, 10)}
      <path d="M-67-24H62L69-15L62-5L69 5L62 15L68 24H-67Z" fill="url(#stock)" stroke="#672f1a" stroke-width="3"/>
      <path d="M-67-24H-17V24H-67Z" fill="${side ? '#782f17' : '#124438'}"/>
      <text x="-42" y="6" font-size="18" fill="#fff6ce">${side ? 'Trade' : 'Feed'}</text>
      <text x="24" y="-2" font-size="20" fill="#371916">${[10, 16, 22][i]} Apr</text>
      <path data-tick d="M13 10l8 7L36 3" stroke="#0f593b" stroke-width="6" fill="none" pathLength="1" stroke-dasharray="1"/>
    </g></g>`;
      })
      .join('');
  });
}

function van(small: boolean) {
  return `<g transform="${small ? 'translate(102 485) scale(.774)' : 'translate(653 452) scale(1.23)'}">
   <path data-route="van" d="M0 0H600" fill="none"/>
   <g data-van transform="translate(600 0)">
    ${vehicle(true)}
    <path d="M-108-64V18M-94-61V-4" stroke="#162524" stroke-width="4"/>
    <path d="M-110-50h12m-12 35h12" stroke="url(#lip)" stroke-width="5"/>
    <rect x="-88" y="-60" width="107" height="61" rx="5" fill="#0c3335" stroke="#72a695" stroke-width="2"/>
    <path d="M-74-50V-17" stroke="#fff1ca" stroke-width="10" stroke-linecap="round"/>
    <circle cx="-74" cy="-15" r="8" fill="#a7f3ff" stroke="#405869" stroke-width="2"/>
    <path d="M-74-35V-15" stroke="#74dbff" stroke-width="5"/>
    <text x="-23" y="-35" fill="#ffe293" font-size="20">Heated</text>
    <text x="-23" y="-9" fill="#fffed0" font-size="24">−2 °C</text>
    <g data-barrier visibility="hidden">
      <path d="M-108 4H105V24H-108Z" fill="#a74127" stroke="#4d2216" stroke-width="2"/>
      <path d="${repeat(7, (i) => `M${i * 30 - 103} 22l14-16`)}" stroke="#fff4ce" stroke-width="11"/>
    </g>
   </g>
 </g>`;
}

export function bay(small: boolean) {
  return drawing(
    small ? 'bay-p' : 'bay-w',
    `
  ${grounds(small, small ? 380 : 1080, small ? 534 : 520)}
  ${growerHut(small)}
  ${dock(small)}
  ${outlets(small)}
  ${small ? '' : pots(310, 480, 4, 1.26)}
  ${feed(small)}
  ${calendar(small)}
  <g transform="${small ? 'translate(106 387) scale(.59)' : 'translate(680 311)'}">
   <g data-cargo transform="translate(0 -650)">
    <path d="M-129-21H141L118 15H-152Z" fill="url(#zinc)" stroke="#362111" stroke-width="4"/>
    <path d="M-151 14H119V31H-151Z" fill="url(#plank)"/>
    ${[-82, 50].map((x) => `<g transform="translate(${x} 6)">${tray(130, false)}</g>`).join('')}
   </g>
  </g>
  ${van(small)}
  ${trial(small)}
  ${submission(small)}
  ${luggage(small)}`,
  );
}
