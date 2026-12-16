import { repeat } from './materials';
import { pin, shadow } from './objects';

export function proposal(small: boolean) {
  return `<g transform="${small ? 'translate(86 87) scale(.63)' : 'translate(174 122)'}">
    <path d="M-135-128H138V281H-135Z" fill="url(#wash)" stroke="var(--knot)" stroke-width="14"/>
    <path d="M-131-108H133M-131 268H133M-125 252L114-85" stroke="url(#plank)" stroke-width="19"/>
    <path d="M-141-100H-80L-96-86H-141ZM-141 228H-80L-96 243H-141Z" fill="#172528"/>
    <defs>
      <clipPath id="comment-edge"><path d="M-75 2H75V159H-75Z"/></clipPath>
      <clipPath id="ticket-edge"><path d="M-106 0H106V84H-106Z"/></clipPath>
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
          (name, i) => `<g transform="translate(${i * 84 - 87} 71)">
        <g clip-path="url(#comment-edge)"><g data-comment visibility="hidden">
         <path d="M0 0q-21 12 1 43Q19 22 0 0" stroke="#ffd695" stroke-width="4" fill="none"/>
         <path d="M-39 46L-18 25H18L39 46V118H-39Z" fill="url(#stock)" stroke="#71371d" stroke-width="3"/>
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
  return `<g transform="${small ? 'translate(186 449) scale(.73)' : 'translate(810 407) scale(.92)'}">
  <g data-box>
   ${shadow(2, 103, 255, 21)}
   <path d="M-221-54L-186-92H248L217-54Z" fill="#946039" stroke="#4c2919" stroke-width="4"/>
   <path d="M-221-54H217V96H-221Z" fill="url(#stock)" stroke="#6a301c" stroke-width="4"/>
   <path d="M-221-54H217V96H-221Z" fill="url(#fibres)"/>
   <path d="M217-54L248-92V65L217 96Z" fill="var(--knot)"/>
   <path d="M-227-52V-92H222V-52Z" fill="#154448" stroke="#112727" stroke-width="3"/>
   <path d="M-174-62q-35 1-32-24q25 0 32 24M-174-62q2-25 27-25q3 22-27 25" fill="#a2c578"/>
   <text x="4" y="-64" font-size="24" fill="#fff3bd">Rules service</text>
   <path d="M-205-37H-18M17-37H202" stroke="#251714" stroke-width="12" stroke-linecap="round"/>
   ${['Offline · v14', 'Supplier · v15']
     .map(
       (name, i) => `<g transform="translate(${i ? 109 : -112} -39)" clip-path="url(#ticket-edge)"><g data-test>
     <path d="M-89 0H89V75${repeat(10, () => 'l-9 -4 -8.8 4')}Z" fill="#fff5d6" stroke="#70381c" stroke-width="2"/>
     <text y="27" fill="#43231b" font-size="21">${name}</text>
     <text y="59" fill="${i ? '#992617' : '#113d36'}" font-size="29">${i ? '9 Apr ✕' : '8 Apr'}</text>
   </g></g>`,
     )
     .join('')}
   <g data-missing>
     <path d="M-178 69L-130 44H171V89H-130Z" fill="#79231e" stroke="#f6af73" stroke-width="3"/>
     <circle cx="-143" cy="67" r="6" fill="#f6d594"/>
     <text x="10" y="75" fill="#fff6d9" font-size="21">Missing promise history</text>
   </g>
  </g></g>`;
}

// Tie each entry back to the evidence. The short stake leaves the proposal pinned above it.
export function record(small: boolean) {
  const x = small ? 7 : 26,
    y = small ? 154 : 214,
    s = small ? 0.59 : 0.99;
  const lines = [
    ['Cache feed · save date', 'Q208 219 219 297', 'Q385 295 421 304'],
    ['Head of dispatch', 'Q190 147 158 118', 'Q365 252 292 171'],
    ['Live or supplier', 'Q185 358 221 386', 'C344 435 425 409 607 401'],
    ['Publish before holds', 'Q208 117 195 92', 'Q347 298 345 203'],
    ['Support older versions', 'Q214 360 263 358', 'Q369 405 437 356'],
    ['Review if offline fails', 'Q207 263 218 219', 'Q433 235 580 225'],
    ['or supplier saves dates', 'Q229 364 93 384', 'Q508 488 610 454'],
  ] as const;
  return `<g data-stake>
   <g transform="translate(${x} ${y}) scale(${s})">
    <path d="M131 214H180V331L157 366L131 331Z" fill="url(#plank)" stroke="#5c2e1e" stroke-width="4"/>
    <defs><clipPath id="stake-edge"><path d="M-6-22H271V7H-6Z"/></clipPath></defs>
    <path d="M0 0L18-10H325L309 0V240L325 230V-10" fill="url(#bar)" stroke="#563522" stroke-width="3"/>
    <path d="M0 0H309V240H0Z" fill="#f5dc9e" stroke="url(#plank)" stroke-width="7"/>
    <path d="M3 3H306V237H3Z" fill="url(#fibres)"/>
    <path d="M6 4H303V39H6Z" fill="#103e3a"/>
    <text x="153" y="30" font-size="24" fill="#fff3ca">Decision · 01</text>
    ${lines
      .map(
        ([label], i) => `<g transform="translate(14 ${64 + i * 27})">
      <g clip-path="url(#stake-edge)"><text data-entry style="text-anchor:start" font-size="21.5" fill="#2d1d17">${label}</text></g>
      <circle cx="281" cy="-7" r="5" stroke="#ad733e" stroke-width="2" fill="#542e16"/>
    </g>`,
      )
      .join('')}
   </g>
   ${lines
     .map(([, narrow, wide], i) => {
       const sx = x + s * 295,
         sy = y + (57 + i * 27) * s;
       return `<path data-thread d="M${sx} ${sy} ${small ? narrow : wide}" pathLength="1" stroke="#fff4c1" stroke-width="${small ? 1.3 : 2}" fill="none" stroke-dasharray="1"/>`;
     })
     .join('')}
 </g>`;
}
