import { canopy } from './stations';
import { grounds } from './glasshouse';
import { drawing, repeat } from './materials';
import { pots } from './objects';
import { capsule, customer, kiosk, tin, wifi } from './canopy';
import { proposal, supplier, record, strings } from './proposal';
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
    ? 'M219 82H208Q191 82 191 99V261Q191 271 202 271Q211 271 211 289V300'
    : 'M407 125H372Q345 125 345 154V170Q345 192 365 192H468Q487 192 487 215V315Q487 332 522 332Q543 332 543 356V367';
  const ticket = small ? 'M281 261Q281 282 290 286H296' : 'M641 311Q641 355 660 355H665';
  const branches = small ? 'M191 220H59V268M140 220V268' : 'M345 163V320H113V375M237 317V375';
  return drawing(
    small ? 'sale-p' : 'sale-w',
    `
  ${grounds(small, small ? 380 : 1080, small ? 534 : 520)}
  ${hut(small)}

  ${proposal(small)}
  ${wifi(small)}
  <g data-lines visibility="hidden" fill="none" stroke="#efc065" stroke-width="4">
    <path data-cable pathLength="1" stroke-dasharray="1"/>
    <path data-wires pathLength="1" stroke-dasharray="1" d="${small ? 'M219 82H191V206H59V268M140 220V268' : 'M407 125H345V317H113V375M237 317V375'}"/>
  </g>
  <g data-bypass>${pipe(branches)}${joint(small ? 140 : 237, small ? 220 : 317)}</g>
  ${outlets(small)}
  ${kiosk(small)}
  <g transform="${small ? 'translate(13 295) scale(.53)' : 'translate(28 418) scale(.96)'}">
    <path d="M0 0H298L320-15V6L298 24H0Z" fill="url(#plank)" stroke="#281a20" stroke-width="3"/>
    <path d="M0 1H298L320-15" stroke="#ecbb84" fill="none" stroke-width="4"/>
    <path d="M25 23V45M273 23V45" stroke="#432c24" stroke-width="14"/>
  </g>
  ${pots(small ? 346 : 945, small ? 438 : 470, small ? 1 : 3, small ? 0.59 : 1.2)}
  <g data-wind visibility="hidden" stroke="var(--ice)" stroke-width="4" fill="none" stroke-linecap="round">
     <path d="M0 0h122q40-8 15-30q-16-9-18 4M48 16h160q38 0 17 24M-7 32H80"/>
  </g>
  ${pipe(line, 'feed')}
  ${tin(small)}
  <path data-route="ticket" d="${ticket}" fill="none"/>
  <g data-promise transform="translate(${small ? '296 286' : '665 355'}) scale(${small ? 0.68 : 0.88})">
    <path d="M-49-22H49V23L39 19L29 23H-49Z" stroke="#7a421e" stroke-width="2" fill="#fff1c1"/>
    <text y="-3" font-size="19" class="code" fill="#283328">v14</text><text y="18" font-size="21" fill="#113c31">8 Apr</text>
  </g>
  ${capsule(14)}${capsule(15)}
  ${repeat(4, (i) => `<g data-person transform="translate(1300 0)">${customer(i)}</g>`)}
  ${supplier(small)}
  <path data-route="publish" d="${small ? 'M219 82Q386 188 314 439' : 'M407 125Q937 1 963 378'}" fill="none"/>
  ${capsule(15, true)}
  ${record(small)}
  ${strings(small)}
  <g transform="${small ? 'translate(13 490) scale(.77)' : 'translate(304 459)'}">
    <path d="M-8 12L9-11H216L198 12Z" fill="#392021" stroke="#c98247" stroke-width="5"/>
    <path d="M-8 12H198L216-11V22L198 43H-8Z" fill="url(#plank)" stroke="#32191b" stroke-width="3"/>
    <path d="M-7 12H198L216-11M198 14V41" stroke="#edaf69" fill="none" stroke-width="4"/>
    ${pots(20, 6, 2, small ? 0.26 : 0.48)}${pots(169, 7, 2, small ? 0.28 : 0.45)}
  </g>`,
  );
}
