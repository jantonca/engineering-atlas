import { drawing, repeat } from './materials';
import { loom, pool, modulePart } from './objects';
import { car, driver, finishes } from './cars';

function arch() {
  return `<path d="M49 219V68L77 21H298L330 60V219" stroke="#13202e" fill="none" stroke-width="34"/>
 <path d="M49 214V68L77 21H298L330 60V219" stroke="url(#steel)" fill="none" stroke-width="23"/>
 <path d="M24 224V61L59 14H299L333 61V224" stroke="#091428" stroke-width="32" fill="none"/>
 <path d="M24 224V61L59 14H299L333 61V224" stroke="url(#edge)" stroke-width="27" fill="none"/>
 ${repeat(
   2,
   (i) => `<g transform="translate(${i ? 333 : 24} 0)">
 <path d="M-15 64H14V214H-15Z" fill="url(#enamel)" stroke="#1b3041" stroke-width="2"/>
 <path d="M-11 80H11V213H-11Z" fill="url(#brush)"/>
 <use href="#bolt" y="71"/><use href="#bolt" y="206"/>
 <path d="M-10 90V186" stroke="#b7fff3" stroke-width="3"/>
 <path d="M-20 214L-12 202H18L25 219V237H-20Z" fill="url(#rubber)" stroke="#1a2232" stroke-width="3"/>
 <path d="M-17 224H22" stroke="url(#hazard)" stroke-width="9"/></g>`,
 )}
 <path d="M44 14L62 2H296L316 21L306 51H54Z" fill="url(#enamel)" stroke="#0b2431" stroke-width="3"/>
 <path d="M48 8H313L304 53H56Z" fill="#09192a" stroke="url(#edge)" stroke-width="2"/>
 <circle cx="76" cy="31" r="11" fill="url(#steel)"/><circle data-eye cx="76" cy="31" r="8" fill="#70ffb3"/>
 <text data-readout x="188" y="36" font-size="16" fill="#fff">16 of 19 · 1 proposal open</text>
 <path d="M64 54H298" stroke="#fff6c6" stroke-width="5"/>
 <path d="M64 57H298L333 211H24Z" fill="url(#light)"/>
 <g data-sweep visibility="hidden">
 <path d="M87 57H120L163 221H44Z" fill="#7dffea" opacity=".32"/><path d="M103 57V221" stroke="#85ffde" stroke-width="3"/>
 </g>`;
}
function clipboard(small: boolean) {
  const rows = [
    ['Imports', '20 of 20'],
    ['Eligible', '19'],
    ['Direct', '12 ✓'],
    ['Wrappers', '4 ✓'],
    ['Nivrelle', '3 local'],
  ];
  return `<g transform="translate(${small ? '190 404' : '860 179'})">
 ${pool(0, 106, 186, 24)}
 <path d="M-167-99L-157-109H167L174-99V113L162 122H-161L-167 118Z" fill="#563428" stroke="#2c1c22" stroke-width="3"/>
 <rect x="-168" y="-112" width="332" height="226" rx="9" fill="#ae6136" stroke="#79442e" stroke-width="3"/>
 <rect x="-168" y="-112" width="332" height="226" rx="9" fill="url(#brush)"/>
 <path d="M-154-96L148-99L155 104H-154Z" fill="#b9905a" stroke="#4b3524" stroke-width="2"/>
 <path d="M-156-103H151V77L130 99H-156Z" fill="var(--kraft)"/>
 <path d="M-156-103H151V77L130 99H-156Z" fill="url(#grit)"/>
 <path d="M130 99V78H151" fill="#dba36a"/>
 <path d="M-60-88V-114H-22Q0-143 22-114H60V-88Z" fill="url(#edge)" stroke="#42332f" stroke-width="2"/>
 <path d="M-55-89H55" stroke="#534134" stroke-width="6"/>
 <circle cy="-114" r="5" fill="#684832"/>
 <g fill="#332738">
 ${rows
   .map(
     ([k, val], i) => `<g transform="translate(0 ${-61 + i * 25})">
  <text x="-78" y="5" font-size="15">${k}</text>
  <path d="M-136 12H130" stroke="#805b48" opacity=".47"/>
  <text x="74" y="5" data-tally font-size="18" fill="${i === 4 ? '#85391b' : '#074c4e'}">${val}</text>
 </g>`,
   )
   .join('')}
 <text x="-77" y="80" font-size="16">Shared</text>
 <text x="66" y="81" data-ratio font-size="25" fill="#074c4e">16 of 19</text>
 </g>
 <g data-pencil visibility="hidden">
  <path d="M0 0L6-20L65-75L74-65L17-6Z" fill="#f9b641" stroke="#6f3421" stroke-width="2"/>
  <path d="M0 0L6-20L17-6Z" fill="#ffddaa"/><path d="M0 0L2-8L8-3Z" fill="#132033"/>
  <path d="M52-62L62-53" stroke="url(#steel)" stroke-width="9"/>
 </g></g>`;
}

function dashboard(x: number, y: number, brand: string) {
  return `<g transform="translate(${x} ${y})">
   <path d="M-24 8l3-17 4-3h35l5 5v15l-6 4h-36Z" fill="url(#${brand})" stroke="#060c1a" stroke-width="1.6"/>
   <rect x="-20" y="-8" width="27" height="16" rx="2" fill="#121829" stroke="#beccd7"/>
   <path d="M-16-3H2M-16 2H-8" stroke="#98ffe0" stroke-width="2"/>
   <circle cx="0" cy="2" r="2" fill="#ffce80"/>
   <circle cx="14" r="6" fill="url(#steel)"/><circle cx="14" r="4" fill="#0e1427"/>
   <path d="M14-5v4" stroke="#fff"/>
  </g>`;
}
function devices() {
  return `<g transform="translate(-75 -26)">
   <path d="M-6 9H6V22H16V25H-16V22H-6Z" fill="url(#edge)"/>
   <rect x="-27" y="-20" width="54" height="35" rx="4" fill="#101825" stroke="url(#steel)" stroke-width="3"/>
   <path d="M-21-14H21V9H-21Z" fill="url(#window)"/>
   <rect x="-8" y="-7" width="20" height="10" rx="5" fill="#822567"/><circle cx="6" cy="-2" r="4" fill="#fff"/>
 </g>
 <g transform="translate(-17 -24) rotate(-6)">
   <rect x="-22" y="-26" width="44" height="56" rx="5" fill="#162536" stroke="url(#edge)" stroke-width="3"/>
   <path d="M-16-19H16V21H-16Z" fill="#f4edd6"/>
   <path d="M-11-12H11M-11-5H5M-11 2H11" stroke="#223854" stroke-width="3"/>
   <rect x="-7" y="8" width="18" height="9" rx="4" fill="#0b8074"/><circle cx="6" cy="12" r="3" fill="white"/>
 </g>
 <g transform="translate(28 -25)"><rect x="-14" y="-29" width="28" height="58" rx="7" fill="#10182a" stroke="url(#steel)" stroke-width="3"/>
  <path d="M-5-22H5M-6 21H6" stroke="#a7bed6" stroke-width="2"/>
  <rect x="-10" y="-5" width="20" height="11" rx="6" fill="#16aa54"/><circle cx="4" r="4" fill="#fff"/>
 </g>
 <g transform="translate(78 -25) scale(1.22)">${dashboard(0, 0, 'oriel')}</g>`;
}
// The second scan exposes the same part behind a team's extra shell.
function scanResult(wrapped: boolean) {
  return `<g data-cross-section transform="translate(0 33)">
  <path d="M-106-26H104L99 20H-99Z" fill="#101b2a" stroke="url(#edge)" stroke-width="2"/>
  <g transform="translate(-53 -1) scale(.85)">
    ${wrapped ? '<rect x="-42" y="-29" width="83" height="50" rx="8" fill="url(#oriel)" stroke="#fface5" stroke-width="3"/>' : ''}
    ${modulePart()}
  </g>
  <text x="39" y="${wrapped ? -6 : 3}" font-size="14" fill="#a3ffd1">${wrapped ? 'Wrapped ✓' : 'Switch ✓'}</text>
  ${wrapped ? '<text x="39" y="10" font-size="13" fill="white">Arc · 1 change</text>' : ''}
 </g>`;
}
function load(i: number) {
  const product =
    i === 0
      ? `<rect x="-78" y="-59" width="156" height="99" rx="8" fill="url(#rubber)" stroke="url(#steel)" stroke-width="5"/>
 <path d="M-69-49H69V30H-69Z" fill="#18273f"/>
 <path d="M-69-49H69V-12H-69Z" fill="url(#window)"/>
 <g transform="translate(0 -17) scale(.34)">${car(0)}</g>
 <text x="-19" y="17" fill="#ffcf74" font-size="14">Prices + tax</text>
 <rect data-tax-track x="24" y="3" width="33" height="17" rx="8" fill="#057464" stroke="white"/>
 <circle data-tax cx="48" cy="11.5" r="6" fill="white"/>
 <path d="M-69 36H69L97 57H-97Z" fill="url(#edge)" stroke="#101b2a" stroke-width="2"/>
 <path d="M-60 41H60L69 49H-69Z" stroke="#172136" stroke-dasharray="6 2" stroke-width="3" fill="#4b586b"/>
 <path d="M-17 51H17L21 56H-21Z" fill="#435061"/>`
      : i === 3
        ? `<g data-inside>
  <rect x="-107" y="-54" width="214" height="118" rx="12" fill="url(#rubber)" stroke="#080d18" stroke-width="3"/>
  <rect x="-97" y="-45" width="194" height="98" rx="7" fill="#102338" stroke="#ffc65c" stroke-width="3"/>
  <text y="-21" font-size="15" fill="white">Nivrelle Wren</text><text x="78" y="-21" font-size="18" fill="#ff8882">✕</text>
  <rect data-select x="-87" y="-8" width="44" height="53" rx="5" fill="#08715e" stroke="#90ffe3" stroke-width="2"/>
  <g fill="white" font-size="13"><text x="-65" y="23">Off</text><text x="-11" y="23">Lock</text><text x="50" y="15">Lock + fold</text><text x="50" y="33">mirrors</text></g>
 </g>
 <g data-lid transform="translate(0 -53) scale(1 .05)">
  <path d="M-111 2H111L97 108H-97Z" fill="url(#nivrelle)" stroke="#092236" stroke-width="3"/>
  ${repeat(3, (j) => `<g transform="translate(${(j - 1) * 67} 54) scale(1.33)">${dashboard(0, 0, 'nivrelle')}</g>`)}
  </g>`
        : `<path d="M-104-64H104L112 0H-112Z" fill="url(#rubber)" stroke="url(#edge)" stroke-width="2"/>
           ${i === 1 ? repeat(12, (j) => dashboard(((j % 4) - 1.5) * 52, Math.floor(j / 4) * 23 - 51, j < 8 ? 'vantry' : 'oriel')) : devices()}
           ${scanResult(i === 2)}`;
  return `<g data-product-cart visibility="hidden">
 ${pool(0, 74, 125, 13)}
 <path d="M-113 47H101L113 59V71H-108Z" fill="url(#steel)" stroke="#122032" stroke-width="3"/>
 <path d="M-84 72h.1M82 72h.1" stroke="#0b1828" stroke-width="17" stroke-linecap="round"/>
 <path d="M-84 72h.1M82 72h.1" stroke="#adbcca" stroke-width="8" stroke-linecap="round"/>
 ${product}</g>`;
}
function gauges() {
  return `<g data-gauges transform="translate(179 136)">
 ${repeat(
   3,
   (i) => `<g transform="translate(${(i - 1) * 79} 0)">
 <path d="M-8-99H8V-38H-8Z" fill="url(#steel)"/>
 <circle r="41" fill="#142132" stroke="url(#steel)" stroke-width="4"/>
 <circle r="35" fill="var(--kraft)"/>
 <path d="M-29 1A29 29 0 0 1 29 1" fill="none" stroke="#7f4725" stroke-width="6" stroke-dasharray="2 4"/>
 <path data-needle d="M-3 0L0-24L3 0Z" fill="#aa3435"/>
 <circle r="5" fill="#13202e"/>
 <text y="18" font-size="13" fill="#211f31">${['Days', 'Defects', '1 open'][i]}</text>
 </g>`,
 )}</g>`;
}

export function inspection(small: boolean) {
  const route = small ? 'M179-95V150V391' : 'M-145 150H179H505';
  const side = small ? 'M179 150Q179 184-150 184' : 'M179 150Q135 234-150 234';
  return drawing(
    'inspect-' + (small ? 'p' : 'w'),
    finishes +
      `
 <rect width="1080" height="534" fill="url(#brick)"/>
 <rect y="${small ? 115 : 183}" width="1080" height="410" fill="url(#floor)"/>
 <path d="M0 15H1080" stroke="url(#edge)" stroke-width="6"/>
 ${loom(small ? 'M27 534V254H368V131' : 'M0 460H1014V0')}
 <g transform="${small ? 'translate(11 10)' : 'translate(15 37) scale(1.78)'}">
 <defs><clipPath id="lane"><rect x="-7" width="376" height="247"/></clipPath></defs>
 <g clip-path="url(#lane)">
 <path d="${route}" stroke="#101829" stroke-width="249" fill="none"/>
 <path d="${route}" stroke="#394556" stroke-width="241" fill="none"/>
 <path d="${route}" stroke="#a3b6c5" stroke-width="223" stroke-dasharray="4 19" opacity=".48" fill="none"/>
 <path d="${route}" stroke="#475064" stroke-width="202" stroke-opacity=".58" fill="none"/>
 <path data-route="through" d="${route}" fill="none"/>
 <path data-route="side" d="${side}" stroke="#eec168" stroke-width="4" stroke-dasharray="11 6" fill="none"/>
 <g data-imports visibility="hidden">
 <path d="M-103-56H102V58H-103Z" fill="url(#rubber)" stroke="url(#edge)" stroke-width="4"/>
 ${repeat(20, (i) => `<g transform="translate(${((i % 5) - 2) * 39} ${Math.floor(i / 5) * 27 - 37}) scale(.55)">${modulePart()}</g>`)}
 </g>
 ${repeat(4, load)}
 ${gauges()}
 </g>
 ${arch()}
 <g transform="translate(305 231) scale(.92)">${driver()}<path data-wave-arm d="M-5-55L-30-69" stroke="#ffbd59" stroke-linecap="round" stroke-width="9"/></g>
 </g>
 ${clipboard(small)}
 <g transform="${small ? 'translate(11 10)' : 'translate(574 106) scale(1.6)'}">
 <g data-tray ${small ? 'visibility="hidden"' : ''}>
  <path d="M103 151H251L272 218H85Z" fill="url(#steel)" stroke="#161f32" stroke-width="4"/>
  <path d="M105 159H249L261 208H95Z" fill="#10192b"/>
 </g>
 <path data-route="inbox" d="${small ? 'M-91 206Q200-12 179 182' : 'M-160 126Q18 179 179 182'}" fill="none"/>
 <g data-proposal ${small ? 'visibility="hidden"' : 'transform="translate(179 182)"'}>
  <path d="M-80-41H69L80-30V38H-80Z" fill="var(--kraft)" stroke="#522d23" stroke-width="2"/>
  <path d="M69-41V-30H80" fill="#9e764e"/>
  <text y="-12" font-size="15" fill="#332130">Proposal</text>
  <text y="9" font-size="13" fill="#0f554b">Segmented control</text>
 </g>
 <g data-slot ${small ? 'visibility="hidden"' : ''}>
  <path d="M84 198H273V233H84Z" fill="url(#enamel)" stroke="url(#edge)" stroke-width="3"/>
  <text x="179" y="221" fill="#fff" font-size="15">Parts store · In</text>
 </g>
 </g>`,
  );
}
