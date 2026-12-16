import { drawing, repeat, gradient, slant, down } from './materials';
import { workshop, pool } from './objects';
import { amber, blue } from './palette';
import { finishes } from './cars';

function panel() {
  const shell = 'M18 106L337 80L310 271Q307 297 282 297H66Q37 297 34 266Z';
  const edges = [
    ['reset', 38, 6, '#cf905a', 71],
    ['ds', 15, 23, '#204ba4', 131],
    ['brand', 4, 11, '#12604d', 204],
    ['app', 0, 4, '#64fbe6', 277],
  ] as const;
  return `<defs>
    ${gradient('lustre', ['#ffffff70', '#ffffff00', '#ffffff35', '#0c092255'], down)}
    ${gradient('glass-door', ['#aeedff', '#457492', '#18263b', '#0e1726'], slant)}
    <clipPath id="skin"><path d="${shell}"/></clipPath>
    <clipPath id="spray"><rect data-spray width="360" height="310"/></clipPath>
    <clipPath id="scrape"><rect data-scrape width="360" height="310"/></clipPath>
    <clipPath id="peel"><rect data-peel width="360" height="310"/></clipPath>
  </defs>
  ${pool(173, 307, 185, 17)}
  <path d="M23 117Q56 40 145 20Q195 6 337 15L348 20L345 173L311 303L295 311H57L32 286Z" fill="#101824" stroke="#081023" stroke-width="4"/>
  <path d="M22 112Q60 25 159 18Q221 9 336 14L331 104Z" fill="url(#glass-door)" stroke="url(#steel)" stroke-width="6"/>
  <path d="M44 96Q95 4 325 23L321 77Z" fill="url(#glass-door)" stroke="#162132" stroke-width="7"/>
  <path d="M116 44L152 32L99 91L64 94ZM203 27L251 25L203 85L158 88ZM261 24H280L233 81H220" fill="#e5faff" opacity=".32"/>
  <path d="M63 85Q105 14 318 23" stroke="#ddfafb" fill="none" stroke-width="2"/>
  <path d="M24 112L334 82M311 20L310 86" stroke="#0b1422" stroke-width="13"/>
  <path d="M26 113L333 84" stroke="url(#edge)" stroke-width="5"/>
  <path d="M338 81l10-10-3 98-16 15Z" fill="#151833"/>
  <path d="${shell}" fill="url(#vantry)"/>
  <g clip-path="url(#skin)">
    <g clip-path="url(#spray)">
      <rect data-enamel width="350" height="301" fill="url(#nivrelle)"/>
      <rect data-wet width="350" height="301" fill="url(#nivrelle)" clip-path="url(#peel)"/>
      <path data-base d="M15 151L345 104V301H15Z" fill="url(#vantry)" visibility="hidden"/>
    </g>
    <path d="M0 141L360 103L311 128L15 157Z" fill="url(#lustre)"/>
    <path d="M10 143L348 104M9 112L338 85" stroke="#e6fffb" stroke-width="2" opacity=".66"/>
    <rect width="350" height="301" fill="url(#grit)"/>
  </g>
  <path d="M46 103L23 93Q-7 91 3 75Q9 68 37 70L57 78L53 94L65 104Z" fill="url(#rubber)" stroke="#0a1921" stroke-width="2"/>
  <path d="M2 83Q-2 69 29 70L47 74L41 80Z" fill="url(#steel)"/>
  <ellipse cx="275" cy="111" rx="35" ry="10" fill="#13121d" opacity=".72" transform="rotate(-6 275 111)"/>
  <path d="M246 110l62-7-5 10-55 5Z" fill="url(#steel)" stroke="#132134" stroke-width="2"/>
  <path d="M248 110l55-6" stroke="#fff" stroke-width="2"/>
  <path d="M35 260L314 231L307 276L51 292Z" fill="url(#lustre)"/>
  <path d="M38 264L310 236" stroke="#ffffff75" stroke-width="2"/>
  <g data-layers>
    <path d="M26 224L327 169L312 301L295 311H57L32 286Z" fill="url(#rubber)" stroke="url(#edge)" stroke-width="3"/>
    <path d="M26 224L327 169L312 301L295 311H57L32 286Z" fill="url(#brush)"/>
    <path d="M29 268L323 214" stroke="url(#steel)" stroke-width="8"/>
   ${edges
     .map(([name, y, h, colour, x], i) => {
       const left = 26 + y / 9,
         right = 327 - y / 9;
       const edge = 224 - ((x - 59) * 55) / 301 + y + h / 2;
       return `<g data-coat>
        <path d="M${left} ${224 + y}L${right} ${169 + y}l-${h / 9} ${h}L${left + h / 9} ${224 + y + h}Z" fill="${colour}" ${i === 2 ? 'data-brand-paint' : ''} stroke="#0d1825" stroke-width=".7"/>
        <path d="M${left} ${225 + y}L${right} ${170 + y}" stroke="#fff" opacity=".52"/>
        <path d="M${right} ${169 + y}l15-9v${h}l-${15 + h / 9} 9Z" fill="${colour}"/>
       </g>
       <g data-layer>
         <path d="M${x - 33} ${edge}l9 18L${x} ${277 - i * 6}" stroke="#fff5c3" stroke-width="1.6" fill="none"/>
         <circle cx="${x - 33}" cy="${edge}" r="3" fill="#fff5c3" stroke="#13233b"/>
         <text x="${x} " y="${294 - i * 6}" fill="#fff" font-size="15" class="code">${name}</text>
       </g>`;
     })
     .join('')}
  </g>
  <text x="163" y="165" data-token font-size="16" class="code" fill="#fff" stroke="#102036" stroke-width="5" paint-order="stroke">--ds-switch-on</text>
  <g data-beads visibility="hidden">
   ${repeat(8, () => `<g data-bead><path d="M0-14Q1-8 7-2A8 8 0 1 1-7-2Z" fill="url(#oriel)" stroke="#581235"/><path d="M-3-2l-1 4" stroke="#fff2ec" stroke-width="2.5" stroke-linecap="round"/></g>`)}
  </g>
  <g data-score visibility="hidden" fill="white" stroke="#0c1b3e" stroke-width="5" paint-order="stroke">
    <text x="150" y="197" font-size="17">Oriel</text><text x="234" y="197" font-size="20">2 ✕</text>
    <text x="150" y="229" font-size="17">Checked</text><text x="234" y="229" font-size="20">3 ✓</text>
  </g>
  <g clip-path="url(#scrape)" data-spill visibility="hidden">
    <path d="M22 142L331 119V173L28 177Z" fill="url(#oriel)"/>
    <g data-drip>
     <path d="M27 158H331L327 192Q325 197 315 196Q303 198 304 224V244Q295 261 289 243V215Q286 192 274 195Q265 198 267 217Q261 236 252 219Q250 189 229 198Q140 212 102 191Q83 187 81 225V260Q72 280 64 259L63 214Q60 200 49 218Q35 230 36 196Z" fill="var(--oriel)" stroke="#451437" stroke-width="2"/>
     <path d="M40 187Q57 177 66 195L69 250M294 207V238M256 203V214" fill="none" stroke="#ffbbdc" stroke-width="3" stroke-linecap="round"/>
    </g>
    <text x="172" y="173" font-size="18" fill="white" class="code" stroke="#571539" stroke-width="4" paint-order="stroke">!important</text>
  </g>
  <g data-tool visibility="hidden">
   <path d="M-5 91L-19 272L-74 209L-65 151Z" fill="url(#edge)" stroke="#1b2335" stroke-width="2"/>
   <path d="M-8 107L-22 266" stroke="#fff" stroke-width="4"/>
   <path d="M-48 182l-90-15" stroke="#171523" stroke-width="20"/><path d="M-48 177l-90-15" stroke="var(--signal)" stroke-width="12"/>
   <path d="M-2 146Q-24 166-15 209L-22 241" fill="none" stroke="var(--oriel)" stroke-width="11"/>
  </g>
  <g data-jet visibility="hidden">
   <path d="M0-60V18" stroke="#152134" stroke-width="13"/>
   <path d="M-14-12H14V36L8 45H-8L-14 36Z" fill="url(#steel)" stroke="#1c2431" stroke-width="2"/>
   <path d="M-16 10H16V28H-16Z" fill="url(#enamel)"/>
   <path d="M-5 44H5L48 161H-51Z" fill="var(--oriel)" opacity=".53"/>
   ${repeat(26, (i) => `<circle cx="${Math.sin(i) * i * 1.45}" cy="${56 + i * 3.7}" r="1.7" fill="#ffd4ec"/>`)}
  </g>`;
}

function monitor(small: boolean) {
  const h = small ? 169 : 323;
  return `<g data-monitor data-brand="nivrelle" data-rule="token" style="--base-on:${blue}" transform="translate(${small ? '190 328' : '856 62'}) scale(${small ? 1 : 1.14})">
 ${pool(0, h + 22, 175, 16)}
 <path d="M-35 ${h}v19H-88l-12 8H100L87 ${h + 19}H35V${h}" fill="url(#steel)" stroke="#121825" stroke-width="3"/>
 <rect x="-175" width="350" height="${h}" rx="14" fill="url(#rubber)" stroke="url(#edge)" stroke-width="6"/>
 <rect x="-162" y="12" width="324" height="${h - 26}" rx="6" fill="#15191f"/>
 <path d="M-159 15H159L143 26H-159" fill="#bde9ff" opacity=".14"/>
 <text x="-67" y="39" font-size="${small ? 16 : 20}" fill="white" data-product>Owner portal</text>
 <text x="91" y="39" font-size="${small ? 16 : 20}" fill="#b2ffe9" data-brand-name>Nivrelle</text>
 <path d="M-142 49H142" stroke="url(#edge)"/>
 ${['On', 'Off', 'Disabled']
   .map(
     (
       name,
       i,
     ) => `<g class="ds-switch" data-state="${i ? 'unchecked' : 'checked'}" ${i === 2 ? 'data-disabled' : ''} transform="translate(${small ? (i - 1) * 99 : 51} ${small ? 97 : 103 + i * 74})">
   ${i === 0 ? `<rect data-target x="-42" y="-20" width="84" height="40" fill="none" rx="9" stroke="${amber}" stroke-width="3"/>` : ''}
   <rect class="ds-switch__track" x="-32" y="-15" width="64" height="30" rx="15" fill="${i ? '#727984' : '#12604d'}"/>
   <circle cx="${i ? -16 : 16}" r="11" fill="#fff"/>
   ${i === 2 ? '<path d="M6-2v-3a5 5 0 0 1 10 0v3M4-2H18V8H4Z" stroke="white" stroke-width="2" fill="none"/>' : ''}
   <text x="${small ? 0 : -139}" y="${small ? 46 : 7}" font-size="${small ? 14 : 20}" fill="#fff">${name}</text>
 </g>`,
   )
   .join('')}
 <g data-size visibility="hidden" transform="translate(${small ? '-99 97' : '51 103'})" fill="#c2fcf7">
   <path data-measure d="M-48-27H48V27H-48Z" fill="none" stroke="#62f9e2" stroke-dasharray="4 3" stroke-width="2"/>
   <text data-pixels x="${small ? 0 : 80}" y="${small ? -32 : 7}" font-size="15">48 px</text>
 </g>
 </g>`;
}
export function booth(small: boolean) {
  return drawing(
    small ? 'booth-p' : 'booth-w',
    finishes +
      workshop(small) +
      `<g transform="translate(${small ? '15 8' : '29 5'}) scale(${small ? 1 : 1.635})">${panel()}</g>${monitor(small)}`,
  );
}
