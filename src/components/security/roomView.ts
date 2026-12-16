import { drawing } from './materials';
import { card, fan, felt, glass, hand, shadow, screw } from './objects';
import { door } from './hall';
import { lock, signal } from './hardware';

function frontDesk() {
  return `<g data-desk="">
  ${glass(9, 29, 382, 245)}
  <path d="M4 16H395V275H330Q369 169 344 33H54Q33 167 70 275H4Z" fill="#79283a"/>
  <path d="M4 25H396M0 166L57 157M343 157L400 166" stroke="url(#gold)" stroke-width="11"/>
  <circle cx="210" cy="130" r="246" fill="url(#light)"/>
  <g transform="translate(49 55)">${felt(294, 198, 11)}
   <text x="147" y="53" font-size="21" fill="#ffd592">The Kestrel</text>
   <path d="M48 65H246" stroke="url(#edge)" stroke-width="2"/>
   <text data-board-note="" class="invoice-line" x="147" y="113" font-size="28" fill="white">Welcome</text>
   <g data-ornament="" transform="translate(147 163)">${fan(0, 0, 1.26)}</g>
   <g data-wind="" opacity="0" transform="translate(152 154)">${hand()}</g>
  </g>
  ${shadow(207, 403, 162, 27)}
  <path d="M44 304L65 281H333L355 304V389L307 416H95L44 391Z" fill="#2f1b26" stroke="url(#gold)" stroke-width="6"/>
  <g data-token="" opacity="0">
    <g transform="translate(194 299) rotate(-8) scale(2.05)">${card()}</g>
  </g>
  <path d="M39 308Q188 335 359 308V389L312 415H88L39 389Z" fill="url(#emerald)" stroke="url(#edge)" stroke-width="5"/>
  <path d="M49 322Q192 344 348 322V383L307 405H91L50 383Z" fill="none" stroke="#ffd17d" stroke-width="2" stroke-dasharray="5 4"/>
  ${screw(58, 338, 7)}${screw(340, 338, 7)}
  <text x="200" y="376" font-size="25" fill="white">Pocket</text>
</g>`;
}

function corridor() {
  return `<g data-corridor="" opacity="0">
  <path d="M0 380L53 323H256L400 450H0Z" fill="#802138" stroke="url(#gold)" stroke-width="6"/>
  <g transform="translate(39 90)">
    ${door(false, guestList())}

  </g>
  <rect x="63" y="12" width="180" height="42" rx="19" fill="url(#emerald)" stroke="url(#gold)" stroke-width="5"/>
  <text x="152" y="42" data-plaque="" font-size="27" fill="#fff5cd">413</text>
  <g transform="translate(337 180) scale(.92)">
    ${lock()}
    <g transform="translate(0 -30)">
      <g data-green="">${signal(true)}</g>
      <g data-red="">${signal(false)}</g>
    </g>
  </g>
  <g data-pass="">
    <g transform="translate(326 235) rotate(9) scale(1.68)">${card()}</g>
    <path d="M326 269Q370 301 302 334" fill="none" stroke="url(#gold)" stroke-width="5"/>
    <g transform="translate(298 343) rotate(-8)">
      <path d="M-76-27H61L80 0L61 27H-76Z" fill="url(#bone)" stroke="#713623" stroke-width="3"/>
      ${screw(60, 0, 6)}
      <text x="-7" y="8" font-size="21" fill="#261b24">60 minutes</text>
    </g>
  </g>
</g>`;
}

export const roomView = drawing(
  'pocket',
  `
  <rect width="400" height="450" fill="url(#panel)"/>
  <rect y="253" width="400" height="197" fill="url(#chips)" stroke="url(#gilt)" stroke-width="8"/>
  <rect width="400" height="450" fill="url(#depth)"/>
  ${frontDesk()}${corridor()}
`,
);

function guestList() {
  return `    <g data-office="">
      <rect width="225" height="270" fill="url(#wood)" stroke="url(#gold)" stroke-width="14"/>
      <path d="M13 214L56 22H205L220 230Z" fill="var(--shade)"/>
      <g transform="translate(110 121) rotate(-4)">
       ${shadow(6, 96, 108, 24)}
       <path d="M-95-86H95V101H-95Z" stroke="#873e1c" stroke-width="4" fill="url(#bone)"/>
       <path d="M-82-21H82M-82 78H82" stroke="#784f39" stroke-width="2"/>
       <g fill="var(--personal)" font-size="21">
         <text y="-38">Guest list</text>
         <text y="13" class="invoice-line">412 · You</text>
         <text y="54" class="invoice-line">413 · Ada Chen</text>
       </g>
       <path d="M-47-94H47V-72H-47Z" fill="url(#gilt)"/>
       ${screw(0, -83, 7)}
      </g>
    </g>`;
}
