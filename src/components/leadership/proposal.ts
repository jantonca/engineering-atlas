import { pin, shadow } from './objects';

export function proposal(small: boolean) {
  const halfWidths = small ? [42, 51, 51] : [43, 46, 46];
  const centres = small ? [-91, 8, 115] : [-98, -2, 96];
  return `<g transform="${small ? 'translate(86 87) scale(.63)' : 'translate(174 122)'}">
    <path d="M-135-128H138V281H-135Z" fill="url(#wash)" stroke="var(--knot)" stroke-width="14"/>
    <path d="M-131-108H133M-131 268H133M-125 252L114-85" stroke="url(#plank)" stroke-width="19"/>
    <path d="M-141-100H-80L-96-86H-141ZM-141 228H-80L-96 243H-141Z" fill="#172528"/>
    <defs>
      <clipPath id="comment-edge"><path d="M-75 2H75V159H-75Z"/></clipPath>
      <clipPath id="ticket-edge"><path d="M-61-121H61V0H-61Z"/></clipPath>
    </defs>
    <g data-proposal>
      <path d="M-117-78H126V91H-117Z" fill="#211818" opacity=".65"/>
      <path d="M-126-87H119V58L94 80H-126Z" fill="url(#stock)" stroke="#914122" stroke-width="3"/>
      <path d="M-126-87H119V58L94 80H-126Z" fill="url(#fibres)"/>
      <path d="M94 80V58H119" fill="#fff9dc"/>
      <g fill="#341e13" font-size="21">
        <text y="-42" font-size="25">One live</text><text y="-14" font-size="25">calendar service</text>
        <path d="M-112-4H103" stroke="#8c4e2d" stroke-dasharray="5 3" stroke-width="2"/>
        <text y="20">Decide by Friday</text><text y="49" font-size="20">Head of dispatch</text>
      </g>
      ${pin(-6, -72)}
      ${['Web', 'Trade', 'Store']
        .map(
          (name, i) => `<g transform="translate(${centres[i]} 71)">
        <g clip-path="url(#comment-edge)"><g data-comment>
         <path d="M0 0q-21 12 1 43Q19 22 0 0" stroke="#ffd695" stroke-width="4" fill="none"/>
         <path d="M-${halfWidths[i]} 46L-18 25H18L${halfWidths[i]} 46V118H-${halfWidths[i]}Z" fill="url(#stock)" stroke="#71371d" stroke-width="3"/>
         <circle cy="39" r="5" fill="#431e16"/>
         <text y="73" fill="#321b12" font-size="20">${name}</text>
         <text y="106" fill="${i === 2 ? '#9a2419' : '#104d36'}" font-size="34">${i === 2 ? '✕' : '✓'}</text>
        </g></g></g>`,
        )
        .join('')}
    </g>
 </g>`;
}

export function supplier(small: boolean) {
  return `<g transform="${small ? 'translate(277 454) scale(.71)' : 'translate(916 393) scale(1.05)'}">
  <g data-box>
    ${shadow(5, 92, 153, 24)}
    <path d="M-116 0L-93-35H132L110 0Z" fill="#44231b" stroke="#814629" stroke-width="4"/>
    <path d="M-93-35L-106-81H117L132-35ZM-116 0L-141-18-114-57-93-35M110 0L132-35 145-6 124 24" fill="url(#stock)" stroke="#854821" stroke-width="3"/>
    ${['Offline', 'Supplier']
      .map(
        (name, i) => `<g transform="translate(${i ? 55 : -53} 0)" clip-path="url(#ticket-edge)">
       <g data-test>
        <path d="M-51 5V-99l8-6 8 6 10-6 10 6 8-6 9 6 8-6 7 6 8-6 7 6 8-6 10 6V5Z" fill="#fff4ce" stroke="#793b1b" stroke-width="2"/>
        <text y="-73" font-size="18" fill="#301d14">${name}</text>
        <text y="-50" class="code" font-size="20" fill="#48301d">v${14 + i}</text>
        <text y="-19" font-size="21" fill="${i ? '#952314' : '#134137'}">${i ? '9 Apr ✕' : '8 Apr'}</text>
       </g></g>`,
      )
      .join('')}
    <path d="M-116 0H110V88H-116Z" fill="url(#stock)" stroke="#5c361e" stroke-width="3"/>
    <path d="M-116 0H110V88H-116Z" fill="url(#fibres)"/>
    <path d="M110 0L132-35V57L110 88Z" fill="url(#plank)"/>
    <path d="M-116 0H110L100 40H-124Z" fill="#174d47" stroke="#42261a" stroke-width="3"/>
    <path d="M-85 28q-20-1-20-17q20 1 20 17q0-16 13-21q4 14-13 21" fill="#c3e68b"/>
    <text x="9" y="28" font-size="21" fill="#fff2ca">Rules service</text>
    <g data-missing><path d="M-111 66L-91 46H104V84H-91Z" fill="#79231e"/>
     <circle cx="-96" cy="66" r="4" fill="#ffc678"/>
     <text x="4" y="72" font-size="18" fill="#fff2ca">No saved promise</text></g>
  </g></g>`;
}

const recordLines = [
  ['Cache feed + date', 'Q167 344 204 338', 'Q474 338 508 367'],
  ['Head of dispatch', 'C213 330 193 277 193 210V153Q193 124 158 129', 'C268 298 354 208 291 173'],
  ['Live or supplier', 'Q179 413 207 465', 'C528 522 663 504 798 437'],
  ['Support old apps', 'Q169 279 190 232', 'Q520 309 488 265'],
  ['Offline fails?', 'C200 352 375 401 370 232Q373 75 357 68', 'C608 519 787 500 789 320Q790 114 931 117'],
] as const;
function position(small: boolean) {
  return small ? { x: 10, y: 322, s: 0.72 } : { x: 306, y: 226, s: 0.86 };
}
export function strings(small: boolean) {
  const { x, y, s } = position(small);
  return recordLines
    .map(
      ([, narrow, wide], i) =>
        `<path data-thread d="M${x + (i === 1 && !small ? 5 : 191) * s} ${y + s * (57 + i * 35)} ${small ? narrow : wide}" pathLength="1" stroke="#ffeaad" stroke-width="${small ? 1.65 : 2.5}" fill="none" stroke-dasharray="1"/>`,
    )
    .join('');
}

export function record(small: boolean) {
  const { x, y, s } = position(small);
  return `<g transform="translate(${x} ${y}) scale(${s})"><g data-stake>
    <path d="M78 0L100-22L123 0V${small ? 255 : 289}H78Z" fill="url(#wash)" stroke="#60391e" stroke-width="4"/>
    <path d="M81 0V${small ? 247 : 280}" stroke="#dda471" stroke-width="5"/>
    <path d="M60 0L100-22L142 0V38H60Z" fill="#124745" stroke="#a97547" stroke-width="3"/>
    <text x="100" y="25" fill="#fff2c6" font-size="21">ADR</text>
    ${recordLines
      .map(
        ([name], i) => `<g transform="translate(0 ${56 + i * 35}) rotate(${i % 2 ? 1 : -1} 100 0)">
      <g data-entry>
      <path d="M0-14L8-20H206V10L200 17H0Z" fill="#6b341c"/>
      <path d="M0-16H200V14H0Z" fill="url(#stock)" stroke="#763f23" stroke-width="2"/>
      <path d="M0-16H200V14H0Z" fill="url(#fibres)"/>
      <text x="93" y="6" font-size="19" fill="#331c11">${name}</text>
      <circle cx="191" r="4" fill="#4a2116" stroke="#ffb95c" stroke-width="2"/>
      </g></g>`,
      )
      .join('')}
 </g></g>`;
}
