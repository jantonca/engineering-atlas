import { repeat } from './materials';
import { fan, hand, screw, shadow } from './objects';

export function press() {
  return `${shadow(3, 150, 138, 34)}
    <path d="M-105 108L-90 90H110l-11 18v39h-204Z" fill="url(#emerald)" stroke="var(--etch)" stroke-width="3"/>
    <path d="M-77 88V-94Q-77-145 0-145T77-94V88" stroke="#29181a" fill="none" stroke-width="38"/>
    <path d="M-77 88V-94Q-77-145 0-145T77-94V88" stroke="url(#gold)" fill="none" stroke-width="32"/>
    <rect x="-85" y="-124" width="170" height="59" rx="14" fill="url(#emerald)" stroke="url(#edge)" stroke-width="4"/>
    <text y="-88" font-size="23" fill="var(--cream)">Sanitizer</text>
    ${screw(-73, -96)}${screw(73, -96)}
    <path fill="url(#gold)" d="M-21-68h42v63h-42Z"/>
    <path d="${repeat(7, (i) => `M-21 ${i * 8 - 63}l42 5`)}" stroke="var(--etch)" stroke-width="3"/>
    <g data-die="">
      <path d="M-57-56h114v47H-57Z" fill="url(#gold)" stroke="var(--bronze)" stroke-width="3"/>
      <rect x="-55" y="-54" width="110" height="46" fill="url(#brush)"/>
      <path d="M-62-13h124v12H-62Z" fill="url(#gilt)"/>
      ${fan(0, -15, 1.1)}
    </g>
    <path d="M-94 54l14-16h170l8 16Z" fill="url(#gold)"/>
    <path d="M-100 54h200v61h-200Z" fill="url(#emerald)" stroke="url(#gilt)" stroke-width="4"/>
    <g font-size="21" fill="#ffebba"><text class="code" y="89">b  i  a https:</text></g>
    <path fill="#211822" stroke="url(#gold)" stroke-width="4" d="M-103 150l14-44H90l14 44Z"/>
    <g data-waste="" transform="translate(0 123)">
        <g transform="translate(-39 0) scale(.49) rotate(-14)">${picture()}</g>
        <g transform="translate(36 2) scale(.57) rotate(12)">${hand()}</g>
      </g>
    <path d="M-105 145h210v14H-105Z" fill="url(#gilt)" stroke="#4c2616" stroke-width="2"/>`;
}

// Upper face of the slot is at the origin. The accepted card disappears
// behind the lip, and the type of the API stays legible below it.
export function slot() {
  return `${shadow(6, 46, 137, 24)}
    <path fill="var(--bronze)" d="M102 6l14-18v66l-14 13Z"/>
    <path d="M-108 7l13-26h208L102 7Z" fill="url(#gold)" stroke="var(--rim)" stroke-width="2"/>
    <path d="M-87 1l6-13H94L87 1Z" fill="#160e19"/>
    <g data-shutter="">
      <path d="M-88 2l6-15H96L88 2Z" stroke="var(--rim)" fill="url(#gold)" stroke-width="2"/>
      <path d="${repeat(12, (i) => `M${i * 14 - 78} 2l7-15`)}" stroke="#81512e" stroke-width="2"/>
    </g>
    <rect x="-108" y="7" width="210" height="62" rx="3" fill="url(#gold)" stroke="#481d15" stroke-width="2"/>
    <rect x="-107" y="9" width="208" height="58" fill="url(#brush)"/>
    <g font-size="23" fill="var(--etch)"><text class="code" y="45">innerHTML</text></g>
    ${screw(-92, 38, 6)}${screw(85, 38, 6)}`;
}

export function bell() {
  return `${shadow(0, 12, 105, 21)}
    <ellipse rx="81" ry="20" fill="url(#wood)" stroke="#391f12" stroke-width="4"/>
    <ellipse cy="-6" rx="78" ry="17" fill="url(#edge)"/>
    <ellipse cy="-12" rx="72" ry="16" fill="#32171b"/>
    <g data-bell="">
      <path d="M-6-68h12v-25H-6Z" fill="url(#gold)"/>
      <ellipse cy="-91" rx="20" ry="7" fill="url(#edge)"/>
      <path d="M-68-15Q-58-81 0-78T68-15Q0 5-68-15" fill="url(#gold)" stroke="#784424" stroke-width="2"/>
      <path d="M-62-28Q0-10 62-28M-68-14Q0 4 68-14" stroke="var(--rim)" fill="none" stroke-width="3"/>
      <path d="M-48-36Q-38-69-14-69" stroke="white" stroke-width="5" stroke-linecap="round" fill="none" opacity=".63"/>
    </g>
    <path data-ring="" opacity="0" d="M-55-65q-24 15-24 39M-65-82q-34 20-34 55M55-65q24 15 24 39M65-82q34 20 34 55"
      fill="none" stroke="var(--rim)" stroke-width="6" stroke-linecap="round"/>`;
}

export function picture() {
  return `<rect x="-55" y="-39" width="120" height="94" fill="#0008"/>
    <rect x="-61" y="-46" width="120" height="92" rx="3" fill="url(#bone)" stroke="url(#edge)" stroke-width="6"/>
    <path fill="var(--personal)" d="M-48-33H46V33H-48Z"/>
    <circle cx="25" cy="-15" r="10" fill="#ffd85c"/>
    <path d="M-48 29l22-35 21 27 20-19 31 27Z" fill="#7dd2b9"/>
    <path data-crack="" d="M9-48L-10-21 7-17-17 13 0 9-14 48 15 3-3 5 21-23 5-27 17-48" fill="#101520" stroke="#fff1ba" stroke-width="2"/>`;
}

export function coin() {
  return `<circle r="56" fill="url(#edge)" stroke="#5e2c17" stroke-width="3"/>
    <circle r="50" stroke="#65320d" stroke-width="3" stroke-dasharray="2 3" fill="url(#gold)"/>
    <circle r="45" fill="url(#brush)" stroke="#fff0b9" stroke-width="2"/>
    <text y="-3" font-size="19" fill="var(--etch)">Nonce</text>
    <text y="20" font-size="21" fill="var(--etch)">7429</text>`;
}
