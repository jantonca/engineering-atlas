import { repeat } from './objects';

function gear(x: number, y: number, radius: number) {
  return `<g transform="translate(${x} ${y}) scale(${radius / 20})">
    <circle r="18" fill="none" stroke="url(#gilt)" stroke-width="6" stroke-dasharray="5 3"/>
    <circle r="14" fill="#42201a" stroke="url(#plate)" stroke-width="4"/>
    ${repeat(
      3,
      (index) => `<path transform="rotate(${60 * index})" d="M-14 0H14" stroke="var(--gold)"
      stroke-width="3"/>`,
    )}
    <circle r="5" fill="url(#knob)"/>
  </g>`;
}

function base(radius: number) {
  return `<g transform="scale(${radius / 80} 1)">
    <path d="M-80-26h160v14c0 16-160 16-160 0Z" fill="url(#walnut)" stroke="#2d1212" stroke-width="3"/>
    <path d="M-80-17c0 16 160 16 160 0" fill="none" stroke="url(#metal)" stroke-width="4"/>
    <ellipse cy="-26" rx="80" ry="12" fill="url(#plate)" stroke="#733115" stroke-width="2"/>
    <ellipse cy="-26" rx="70" ry="9" fill="#3e1d1b"/>
    <ellipse cy="-26" rx="63" ry="7" fill="none" stroke="var(--gold)" stroke-dasharray="2 4" stroke-width="3"/>
  </g>`;
}

export function orrery() {
  return `${base(80)}
    <path d="M-55-26Q-18-26-15-83H15Q18-26 55-26Z" fill="url(#metal)" stroke="#693613" stroke-width="3"/>
    ${gear(-23, -45, 22)}${gear(12, -53, 27)}${gear(39, -37, 12)}
    <rect x="-6" y="-175" width="12" height="110" fill="url(#metal)"/>
    ${repeat(4, (index) => `<rect x="-18" y="${-100 + index * 9}" width="36" height="7" rx="3" fill="url(#metal)"/>`)}
    <g transform="translate(0 -147) rotate(-19)">
      <circle r="115" fill="url(#light)"/>
      <g fill="none">
        <ellipse rx="119" ry="59" stroke="#41251f" stroke-width="9"/>
        <ellipse rx="119" ry="59" stroke="url(#plate)" stroke-width="5"/>
        <ellipse rx="112" ry="54" stroke="var(--gold)" stroke-dasharray="1 5" stroke-width="4"/>
        <ellipse rx="86" ry="39" stroke="url(#plate)" stroke-width="2"/>
        <ellipse rx="43" ry="100" stroke="url(#metal)" stroke-width="5"/>
        <path data-orbit d="M-64 0a64 30 0 1 0 128 0a64 30 0 1 0-128 0" stroke="var(--rim)" stroke-width="1.5"/>
        <path d="M-100-32L0 0L91 38M-48 32L0 0L76-22" stroke="url(#metal)" stroke-width="5"/>
      </g>
      <circle r="36" fill="url(#knob)" stroke="#ffe898" stroke-width="2"/>
      <path d="M-32-4q4-21 22-26" fill="none" stroke="#ffffe1" stroke-width="4" stroke-linecap="round"/>
      ${[
        [-100, -32, 17, '#d55837'],
        [91, 38, 22, '#159ea0'],
        [-48, 32, 12, '#ade6db'],
        [76, -22, 16, '#ea8a42'],
      ]
        .map(
          ([x, y, radius, c]) => `
        <g transform="translate(${x} ${y})"><circle r="${radius}" fill="url(#knob)"/><circle r="${radius}" fill="${c}"
          opacity=".78"/>
          <circle cx="-5" cy="-6" r="4" fill="#fffadc"/></g>`,
        )
        .join('')}
      <ellipse cx="91" cy="38" rx="33" ry="6" fill="none" stroke="var(--rim)" stroke-width="3"/>
      <g data-planet transform="translate(-64 0)"><circle r="7" fill="url(#knob)" stroke="#fff5b2"/></g>
    </g>`;
}

export function bird() {
  return `${base(92)}
    <circle cy="-254" r="16" fill="none" stroke="url(#metal)" stroke-width="6"/>
    <path d="M-85-30V-152a85 80 0 0 1 170 0V-30" fill="url(#pane)" stroke="url(#metal)" stroke-width="7"/>
    ${repeat(
      7,
      (index) => `<path d="M0-231Q${(index - 3) * 24} -211 ${(index - 3) * 24} -146V-29" stroke="#db9c50"
      fill="none" opacity=".5" stroke-width="3"/>`,
    )}
    <path d="M-80-81H78" stroke="#421e19" stroke-width="10"/><path d="M-80-84H78" stroke="#ffcc6e" stroke-width="3"/>
    <path d="M6-111l-15 27h-8m38-23-6 24H8" stroke="var(--gold)" stroke-width="5" fill="none"/>
    <g transform="translate(-28 -116)"><g data-tail>
      <path d="M8-13L-50 37L-25 33L-51 51Q0 45 13 6Z" fill="#0a535d" stroke="#ffe993" stroke-width="2"/>
      <path d="M0 0L-34 27M6 4L-28 38" stroke="#53dac1" stroke-width="3"/>
    </g></g>
    <path d="M-52-111Q-19-132 0-156C16-187 62-165 47-133Q37-77-23-103Z" fill="url(#plate)" stroke="#552916"
      stroke-width="3"/>
    <path d="M0-156Q32-198 49-152L48-132Q21-134 15-113L-45-109Z" fill="#18b9a9"/>
    <path d="M17-166Q12-180 1-185L29-176L22-187L41-170" fill="#0b746e" stroke="#fedd8a" stroke-width="2"/>
    <path d="M46-150l25 10-25 5Z" fill="#ff9350" stroke="#813e19" stroke-width="2"/>
    <circle cx="33" cy="-152" r="7" fill="#132033" stroke="#fff6bd" stroke-width="3"/>
    <path d="M12-133Q-7-147-54-107Q3-92 12-133Z" fill="#125266" stroke="#ffe598" stroke-width="3"/>
    ${gear(-9, -121, 15)}
    <g stroke="url(#metal)" fill="none" stroke-width="5">
      ${[-82, -56, 56, 82].map((x) => `<path d="M0 -231Q${x} -213 ${x} -145V-26"/>`).join('')}
      <path d="M-86-156Q0-186 86-156M-86-156Q0-131 86-156M-87-58Q0-36 87-58"/>
    </g>
    <rect x="-21" y="-241" width="42" height="15" rx="6" fill="url(#metal)"/>
    <circle cy="-244" r="8" fill="url(#knob)"/>`;
}

export function box() {
  return `<g transform="translate(0 -8)">
    <path d="M-85-87l-8-106L75-211L99-91Z" fill="url(#walnut)" stroke="#371821" stroke-width="4"/>
    <path d="M-70-105l-9-77L65-197L80-109Z" fill="#80293a" stroke="url(#plate)" stroke-width="5"/>
    <g transform="translate(0 -147) rotate(-6)">
      <path d="M-58 0Q-48-33 0-18Q48-33 58 0Q48 29 0 17Q-48 29-58 0Z" stroke="var(--gold)" stroke-width="2"
        fill="#3a1728"/>
      ${gear(0, 0, 23)}${gear(-29, 2, 12)}${gear(29, -2, 12)}
    </g>
    <path d="M-107-68L-83-102H100V-34L75 0H-107Z" fill="#3e181a" stroke="#291418" stroke-width="3"/>
    <path d="M-107-68L-83-102H100L75-68Z" fill="#20161b" stroke="url(#plate)" stroke-width="5"/>
    <rect x="-82" y="-97" width="127" height="28" rx="10" fill="url(#plate)"/>
    ${repeat(
      16,
      (index) => `<path d="M${-72 + index * 7}-95v22" stroke="#82492a" stroke-width="2"
      stroke-dasharray="3 ${2 + (index % 4)}"/>`,
    )}
    ${gear(62, -84, 23)}
    <rect x="-107" y="-67" width="182" height="67" fill="url(#walnut)"/>
    <rect x="-101" y="-60" width="170" height="54" fill="none" stroke="url(#plate)" stroke-width="3"/>
    ${repeat(18, (index) => `<path d="M${-85 + index * 7}-82v${22 + index * 0.6}" stroke="#f7dd99" stroke-width="5"/>`)}
    <rect x="-32" y="-39" width="31" height="28" rx="4" fill="url(#metal)"/><path d="M-16-30v10" stroke="#492022"
      stroke-width="5"/>
    <path d="M93-56l26 4v-27h15" fill="none" stroke="url(#plate)" stroke-width="7"/><circle cx="134" cy="-80" r="11"
      fill="url(#knob)"/>
    ${[-89, 55].map((x) => `<rect x="${x}" width="16" height="9" rx="4" fill="url(#metal)"/>`).join('')}
  </g>`;
}
