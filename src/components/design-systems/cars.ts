import { down, gradient, repeat, slant } from './materials';
import { brands, pool } from './objects';

export const finishes = `<defs>
  ${brands.map((name) => gradient(name, ['#a5d3fa', `var(--${name})`, `var(--${name})`, '#1b1b39'], down)).join('')}
  ${gradient('windscreen', ['#91d9ea', '#325078', '#17253c', '#090d22'], slant)}
  ${gradient('cabin', ['#fffac7', '#ffbf63', '#854359'], down)}
  <g id="tyre">
    <ellipse cx="4" cy="-1" rx="22" ry="25" fill="#050912"/>
    <circle r="24" fill="#111827" stroke="#060917" stroke-width="2"/>
    <circle r="16.5" fill="#2c3549" stroke="url(#steel)" stroke-width="2.6"/>
    ${repeat(6, (i) => `<path d="M-3-2L-5-15 3-13 2-5Z" fill="url(#edge)" transform="rotate(${60 * i})"/>`)}
    <circle r="5" fill="#14182b" stroke="#bcc3c8"/>
    <path d="M-22-9Q-14-29 7-23" fill="none" stroke="#84a7c4" stroke-width="1.5"/>
  </g>
</defs>`;

// The rear quarter, sill and windscreen all meet the same rising belt line.
export function car(index: number, parked = false) {
  const paint = `url(#${brands[index]})`;
  const roof =
    index === 2
      ? 'L97-43 85-88Q77-94 0-88L-55-49'
      : index === 1
        ? 'Q65-88 9-86Q-25-86-68-48'
        : 'L77-66Q59-94 1-87L-63-48';
  return `${pool(0, 2, 161, 23)}
    <path d="M-126-32L-107-18 118-34V-11L-69 8H-108Z" fill="#080e1d"/>
    <path d="M-133-25Q-129-41-66-52L-23-83Q-10-94 34-90Q81-86 108-60L128-52L134-20L116-13L-63 6L-130-1Z"
      fill="${paint}" stroke="#141831" stroke-width="3"/>
    <path d="M108-56${roof}Z" fill="${paint}"/>
    <path d="M-62-51L-20-80Q-12-85 22-83L-7-53Z" fill="url(#windscreen)" stroke="#10152a" stroke-width="3"/>
    <path d="M-51-54l35-25h16l-27 24Z" fill="#c1faff" opacity=".34"/>
    <path d="M1-54L27-82Q61-83 ${index === 2 ? '78-82L87-60' : '95-61'}Z" ${parked ? 'data-interior fill="url(#cabin)"' : 'fill="url(#windscreen)"'} stroke="#10152a" stroke-width="4"/>
    <path d="M42-81L45-56M82-70L68-59" stroke="#121527" stroke-width="5"/>
    <path d="M9-57l20-22h7L18-57M50-78l21 7-20 5" fill="#d6f6ff" opacity=".39"/>
    <path d="M-121-35Q-94-47-60-50L-3-51L-63-32Z" fill="#edfafd" opacity=".31"/>
    <path d="M-131-26L-73-21Q-30-47 37-46L119-55L133-45L125-25L-69 1L-133-3Z" fill="${paint}"/>
    <path d="M-132-24L-68-20Q-38-43 6-46L118-56M-53-52L-13-48M-28-79Q-2-99 61-85"
      fill="none" stroke="#ecfaff" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M-126-15L-69-11 -65-4 -127-8ZM-13-11L69-27 56-16 -12-6" fill="#0b1221"/>
    <path d="M0-48Q-8-35-4-13L41-21 45-51M50-21L69-51" stroke="#141d39" fill="none" opacity=".7"/>
    <path d="M26-42l10-1m19-2 8-1M0-49l-8-3 4-5 11 3" stroke="#bfe3eb" stroke-width="3"/>
    <path d="M-133-28l14 3 4 6-17-3M-91-24l24-1 13-6-5 10-27 3" fill="#fffed8"/>
    <path d="M120-56l11 3-1 7-17 1Z" fill="#ff6456"/>
    <path d="M-65-5a28 28 0 0 1 55-6M62-18a25 25 0 0 1 50-5" fill="#0b1020" stroke="#12182b" stroke-width="3"/>
    <use href="#tyre" transform="translate(-38 -8) scale(.98 1)"/>
    <use href="#tyre" transform="translate(86 -22) scale(.89 .94)"/>
    ${parked ? `<g data-dome>${pool(32, -69, 94, 64, 'warm')}<path d="M24-78h12" stroke="#fffbe2" stroke-width="4"/></g>` : ''}`;
}

export function driver() {
  return `${pool(0, 0, 32, 6)}
    ${[0, 1]
      .map(
        (i) => `<g data-leg transform="rotate(${i ? 13 : -13} 0 -33)">
      <path d="M${i ? 4 : -4}-32l3 27" stroke="${i ? '#222743' : '#10172b'}" stroke-width="9"/>
      <path d="M${i ? 2 : -6}-6h9l6 6H0Z" fill="#ffe2bf" stroke="#191e2e"/>
    </g>`,
      )
      .join('')}
    <path d="M-13-28L-10-57Q-3-66 10-58L12-30Z" fill="#ec803e" stroke="#401f2a" stroke-width="2"/>
    <path d="M-9-54L-9-33M3-58L8-31" stroke="#ffda6b" stroke-width="3"/>
    <path d="M-4-60L-6-76H6L11-69 7-68 7-60Z" fill="#ba7054"/>
    <path d="M-7-62Q-18-84 6-80L12-75 0-73 -4-64Z" fill="#21192b"/>
    <g data-arm><path d="M3-54l8 13 14-11" stroke="#9c432f" stroke-width="9" stroke-linecap="round" fill="none"/>
    <path d="M3-56l9 12 12-11" stroke="#ffb43e" stroke-width="6" fill="none"/>
    <rect x="20" y="-67" width="13" height="20" rx="2" fill="#202438" stroke="#f5e4c2"/>
    <path d="M22-63h9v13h-9Z" fill="#67f9db"/></g>`;
}
