import { drawing, repeat } from './materials';
import { fan, shadow, glass } from './objects';

const details = [
  'Ada Chen',
  'a•••@example.com',
  '+61 4•• ••• •••',
  'Passport · P•••873',
  'Card ending 0417',
  '16–19 Dec',
  'Room 413',
  'Nut allergy',
  'IP · 192.0.2.7',
];
const perforations = repeat(26, () => 'l5 3 5-3');

function card() {
  return `${shadow(132, 305, 175, 39)}
    <path d="M0 307V4H35L45-10H119L129 4H260V307Z" fill="#ffefcc" stroke="#7c3c26" stroke-width="2"/>
    <path d="M0 307h260M12 57H249" stroke="#976444" stroke-width="2" stroke-dasharray="6 5"/>
    ${fan(129, 27, 0.77)}
    <text x="130" y="49" font-size="21" fill="var(--personal)">Guest register</text>
    ${details
      .map(
        (line, i) => `<g transform="translate(130 ${80 + i * 26})">
      <path d="M-116 7H116" stroke="#cfac83"/>
      <text font-size="20" class="invoice-line" fill="var(--personal)">${line}</text></g>`,
      )
      .join('')}
    <path d="M0 307${perforations}" fill="#ffefcc" stroke="#ab754c" stroke-width="1"/>
    `;
}

function stub() {
  return `<path d="M0 0${perforations}V124H0Z" fill="#fff7df" stroke="#a0784f" stroke-width="2"/>
    ${repeat(26, (i) => `<circle cx="${i * 10 + 5}" cy="4" r="2" fill="#422525"/>`)}
    <g data-report="" fill="var(--personal)">
      <text x="130" y="29" font-size="19">Error report</text>
      <path d="M18 39H242" stroke="#9b7f68"/>
      <g font-size="21"><text class="code" x="130" y="64">/bookings/:id</text></g>
      <text x="130" y="89" class="invoice-line" font-size="20">500 · Release 7.8</text>
      <text x="130" y="112" class="invoice-line" font-size="20">Browser · Safari</text>
    </g>`;
}

function envelope(fat: boolean) {
  const depth = fat ? 22 : 4;
  return `${shadow(6, 22 + depth, 77, 14)}
   <path d="M-59-32L-46-41H70V${22 + depth}L57 ${31 + depth}H-59Z" fill="#ae693e" stroke="#583625" stroke-width="2"/>
   <path d="M-59 31H57L70 22V${22 + depth}L57 ${31 + depth}H-59Z" fill="#9a5a30"/>
   ${fat ? repeat(3, (i) => `<path d="M-56 ${36 + i * 6}H56l12-8" stroke="#ffe5af" stroke-width="3" fill="none"/>`) : ''}
   <path d="M-59-32H57V31H-59Z" fill="${fat ? 'url(#bone)' : '#fff8df'}" stroke="#874221" stroke-width="2"/>
   <path d="M-58 30L0-9L57 31" stroke="#b77548" stroke-width="2" fill="none"/>
   <path d="M-59-32L-47-41H69L57-32L0 9Z" fill="#ffefbc" stroke="#975529" stroke-width="2"/>
   <circle r="12" fill="${fat ? '#a12138' : '#14664e'}" stroke="url(#gold)" stroke-width="3"/>
   <path d="${fat ? 'M-5-5L5 5M-5 5L5-5' : 'M-6-2L-1 4L7-6'}" stroke="white" stroke-width="3" fill="none"/>`;
}

function chute(h: number) {
  return `<rect x="-50" width="100" height="${h}" rx="26" fill="url(#gold)" stroke="var(--etch)" stroke-width="4"/>
   <rect x="-33" y="58" width="66" height="${h - 80}" rx="18" fill="#122438" stroke="url(#edge)" stroke-width="5"/>
   <path d="M-25 74V${h - 48}M-40 10V${h - 42}" stroke="#fff8bd" stroke-width="4" opacity=".55"/>
   ${[28, h - 30]
     .map(
       (y) => `<g transform="translate(0 ${y})">
     <rect x="-62" y="-24" width="124" height="57" rx="9" fill="url(#gilt)" stroke="#6d361c" stroke-width="3"/>
     <rect x="-50" y="-9" width="100" height="25" rx="7" fill="var(--felt)" stroke="#9d632f" stroke-width="3"/>
   </g>`,
     )
     .join('')}`;
}

function vendor() {
  return `<g transform="translate(0 -119)">
    <path d="M-45 63H40V100H70V110H-70V100H-45Z" fill="url(#gold)"/>
    <rect x="-167" y="-82" width="334" height="168" rx="12" fill="#102135" stroke="url(#edge)" stroke-width="7"/>
    <text y="-34" fill="#ffe199" font-size="23">Vendor dashboard</text>
    <text y="16" fill="white" class="invoice-line" font-size="24">ada@example.com</text>
    <g data-mask=""><rect x="-132" y="-22" width="264" height="57" rx="8" fill="#246056"/>
      <text y="15" font-size="22" class="invoice-line" fill="white">•••••••••••••</text></g>
   </g>
   <g transform="translate(0 106)">
    <path d="M-152-61L-124-92H163L140-61V91H-152Z" fill="#112333" stroke="url(#gold)" stroke-width="4"/>
    <path d="M140-61L163-92V57L140 91Z" fill="#12413d"/>
    ${repeat(4, (i) => `<rect x="${-127 - i * 3}" y="${-85 + i * 9}" width="252" height="76" rx="4" fill="url(#bone)" stroke="#904a2c"/>`)}
    <g data-file=""><path d="M-127 9V-106H-90V-122H7V-106H113V9Z" fill="#fff1c9" stroke="#8e5123" stroke-width="2"/>
      <text x="-7" y="-61" font-size="22" class="invoice-line" fill="var(--personal)">ada@example.com</text>
      <text x="-7" y="-30" font-size="20" class="invoice-line" fill="var(--personal)">Nut allergy</text></g>
    <rect x="-152" y="-9" width="292" height="128" fill="url(#emerald)" stroke="url(#gold)" stroke-width="5"/>
    <text x="-6" y="37" fill="white" font-size="22">All nine fields</text>
    <path d="M-64 76H56" stroke="url(#gilt)" stroke-width="20" stroke-linecap="round"/>
   </g>`;
}

function shredder() {
  return `<g data-shreds="">
   ${repeat(12, (i) => `<path d="M${i * 14 - 84} 0l${i - 6} ${58 + 16 * Math.sin(i * 3.8)}" stroke="url(#bone)" stroke-width="10"/>`)}
   </g>
   <path d="M-110 0V-71L-88-91H110V-19L91 0Z" fill="#123538"/>
   <path d="M-110-71L-88-91H110L91-71Z" fill="url(#gold)"/>
   <rect x="-111" y="-73" width="203" height="79" rx="6" fill="url(#emerald)" stroke="url(#gold)" stroke-width="5"/>
   <text x="-8" y="-40" fill="white" font-size="21">Day 30</text>
   <path d="M-92-18H78" stroke="#0e1520" stroke-width="16"/>
   <path d="M-92-18H78" stroke="url(#gilt)" stroke-dasharray="5 6" stroke-width="12"/>`;
}

export function mail(small: boolean) {
  const [w, h] = small ? [370, 596] : [1020, 550];
  const [x, y, k] = small ? [14, 31, 0.84] : [62, 42, 1.09];

  const [cx, cy, ck] = small ? [304, 32, 0.86] : [850, 40, 1.48];
  const drop = small ? 'M304 59V389Q303 447 120 494' : 'M850 84V357Q849 427 689 434';
  const [vx, vy] = small ? [185, 267] : [707, 257];
  return drawing(
    small ? 'mp' : 'ml',
    `
   <rect width="${w}" height="${h}" fill="url(#panel)"/>
   ${small ? '' : glass(422, 35, 266, 304)}
   <rect width="${w}" height="${h}" fill="url(#depth)"/>
   <rect y="${h - 130}" width="${w}" height="159" fill="url(#chips)" stroke="url(#gilt)" stroke-width="12"/>
   <g data-mailbox="">
    <g transform="translate(${cx} ${cy}) scale(${ck})">${chute(small ? 439 : 229)}</g>
    <g transform="translate(${small ? '175 511' : '749 469'})">
      ${shadow(2, 48, 192, 27)}
      <path d="M-159 13L-119-40H172L150 52H-159Z" fill="#39232a" stroke="url(#gold)" stroke-width="5"/>
      <rect x="-162" y="33" width="315" height="43" rx="5" fill="url(#emerald)" stroke="url(#gold)" stroke-width="5"/>
      <text data-tracker="" y="62" font-size="21" fill="white">Error tracker</text>
      <text data-model="" y="62" font-size="21" fill="white">Triage model</text>
    </g>
   </g>
   <g transform="translate(${x} ${y}) scale(${k})">
     ${card()}
     <path data-feed="" d="M0 335Q${small ? '140 446 343 35' : '527 311 722 36'}" fill="none"/><g data-stub="">${stub()}</g>
     <path data-tear="" d="M0 307${perforations}" fill="none" stroke="#f7c55c" stroke-width="5" pathLength="1" stroke-dasharray="1"/>
     <g data-retain="">
       <rect x="3" y="324" width="254" height="79" rx="8" fill="url(#emerald)" stroke="url(#edge)" stroke-width="4"/>
       <text x="130" y="356" fill="white" font-size="21">Booking records</text>
       <text x="130" y="382" fill="white" font-size="18">Legal retention</text>
     </g>
   </g>
   <g data-capture="" transform="translate(${small ? '132 364' : '560 266'}) scale(${small ? 0.88 : 1.17})">
    <path d="M-127-78H127V80H-127Z" fill="url(#emerald)" stroke="url(#gold)" stroke-width="5"/>
    <g font-size="17" fill="white">
      <text class="code" y="-42">/bookings/48211</text>
      <text class="code" y="-18">?email=…</text>
      <path d="M-111 0H111" stroke="url(#gold)" stroke-width="3"/>
      <text y="30" font-size="19">Body in breadcrumb</text>
      <text y="58" font-size="19">Unmasked replay</text>
    </g>
   </g>
   <path data-drop="" fill="none" d="${drop}"/>
   ${repeat(3, (i) => `<g data-fat${i}=""><g transform="scale(${small ? 0.72 : 1})">${envelope(true)}</g></g>`)}
   <g data-vendor="">
     <rect width="${w}" height="${h}" fill="url(#panel)" />
     <rect width="${w}" height="${h}" fill="url(#depth)"/>
     <rect y="${h - 123}" width="${w}" height="135" fill="url(#chips)"/>
     ${small ? '' : `<g transform="translate(77 86) rotate(-6)">${card()}</g>`}
     <g transform="translate(${vx} ${vy}) scale(${small ? 1 : 1.16})">${vendor()}</g>
   </g>
   <g data-thin=""><g transform="scale(${small ? 0.8 : 1.12})">${envelope(false)}</g></g>
   <g data-expire="">
     ${
       small
         ? `<g transform="translate(299 180)">
       <rect x="-57" y="-106" width="114" height="206" rx="6" stroke="url(#gold)" stroke-width="5" fill="url(#emerald)"/>
       ${fan(0, -48, 1)}
       <text y="-10" fill="white" font-size="17">Booking</text><text y="18" fill="white" font-size="17">Legal</text><text y="42" fill="white" font-size="16">retention</text>
     </g>`
         : ''
     }
     <g transform="translate(${small ? '186 453' : '680 285'}) scale(${small ? 0.78 : 1.36})">
       ${repeat(
         2,
         (i) => `<g transform="translate(${i * 225 - 112} 0)">
         <rect x="-102" y="-172" width="189" height="46" rx="7" fill="#142438" stroke="url(#gold)" stroke-width="4"/>
         <text x="-9" y="-141" font-size="21" fill="white">${i ? 'Vendor' : 'Hotel'} · Errors</text>
         <g data-bin${i}="">${envelope(false)}</g>
         <g data-machine${i}="">${shredder().replace('data-shreds', 'data-shreds' + i)}</g>
       </g>`,
       )}
     </g>
   </g>
   <g data-message=""><g transform="translate(${small ? '128 382' : '555 224'}) scale(${small ? 0.83 : 1.18})">
     <rect x="-126" y="-91" width="252" height="180" rx="10" fill="#fff4d3" stroke="url(#gold)" stroke-width="5"/>
     <g fill="var(--personal)" font-size="21">
       <text y="-54">Triage · 48212</text><path d="M-110-34H110" stroke="#995335" stroke-dasharray="5 4"/>
       <text y="3" class="invoice-line">“Can I check in late?”</text>
       <text y="57" font-size="19">Delete after 1 day</text>
     </g>
   </g></g>`,
  );
}
