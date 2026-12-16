import { repeat } from './materials';
import { fan, screw, shadow } from './objects';
import { signal } from './hardware';

const fields = [
  'Ada Chen',
  'ada@example.com',
  '0491 570 006',
  'Passport · P2041873',
  'Card ending 0417',
  '16–19 December',
  'Room 413',
  'Nut allergy',
  'IP · 192.0.2.7',
];

export function drawer() {
  return `${shadow(0, 337, 138, 23)}
    <path d="M-108 333V62L-83 34H122V303L100 333Z" fill="#132e31" stroke="url(#gold)" stroke-width="4"/>
    ${repeat(3, (i) => `<rect x="${i * 3 - 96}" y="${48 - i * 9}" width="206" height="280" rx="9" fill="url(#bone)" stroke="#915331" stroke-width="2"/>`)}
    <path d="M-103 298V15H-74L-64 0H21L30 15H100V298Z" fill="#fff0cc" stroke="#733a21" stroke-width="2"/>
    <g fill="var(--personal)">
      <text y="46" font-size="22">Guest · 48212</text>
      <path d="M-94 57H91" stroke="#9d643e" stroke-dasharray="5 4"/>
      ${fields
        .map(
          (line, i) => `<g transform="translate(0 ${80 + 24 * i})">
        <path d="M-92 6H91" stroke="#d3a475"/>
        <text class="invoice-line" font-size="19">${line}</text>
      </g>`,
        )
        .join('')}
    </g>
    <rect x="-114" y="284" width="221" height="57" rx="6" fill="url(#panel)" stroke="url(#edge)" stroke-width="5"/>
    <path d="M-57 309h107v15H-57Z" fill="#241526"/>
    <rect x="-62" y="299" width="121" height="17" rx="8" fill="url(#gilt)"/>
    ${screw(-92, 311, 6)}${screw(86, 311, 6)}`;
}

// One overstuffed envelope. The top sheet folds down over the red gusset.
export function packet() {
  return `${shadow(0, 122, 143, 26)}
   <path d="M-123-84L-10-154L126-84V91H-123Z" fill="url(#bone)" stroke="#975427" stroke-width="3"/>
   <g data-gusset="" transform="translate(0 85) scale(1 .13) translate(0 -85)">
    <path d="M-124 83H123L136 72V107L120 120H-124Z" fill="#975227"/>
    ${repeat(4, (i) => `<path d="M-120 ${94 + i * 7}H119l14-12" fill="none" stroke="#fed082" stroke-width="4"/>`)}
   </g>
   <path d="M-123-84H122L136-94V73L121 88H-123Z" fill="url(#bone)" stroke="#b77741" stroke-width="3"/>
   <path d="M-123-83L0-1L122-83M-123 85L0-4L122 85" fill="none" stroke="#984822" stroke-width="3"/>
   <g data-evidence="" opacity="0">
    <path d="M-107 28V-105H109V28Z" fill="#fff7dd" stroke="#af6032" stroke-width="2"/>
    <g fill="var(--personal)" font-size="18">
      <text class="code" y="-78">/bookings/48212</text>
      <text class="invoice-line" y="-55" font-size="17">?email=ada@example.com</text>
      <path d="M-95-44H95" stroke="#bb7241" stroke-dasharray="5 4"/>
      <path d="M-95-31l7 7-7 7M-81-31l7 7-7 7" fill="none" stroke="#9f3125" stroke-width="4"/>
      <text x="9" y="-18" font-size="18">Request body</text>
      <text class="invoice-line" y="9" font-size="20">P2041873 · Nut allergy</text>
    </g>
    <g transform="translate(-101 33) rotate(-4)">
      <rect width="206" height="64" rx="4" fill="#101827"/>
      <path d="M4 6h200M4 58h200" stroke="#ffe9bf" stroke-width="5" stroke-dasharray="7 6"/>
      ${repeat(
        3,
        (i) => `<g transform="translate(${7 + i * 66} 13)">
        <rect width="59" height="39" fill="#fff4da"/>
        <circle cx="14" cy="12" r="6" fill="var(--personal)"/><path d="M5 29q9-22 18 0M27 11h25M27 19h${5 + i * 9}" stroke="var(--personal)" stroke-width="4"/>
        <path d="M${29 + i * 6} 20l5 16 4-6 7-1Z" fill="#bf3637"/>
      </g>`,
      )}
    </g>
   </g>
   <g data-message="">
    <path d="M-110-88L101-104L112 21L-101 36Z" fill="url(#amber)" stroke="#98512b" stroke-width="3"/>
    <g transform="rotate(-4)" fill="var(--personal)">
      <text y="-52" font-size="22">Booking 48212</text>
      <g font-size="21"><text class="note-script" y="-14">Can I check in late?</text></g>
      <path d="M-77 1H78" stroke="#995321"/>
    </g>
   </g>
   <g data-wax="" transform="translate(0 57)">${signal(true)}</g>`;
}

const teeth = repeat(22, () => 'l5 3 5-3');
export function report() {
  return `<path d="M-110-68H108V0H-110Z" fill="#fff8e3" stroke="#995325" stroke-width="2"/>
  <text y="-23" font-size="21" fill="var(--personal)">Error report</text>
  <path d="M-57-79H57V-59H-57Z" fill="url(#gold)" stroke="#7f491e" stroke-width="3"/>
  ${screw(-45, -69, 5)}${screw(45, -69, 5)}
  <path d="M-110 0${teeth}" fill="none" stroke="var(--bronze)" stroke-width="2"/>`;
}

export function slip() {
  return `<path d="M-110 0${teeth}V127H-110Z" fill="#fff7e6" stroke="#ab6238" stroke-width="2"/>
   ${repeat(22, (i) => `<circle cx="${i * 10 - 105}" cy="4" r="2.6" fill="#664537"/>`)}
   <g data-report="" fill="var(--personal)" font-size="20">
     <text class="code" y="36">/bookings/:id</text>
     <text class="invoice-line" y="63">Status 500</text>
     <text class="invoice-line" y="88">Release 7.8</text>
     <text class="invoice-line" y="113">Browser · Safari</text>
   </g>`;
}

export function cabinet() {
  return `<path d="M-103 5L-76-180H102L119-10Z" fill="url(#emerald)" stroke="url(#edge)" stroke-width="4"/>
   <g data-file="">
    <rect x="-103" y="-183" width="206" height="176" rx="5" fill="#ffefc7" stroke="#834521" stroke-width="2"/>
    <g fill="var(--personal)" font-size="20">
      ${[fields[0], fields[1], fields[2], fields[3], fields[7]].map((v, i) => `<text class="invoice-line" y="${-155 + i * 24}">${v}</text>`).join('')}
    </g>
   </g>
   <path d="M-113-39H109V24H-113Z" stroke="url(#gold)" stroke-width="5" fill="url(#panel)"/>
   <path d="M-46-11l87 .01" stroke="url(#gilt)" stroke-width="14" stroke-linecap="round"/>
   <path d="M-44 114H39M0 70V114" stroke="url(#gold)" stroke-width="14"/>
   <rect x="-115" y="18" width="230" height="83" rx="9" fill="#102236" stroke="url(#edge)" stroke-width="6"/>
   <text y="49" font-size="16" fill="#feca76">Tracker dashboard</text>
   <text class="invoice-line" y="79" font-size="21" fill="white">ada@example.com</text>
   <g data-mask=""><rect x="-99" y="54" width="198" height="36" rx="4" fill="#23604d"/>
     <text y="79" font-size="21" fill="white">••••••••••••</text></g>`;
}

export function box(i: number) {
  const color = ['url(#emerald)', '#224678', '#873444'][i];
  const [a, b] = [
    ['Error', 'tracker'],
    ['Product', 'analytics'],
    ['Triage', 'model'],
  ][i];
  return `${shadow(6, 88, 95, 17)}
  <path d="M-61 85V-38Q-55-100 15-96Q75-94 78-41V65L59 85Z" fill="url(#wood)" stroke="var(--etch)" stroke-width="4"/>
  <path d="M-66 83V-41A64 49 0 0 1 62-41V83Z" fill="${color}" stroke="url(#gold)" stroke-width="5"/>
  <path d="M-58 73V-42A56 39 0 0 1 54-42V73Z" fill="url(#brush)" stroke="#edba6a" stroke-width="2"/>
  ${fan(-2, -49, 0.85)}
  <rect x="-49" y="-43" width="94" height="23" rx="5" fill="#0b101b" stroke="url(#gilt)" stroke-width="4"/>
  <g fill="white" font-size="19"><text x="-2" y="17">${a}</text><text x="-2" y="41">${b}</text></g>
  <path d="M-72 80H67L78 69V82L67 93H-72Z" fill="url(#gilt)"/>${screw(-2, 59, 6)}
  <g data-arrived${i}="" opacity="${i === 2 ? 1 : 0}" transform="translate(-1 -38)">
    <ellipse rx="82" ry="55" fill="url(#light)"/>
    <path d="M-38-30H38V6H-38Z" fill="#fff5d2" stroke="#87411d" stroke-width="2"/>
    <path d="M-38-30L0-5L38-30" fill="none" stroke="#ab581b" stroke-width="3"/>
    ${i === 0 ? `<g data-outcome="" transform="translate(35 -24) scale(.84)">${signal(false)}</g>` : ''}
    <g data-lamp${i}="" transform="translate(35 -24) scale(.84)">${signal(true)}</g>
  </g>`;
}

export function shredder(i: number) {
  return `${shadow(0, 53, 104, 21)}
   <g data-bin${i}="">
     <path d="M-66-140H64V-16H-66Z" fill="#fff3ca" stroke="#a66227" stroke-width="3"/>
     <path d="M-51-126H47M-51-115H8M-53-54H47M-53-41H8" stroke="var(--personal)" stroke-width="4" stroke-dasharray="11 3"/>
     <g transform="rotate(-7 0 -87)">
       <path d="M-86-105H68L89-81L68-60H-86Z" fill="url(#amber)" stroke="#9b4719" stroke-width="3"/>
       <text x="-4" y="-77" font-size="20" fill="#341323">15 Jan · Day 30</text>${screw(70, -82, 5)}
     </g>
   </g>
   <path d="M-87-37L-62-57H98V7L75 28H-87Z" fill="#381c22" stroke="url(#gold)" stroke-width="4"/>
   <g data-shreds${i}="">
     ${repeat(12, (k) => `<path d="M${k * 10 - 59} 0q10 15 ${k - 8} ${56 + 17 * Math.sin(k * 3.8)}" stroke="url(#bone)" stroke-width="7" fill="none"/>`)}
   </g>
   <rect x="-89" y="-39" width="170" height="65" rx="6" fill="url(#emerald)" stroke="url(#gilt)" stroke-width="4"/>
   <rect x="-64" y="-29" width="118" height="34" rx="8" fill="#191822"/>
   <g data-knives${i}="">${repeat(10, (j) => `<path d="M${j * 11 - 60}-28l6 19 6-19" fill="url(#bone)"/>`)}</g>
   ${[-79, 68].map((x) => screw(x, -7, 8)).join('')}
   <path d="M-67 13l124 .01" stroke="url(#gilt)" stroke-width="6"/>`;
}
