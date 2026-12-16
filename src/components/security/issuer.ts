import { repeat } from './materials';
import { fan, screw, shadow } from './objects';

// The two mouths and their paths share the same local coordinates.
export const intake = -81;
export const outlet = 81;
export const slotY = -43;

function drum() {
  return `<g transform="translate(0 7)">
    <circle r="27" fill="#181721" stroke="url(#gold)" stroke-width="4"/>
    <g data-roller="">
      ${repeat(8, (i) => `<path transform="rotate(${i * 45})" d="M-4-23H4V-9H-4Z" fill="url(#bone)"/>`)}
      <circle r="13" fill="url(#gilt)" stroke="#602915" stroke-width="2"/>
      ${screw(0, 0, 7)}
    </g>
  </g>`;
}

export function issuer() {
  return `${shadow(0, 120, 166, 31)}
    <path d="M-140 112V-76L-116-107H151L169-84V98L140 118Z" fill="url(#wood)" stroke="var(--etch)" stroke-width="4"/>
    <path d="M139-78L164-97V93L139 116Z" fill="#582a20"/>
    ${repeat(6, (i) => `<path d="M147 ${i * 9 + 13}l11-9" stroke="#180e17" stroke-width="4"/>`)}
    <path d="M-139-78L-116-108H151L129-78Z" fill="url(#gilt)" stroke="#754627" stroke-width="3"/>
    <rect x="-143" y="-87" width="283" height="207" rx="17" fill="url(#emerald)" stroke="url(#edge)" stroke-width="7"/>
    <path d="M-135 93V-64Q-135-79-121-79H114Q130-79 130-64V90" stroke="#ffefb4" fill="none" stroke-width="2"/>
    <rect x="-119" y="-4" width="234" height="35" rx="9" fill="url(#gilt)" stroke="#583118" stroke-width="2"/>
    <text y="20" x="-2" fill="#301823" font-size="18">Authorization server</text>
    ${screw(-108, 14, 4)}${screw(104, 14, 4)}
    <g transform="translate(0 ${slotY - 7})">
    <rect x="-124" y="-24" width="244" height="61" rx="30" fill="#141722" stroke="url(#gold)" stroke-width="4"/>
    ${[intake, outlet]
      .map(
        (x, i) => `<g transform="translate(${x} 0)">
       <rect x="-39" y="-6" width="78" height="25" rx="7" fill="url(#gilt)"/>
       <rect x="-34" width="68" height="13" rx="3" fill="#070e14"/>
       <path transform="translate(0 -13) scale(1 ${i ? -1 : 1})" d="M-7-3L0 3L7-3" fill="none" stroke="${i ? 'var(--secret)' : '#ffc964'}" stroke-width="4"/>
    </g>`,
      )
      .join('')}
    ${drum()}
    </g>
    <path d="M-141 50H138M-141 100H138" stroke="url(#gilt)" stroke-width="6"/>
    <rect x="-119" y="61" width="235" height="27" rx="7" fill="#13282e" stroke="#ae702a" stroke-width="2"/>
    <text x="-72" y="81" font-size="17" fill="#ffd796">Refresh</text>
    <path d="M-22 74H12M5 68L12 74L5 81" stroke="#fff4d0" stroke-width="3" fill="none"/>
    <text x="66" y="81" font-size="17" fill="#9affed">New access</text>
    <path d="M-150 111H144V126H-150Z" fill="url(#gilt)" stroke="#663b1b" stroke-width="2"/>
    ${fan(-3, 116, 0.6)}`;
}
