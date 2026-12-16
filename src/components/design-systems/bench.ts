import { repeat } from './materials';
import { knob, pool } from './objects';
import { amber } from './palette';

function camera() {
  return `<g transform="translate(59 40)">
 <path d="M-25 17V-15H-15L-10-23H9L14-15H24V17Z" fill="url(#rubber)" stroke="#0e1823" stroke-width="2"/>
 <circle r="15" fill="url(#steel)"/><circle r="11" fill="url(#window)" stroke="#0d1033" stroke-width="3"/>
 <circle cx="-4" cy="-4" r="3" fill="white"/><rect x="13" y="-12" width="8" height="5" fill="#fffbbc"/>
 <path data-flash d="M23-14l7-15M28-8l14-5M26-3l8 5" stroke="#fff3b6" stroke-width="4"/>
 <path data-snap d="M34 7l5 5 9-11" fill="none" stroke="#90ffbe" stroke-width="4"/>
 </g>`;
}

function counter() {
  return `<g transform="translate(228 37)">
   <rect x="-106" y="-26" width="207" height="50" rx="6" fill="url(#rubber)" stroke="url(#edge)" stroke-width="3"/>
   <text x="-47" y="5" font-size="17" fill="#fcfff4">Changes</text>
   <rect x="6" y="-20" width="46" height="40" rx="4" fill="#091420" stroke="#9cbdc8"/>
   <clipPath id="dial"><rect x="7" y="-18" width="44" height="36"/></clipPath>
   <g clip-path="url(#dial)">
    <g data-roll>${repeat(3, (i) => `<text x="29" y="${10 + 40 * i}" font-size="30" fill="#e5fffb">${i}</text>`)}</g>
    <path d="M8 0H50" stroke="#0a1328" opacity=".48"/>
   </g>
   <path data-result stroke="#79ffaf" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
 </g>`;
}

function probe(i: number) {
  const tools = [
    `<path d="M-8 18Q-16 13-9 0L-4-18Q2-27 8-17L8-8Q23-7 19 8L15 18Z" fill="#e59a63" stroke="#572d28" stroke-width="2"/>
   <path d="M-2-13Q3-19 6-12V-7H-2Z" fill="#ffe0b8"/><path d="M-10 14H16V22H-10Z" fill="url(#enamel)"/>`,
    `<g transform="scale(.65)">${knob()}</g>`,
    `<path d="M-24-12H25L30 14H-29Z" fill="url(#edge)" stroke="#111e30" stroke-width="2"/>
   <rect x="-24" y="-16" width="49" height="22" rx="4" fill="#e5e6df" stroke="#253646" stroke-width="2"/>
   <path d="M-14-10V0H14V-10" stroke="#172537" stroke-width="3" fill="none"/>`,
    `<circle r="20" fill="#071221" stroke="url(#edge)" stroke-width="3"/>
  ${repeat(7, (j) => `<path d="M-${j === 0 || j === 6 ? 8 : 14} ${j * 4 - 12}H${j === 0 || j === 6 ? 8 : 14}" stroke="#687e91" stroke-width="2" stroke-dasharray="2 2"/>`)}
  <path data-wave d="M22-12Q32 0 22 12M26-17Q41 0 26 17" fill="none" stroke="#83ffe0" stroke-width="3"/>`,
  ];
  return `<g transform="translate(${57 + i * 82} 232)">
   <rect x="-38" y="-42" width="76" height="102" rx="6" fill="url(#rubber)" stroke="#09172a" stroke-width="2"/>
   <path d="M-31-31H31M-31 23H31" stroke="url(#edge)" stroke-width="3"/>
   <g data-probe>
     <rect x="-7" y="-40" width="14" height="35" fill="url(#steel)"/>
     <path d="M-10-37H10V-31H-10Z" fill="url(#enamel)" stroke="#091225"/>
     ${tools[i]}
   </g>
   <text y="42" font-size="14" fill="#f4f8fd">${['Touch', 'Knob', 'Space', 'Reader'][i]}</text>
   <path data-light-bar d="M-21 51H21" stroke="#4c5d70" stroke-width="5"/>
   <path data-check fill="none" stroke-width="3" stroke-linecap="round" transform="translate(24 -26)"/>
  </g>`;
}

export function fixture() {
  return `${pool(180, 300, 206, 19)}
  <path d="M3 30L16 4H338L357 19V284L343 304H12L3 291Z" stroke="#141c25" stroke-width="4" fill="url(#steel)"/>
  <rect x="5" y="9" width="343" height="284" rx="14" fill="url(#enamel)" stroke="#182436" stroke-width="3"/>
  <path d="M8 21L20 11H336" stroke="#bdfcef" stroke-width="3" fill="none"/>
  <rect x="20" y="68" width="318" height="136" rx="8" fill="#101a2c" stroke="url(#edge)" stroke-width="4"/>
  <path d="M43 81V186M317 81V186" stroke="url(#steel)" stroke-width="23"/>
  ${repeat(6, (i) => `<use href="#bolt" x="${i % 2 ? 337 : 19}" y="${23 + Math.floor(i / 2) * 128}"/>`)}
  <path d="M37 96H322M37 163H322" stroke="url(#steel)" stroke-width="12"/>
  <path d="M38 101H322M38 168H322" stroke="#0b131f" stroke-width="2" stroke-dasharray="2 3"/>
  ${camera()}${counter()}
  ${repeat(4, probe)}`;
}

function control(native: boolean) {
  return `<g>
    <rect x="-34" y="-16" width="68" height="32" rx="${native ? 16 : 8}" data-switch fill="${native ? '#35af62' : '#057e76'}" stroke="#bdf8ec"/>
    <circle cx="17" r="${native ? 14 : 11}" data-handle fill="#fffef2"/>
    ${native ? '' : '<path d="M-23-1l5 5 9-10" fill="none" stroke="white" stroke-width="3"/>'}
 </g>`;
}

export function housing() {
  const branch = 'M151 189C193 189 203 229 256 189Q321 223 301 137';
  return `<g data-web>
   <g transform="translate(0 -5)">
   <path d="M-127-52L-116-59H117L128-47V53H-127Z" fill="url(#steel)" stroke="#101522" stroke-width="2"/>
   <rect data-shell x="-122" y="-56" width="244" height="118" rx="9" fill="var(--vantry)" stroke="#111923" stroke-width="3"/>
   <rect x="-111" y="-49" width="222" height="84" rx="7" fill="#15191f" stroke="url(#edge)" stroke-width="2"/>
   <text data-car-name y="-29" fill="#f7f5ec" font-size="15">Vantry Mile</text>
   <rect x="-105" y="-20" width="210" height="47" rx="6" fill="none" stroke="${amber}" stroke-width="3"/>
   <g class="setting" fill="white" font-size="14">
    <text x="-39" y="0" class="setting" textLength="116" lengthAdjust="spacingAndGlyphs">Lock when I walk away</text>
    <text x="-39" y="17" data-state>Switch · On</text>
   </g>
   <g transform="translate(62 4)">${control(false)}</g>
   </g>
   <g data-arc>
     <text data-click x="46" y="-34" font-size="14" fill="#8bffdf">1 · Button click</text>
     <path d="M-121 23H121V64H-121Z" fill="#371831" stroke="none"/>
     <text x="-83" y="45" font-size="13" fill="#fff">Haptic</text>
     <text x="-29" y="45" font-size="13" fill="#fff">Enter</text>
     <text data-terminal x="61" y="45" font-size="13" fill="#ffb9ac">2 · Wrapper Enter</text>
     ${[-83, -29, 76].map((x) => `<circle cx="${x}" cy="57" r="5" fill="#ffc277" stroke="#151928" stroke-width="2"/>`).join('')}
   </g>
 </g>
 <g data-wires>
   <path data-haptic fill="none" stroke="#ffa859" stroke-width="4"/>
   <path data-route="click" d="M139 211V201Q139 189 151 189H170Q179 189 179 180V166Q179 159 186 159H235Q242 159 242 149" fill="none" stroke="#69ffe5" stroke-width="4"/>
   <circle cx="301" cy="137" r="6" fill="url(#steel)" stroke="#142535" stroke-width="2"/>
   <g data-extra>
    <path d="${branch}" stroke="#350f19" stroke-width="10" fill="none"/>
    <path data-route="wrapper" data-hot d="${branch}" stroke="#ff534e" stroke-width="5" fill="none"/>
   </g>
   <circle data-signal r="5" fill="white" stroke="#113442" stroke-width="2"/>
   <g data-cut>
    <path d="M-13-13L13 13M-13 13L13-13" stroke="url(#steel)" stroke-width="6"/>
    <circle cx="14" cy="-14" r="7" stroke="#fbb647" stroke-width="4" fill="none"/>
    <circle cx="14" cy="14" r="7" stroke="#fbb647" stroke-width="4" fill="none"/>
   </g>
 </g>`;
}

export function handset() {
  return `<rect x="-61" y="-64" width="122" height="130" rx="20" fill="#0a1424" stroke="url(#edge)" stroke-width="4"/>
 <rect x="-54" y="-57" width="108" height="115" rx="15" fill="#232b40"/>
 <path d="M-14-51H14" stroke="#010815" stroke-width="7" stroke-linecap="round"/>
 <text y="-30" fill="#b8f8ff" font-size="13">Owner app</text>
 <text y="-12" fill="white" font-size="14" class="setting">Lock when I</text>
 <text y="6" fill="white" font-size="14" class="setting">walk away</text>
 <g transform="translate(0 28)">${control(true)}</g>
 <path d="M-21 52H21" stroke="#f8f8ef" stroke-width="3" stroke-linecap="round"/>`;
}

export function card() {
  const pins = [
    ['Name', 'Lock when I walk away'],
    ['State', 'Product sets on or off'],
    ['Change', 'One per action'],
    ['Inputs', 'Touch · knob · keys · reader'],
    ['Focus', 'Visible on the screen'],
  ];
  return `<g>
   ${pool(0, 98, 162, 19)}
   <path d="M-142-89H151V99H-139Z" fill="#090f24"/>
   <path d="M-148-97H146V82L135 94H-148Z" fill="var(--kraft)" stroke="#54392e" stroke-width="3"/>
   <rect x="-147" y="-96" width="290" height="188" fill="url(#grit)"/>
   <path d="M-41-88v-16H-15Q0-123 15-104H41V-88Z" fill="url(#steel)" stroke="#493c38" stroke-width="2"/>
   <text y="-65" font-size="17" fill="#34231c">Switch · Pinout</text>
   ${pins
     .map(
       ([pin, value], i) => `<g transform="translate(0 ${-38 + 29 * i})">
    <path d="M-130-19H130" stroke="#bc9461" stroke-width="1"/>
    <circle cx="-132" cy="-4" r="5" fill="#44322d" stroke="#fff1c5" stroke-width="2"/>
    <g data-pin-line>
     <text x="-92" font-size="14" fill="#593e31">${pin}</text>
     <text class="setting" x="40" font-size="14" fill="#231c20">${value}</text>
    </g>
   </g>`,
     )
     .join('')}
 </g>`;
}
