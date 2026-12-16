import { canopy } from './stations';
import { grounds } from './glasshouse';
import { drawing, repeat } from './materials';
import { pots } from './objects';
import { capsule, customer, kiosk, tin, wifi } from './canopy';
import { proposal, supplier, record } from './proposal';
import { pipe, joint } from './copper';
function hut(small: boolean) {
  return `<g transform="${small ? 'translate(244 60) scale(.66)' : 'translate(429 89)'}">
   <path d="M-74-26H66V87H-74Z" fill="url(#wash)" stroke="var(--knot)" stroke-width="5"/>
   <path d="M66-26l20-12V72L66 87" fill="#37201c"/>
   <path d="M-87-22L-5-79 79-22Z" fill="var(--slate)" stroke="var(--ice)" stroke-width="5"/>
   <path d="M-63-12H56V19H-63Z" fill="#332320"/>
   <text y="12" font-size="22" fill="#fff1c9">Grower</text>
   <path d="M-30 81V54a26 26 0 0 1 52 0V81Z" fill="url(#pane)" stroke="var(--iron)" stroke-width="3"/>
   <path d="M-4 30V81M-30 53H22" stroke="var(--iron)" stroke-width="3"/>
 </g>`;
}

function outlets(small: boolean) {
  return `<g transform="${small ? 'translate(18 252) scale(.65)' : 'translate(51 353)'}">
   ${canopy(-12, -14, 279, 106)}
   ${['Web', 'Trade']
     .map(
       (label, i) => `<g transform="translate(${62 + i * 124} 37)">
     <path d="M-52-26l19-9H61L50-26V17L61 8V-35" fill="url(#zinc)" stroke="#0c2029" stroke-width="4"/>
     <path d="M-52-26H50V18H-52Z" fill="#103e41" stroke="url(#zinc)" stroke-width="4"/>
     <text y="4" font-size="23" fill="#ffefc3">${label}</text></g>`,
     )
     .join('')}
 </g>`;
}

export function yardSale(small: boolean) {
  const line = small
    ? 'M219 82H208Q191 82 191 99V292Q191 306 202 306H283Q302 306 302 314V335'
    : 'M407 125H372Q345 125 345 154V245Q345 269 368 269H456Q479 269 479 288V300';
  const ticket = small ? 'M273 292Q272 302 263 302H250' : 'M667 311Q667 345 624 345H558';
  const branches = small ? 'M191 206H59V268M140 206V268' : 'M345 241V317H113V375M237 317V375';
  return drawing(
    small ? 'sale-p' : 'sale-w',
    `
  ${grounds(small, small ? 380 : 1080, small ? 534 : 520)}
  ${hut(small)}
  ${proposal(small)}
  ${wifi(small)}
  <g data-lines visibility="hidden" fill="none" stroke="#efc065" stroke-width="4">
    <path data-cable pathLength="1" stroke-dasharray="1"/>
    <path data-wires pathLength="1" stroke-dasharray="1" d="${small ? 'M219 82H191V206H59V268M140 206V268' : 'M407 125H345V317H113V375M237 317V375'}"/>
  </g>
  <g data-bypass>${pipe(branches)}${joint(small ? 140 : 237, small ? 206 : 317)}</g>
  ${outlets(small)}
  ${kiosk(small)}
  ${pots(small ? 45 : 69, small ? 380 : 478, small ? 4 : 6, small ? 0.83 : 0.6)}
  ${pots(small ? 346 : 945, small ? 438 : 470, small ? 1 : 3, small ? 0.59 : 1.2)}
  <g data-wind visibility="hidden" stroke="var(--ice)" stroke-width="4" fill="none" stroke-linecap="round">
     <path d="M0 0h122q40-8 15-30q-16-9-18 4M48 16h160q38 0 17 24M-7 32H80"/>
  </g>
  ${pipe(line, 'feed')}
  ${tin(small)}
  <path data-route="ticket" d="${ticket}" fill="none"/>
  <g data-promise transform="translate(${small ? '250 302' : '558 345'}) scale(${small ? 0.68 : 0.88})">
    <path d="M-49-22H49V23L39 19L29 23H-49Z" stroke="#7a421e" stroke-width="2" fill="#fff1c1"/>
    <text y="-3" font-size="19" class="code" fill="#283328">v14</text><text y="18" font-size="21" fill="#113c31">8 Apr</text>
  </g>
  ${capsule(14)}${capsule(15)}
  ${repeat(4, (i) => `<g data-person transform="translate(1300 0)">${customer(i)}</g>`)}
  ${supplier(small)}
  <path data-route="publish" d="${small ? 'M219 82Q140 312 265 386' : 'M407 125Q782 12 912 327'}" fill="none"/>
  ${capsule(15, true)}
  ${record(small)}
  <g transform="${small ? 'translate(0 341) scale(.67)' : 'translate(0 469)'}">
    <path d="M0 0h321v63H0Z" fill="url(#plank)"/>
    <path d="M0 0h320" stroke="#df9d55" stroke-width="9"/>
    ${pots(35, 6, 3, 0.28)}
  </g>`,
  );
}
