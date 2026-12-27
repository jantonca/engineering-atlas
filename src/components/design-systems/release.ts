import { drawing, repeat } from './materials';
import { line, station } from './line';
import { modulePart, pool } from './objects';
import { driver } from './cars';
import { observationDays, teams } from './night';

function bench(small: boolean, upper: boolean) {
  return small ? `translate(298 ${upper ? 134 : 391})` : `translate(${upper ? 293 : 782} 387)`;
}
function housing() {
  return `${pool(0, 106, 103, 15)}
 <path d="M-73-100l9-9H75l4 8V96l-9 12H-73Z" fill="url(#steel)" stroke="#172236" stroke-width="3"/>
 <rect x="-73" y="-100" width="143" height="208" rx="9" fill="url(#rubber)" stroke="url(#edge)" stroke-width="3"/>
 <rect x="-67" y="-94" width="132" height="195" rx="5" fill="url(#brush)"/>
 ${repeat(4, (i) => `<use href="#bolt" x="${i % 2 ? 60 : -63}" y="${i < 2 ? -89 : 97}"/>`)}`;
}
function replay(small: boolean) {
  return `<g data-replay visibility="hidden">
  <path d="${small ? 'M298 232V298' : 'M369 387H712'}" stroke="#111c2c" stroke-width="18"/>
  <path d="${small ? 'M298 232V298' : 'M369 387H712'}" stroke="#8bffed" stroke-width="4" stroke-dasharray="8 5"/>
  <g transform="${bench(small, false)}">
  ${housing()}
  <text y="-64" font-size="16">Arc wrapper</text>
  <text data-read y="-32" class="code" font-size="14">true.checked</text>
  <text data-missing y="-6" class="code" font-size="15" fill="#ffac96">undefined</text>
  <g transform="translate(0 49)">
    <path data-bolt d="M-17-5V-22a17 17 0 0 1 34 0v17" fill="none" stroke="url(#steel)" stroke-width="9"/>
    <path d="M-28-8H28V28H-28Z" fill="#ffc759" stroke="#482332" stroke-width="3"/>
    <path d="M0 4V18" stroke="#162037" stroke-width="6"/>
    <text data-off x="45" y="16" font-size="23" fill="#ff8778">✕</text>
  </g></g>
  ${repeat(2, (i) => {
    const x = small ? 298 : 210 + i * 250,
      y = small ? 64 + i * 132 : 357;
    const w = small ? 146 : 202;
    return `<g transform="translate(${x} ${y})">
    <rect x="${-w / 2}" y="-53" width="${w}" height="92" rx="7" fill="url(#rubber)" stroke="url(#edge)" stroke-width="4"/>
    <text x="-17" y="-28" font-size="16" class="code">${i ? '3.3.0' : '3.2'}</text>
    <text x="39" y="-28" fill="#76ffbe" font-size="19">✓</text>
    <g transform="translate(4 7) scale(1.18)">${modulePart()}</g></g>
    <g data-message><path d="M-72-23h135l9 8v38H-72Z" fill="${i ? '#672747' : '#005550'}" stroke="#f2faec" stroke-width="2"/>
     <text class="code" y="5" font-size="13" ${i ? '' : 'textLength="114" lengthAdjust="spacingAndGlyphs"'}>${i ? 'true' : '{ checked: true }'}</text></g>`;
  })}
  <g data-patch transform="translate(${small ? '296 260' : '523 469'})">
   <path d="M-68-24H56L68-12V24H-68Z" fill="#043e3b" stroke="#70ffdf" stroke-width="2"/>
   <text font-size="17" class="code" y="6">3.3.1 ✓</text>
  </g>
 </g>`;
}

function inventory(small: boolean) {
  return `<g data-inventory visibility="hidden">
 <g transform="${bench(small, true)}">
  ${housing()}
  ${repeat(
    2,
    (i) => `<g transform="translate(0 ${i ? 51 : -42})">
   <circle r="45" fill="url(#steel)" stroke="#0b1824" stroke-width="2"/>
   <circle r="39" fill="#081626"/><path d="M-37-6Q0-29 37-6A38 38 0 0 0-37-6" fill="#9bdcf6" opacity=".17"/>
   <text data-total y="3" font-size="29" fill="${i ? '#ffd264' : '#83d3ff'}"></text>
   <text y="21" font-size="13">${i ? 'Wrapper' : 'Direct'}</text>
  </g>`,
  )}
 </g>
 <g transform="${bench(small, false)}">
  <path d="M0-112V74H-43M0 74H47" stroke="url(#steel)" stroke-width="11" fill="none"/>
  <g transform="scale(1.6)">${modulePart()}</g>
  <g transform="translate(-37 95) scale(1.17)">${driver()}</g>
 </g>
 <g data-search>
  <path d="${small ? 'M-9 8l-71-42V35L-9 17' : 'M-14-12L-52-92H52L14-12'}" fill="#fff3ad" opacity=".44"/>
  <circle r="20" fill="url(#steel)" stroke="#152637" stroke-width="3"/>
  <circle r="15" fill="#ffdf85"/><circle r="11" fill="#fffedc"/>
 </g></g>`;
}
function pins(small: boolean) {
  return `<g data-module>
 <g transform="${bench(small, true)}">
  ${housing()}
  <rect x="-65" y="-93" width="126" height="72" fill="url(#enamel)" rx="7"/>
  <text class="code" data-version y="-70" font-size="16">4.0.0</text>
  <g transform="translate(0 -38)">${modulePart()}</g>
  ${repeat(
    2,
    (i) => `<g ${i ? '' : 'data-old visibility="hidden"'} transform="translate(0 ${i ? 65 : 5})">
   <path d="M-51-22V-4H51V-22" stroke="#0b1423" stroke-width="7" fill="none"/>
   <path d="M-56-20H54" stroke="url(#edge)" stroke-width="5"/>
   <path d="M0-16V-2" stroke="${i ? '#72ffe4' : '#ffd570'}" stroke-width="11"/>
   <text y="17" font-size="13" class="code" ${i ? 'textLength="114" lengthAdjust="spacingAndGlyphs"' : ''} fill="${i ? '#a5ffdb' : '#ffd78b'}">${i ? 'onCheckedChange' : 'onChange'}</text>
  </g>`,
  )}
  <text y="21" data-retired fill="#b1ffde" font-size="14">0 calls · ${observationDays} days</text>
 </g>
 </g>`;
}

function jig(small: boolean) {
  // Both views index the same teeth. The first four sockets need a hand tool.
  const start = station(small, 4);
  const pitch = small ? 24.35 : 50;
  const length = pitch * 15;
  const attach = small ? `translate(143 ${start.y}) rotate(90) scale(1 -1)` : `translate(${start.x} 202)`;
  return `<g data-jig visibility="hidden">
  <g transform="${attach}">
    <g data-press>
      ${repeat(
        16,
        (i) => `<g transform="translate(${pitch * i} 0)">
        <path d="M-8-3V-38H8V-3Z" stroke="#132137" stroke-width="2" fill="url(#steel)"/>
        <path d="M-4-37v-11h8v11" fill="#ffbd55" stroke="#401e14" stroke-width="1.4"/>
        <path d="M-10-29H10V-19H-10Z" fill="url(#enamel)" stroke="#0a1725"/>
        <path d="M-5-36V-30" stroke="#fff" stroke-width="2"/>
      </g>`,
      )}
      <path d="M-13-13l8-8H${length + 12}V7l-8 8H-13Z" fill="url(#edge)" stroke="#111728" stroke-width="3"/>
      <rect x="-13" y="-13" width="${length + 20}" height="30" fill="url(#enamel)" stroke="#102438" stroke-width="2"/>
      <path d="M-10 9H${length + 5}" stroke="url(#hazard)" stroke-width="7"/>
      ${repeat(16, (i) => `<use href="#bolt" x="${pitch * i}" y="-4"/>`)}
    </g>
    ${[12, length - 12]
      .map(
        (x) => `<g transform="translate(${x} 31)">
     <path d="M-7-19H7V31H-7Z" stroke="#0b1525" stroke-width="2" fill="url(#steel)"/>
     <path d="M-14-4H14V17H-14Z" fill="url(#rubber)" stroke="url(#edge)" stroke-width="2"/>
     <use href="#bolt" y="6"/></g>`,
      )
      .join('')}
  </g>
  <g transform="translate(${small ? '297 384' : '670 390'})">
    ${pool(0, 64, 83, 16)}
    <circle r="69" fill="url(#steel)" stroke="#0c1927" stroke-width="4"/>
    <circle r="60" fill="#132237" stroke="#b7c4cb" stroke-width="2"/>
    <path d="M-49 0A49 49 0 0 1 49 0" stroke="#a3fff1" stroke-width="6" stroke-dasharray="3 6" fill="none"/>
    <path data-needle d="M-4 0L0-42L4 0Z" fill="#ff944a"/>
    <circle r="6" fill="url(#steel)"/>
    <text data-fixed y="27" font-size="16">16 direct</text>
    <text data-manual y="43" font-size="13"></text>
  </g>
  <g data-lead><g transform="scale(.86)">${driver()}</g>
   ${
     small
       ? `<path d="M-5-42l-18 13h-9" stroke="#ffc675" stroke-width="7" fill="none"/>
   <path d="M-31-29l-18 4h-33v-9h-10" fill="none" stroke="#183148" stroke-width="6"/>
   <path d="M-31-30l-18 4h-33v-9h-10" fill="none" stroke="#e9eff4" stroke-width="3"/>
   <path d="M-33-29l-15 3" stroke="#ffae58" stroke-width="9"/>`
       : `<path d="M-6-41l-16-8-6-14"  stroke="#ffc675" stroke-width="7" fill="none"/>
   <path d="M-28-58v-19" stroke="#dfeefa" stroke-width="4"/>`
   }
  </g>
  </g>`;
}
function logbook(small: boolean) {
  return `<g data-book transform="${bench(small, false)}">
 ${housing()}
 <defs><clipPath id="well"><rect x="-65" y="-92" width="128" height="184"/></clipPath></defs>
 <g clip-path="url(#well)">
 <g data-pilot visibility="hidden">
   <text y="-65" font-size="17">Portal pilot</text>
   <path d="M-61-50H61V77H-61Z" fill="#0b1824"/>
   ${['Pointer', 'Keyboard', '1 save', 'Reopen On'].map((t, i) => `<text y="${-22 + 27 * i}" font-size="15" fill="#a8ffd9" data-proof>${t} ✓</text>`).join('')}
  </g>
 <g data-record>
   <defs><clipPath id="drum"><rect x="-23" y="-89" width="46" height="37"/></clipPath></defs>
   <path d="M-58-86H56V-52H-58Z" fill="#091728"/>
   <g transform="translate(-34 0)" clip-path="url(#drum)"><g data-drum>${repeat(teams.length + 1, (i) => `<text y="${-60 - i * 40}" font-size="26" fill="#adffdb">${i}</text>`)}</g></g>
   <text x="18" y="-64" font-size="14">Old calls</text>
   <text data-days y="-31" font-size="18">${observationDays} days</text>
   <g data-checks>
     <rect x="-58" y="-23" width="116" height="46" rx="5" fill="#091728" stroke="url(#edge)" stroke-width="2"/>
     <path d="M-41-6l6 6M-40-10a5 5 0 1 1-10 0a5 5 0 1 1 10 0" stroke="#b9dfff" stroke-width="2.5" fill="none"/>
     <text x="10" y="-4" font-size="13">0 references</text>
     <circle cx="-43" cy="10" r="9" stroke="url(#steel)" stroke-width="2" fill="#354151"/>
     <g data-passed transform="translate(-43 10)">
       <circle r="8" fill="#68ffbf"/><path d="M-5 0l4 4 6-8" stroke="#102230" stroke-width="2.5" fill="none"/>
     </g>
     <text data-builds x="10" y="16" font-size="15" fill="#adffdb">${teams.length} builds</text>
   </g>
   <g data-note>
    <path d="M-61 29H45L58 41V88H-61Z" fill="var(--kraft)" stroke="#382e2a"/>
    <path d="M46 30V42H58" fill="#ae7442"/>
    <g fill="#342c2b" font-size="14"><text y="46">Migration</text><text y="63">3.x security</text><text y="80">6 months</text></g>
   </g>
 </g>
 </g></g>`;
}
export function release(small: boolean) {
  return drawing(
    'release-' + (small ? 'p' : 'w'),
    line(small) +
      `<g fill="#fff">
 ${replay(small)}${inventory(small)}${pins(small)}${jig(small)}${logbook(small)}
 <g data-load visibility="hidden">${modulePart()}</g></g>`,
  );
}
