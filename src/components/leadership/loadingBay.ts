import { drawing, repeat } from './materials';
import { grounds } from './glasshouse';
import { pipe, joint } from './copper';
import { pin, pots, shadow } from './objects';
import { growerHut, submission } from './growerHut';
import { vehicle } from './yard';

function loadingDock(small: boolean) {
  const centers = small ? [62, 183, 303] : [634, 800, 966],
    y = small ? 269 : 116,
    s = small ? 0.73 : 1;
  const d = small ? 'M291 202V221H60' : 'M516 56H1015';
  return `${pipe(d, 'cold')}
  ${centers
    .map(
      (x, i) => `${pipe(`M${x} ${small ? 221 : 56}V${y}`)}${i === 2 ? '' : joint(x, small ? 221 : 56, true)}
    <g transform="translate(${x} ${y}) scale(${s})">
     <rect x="-74" y="-50" width="148" height="102" rx="12" fill="url(#verdigris)" stroke="url(#bar)" stroke-width="6"/>
     <text y="-17" font-size="22" fill="#fff4cb">${['Web', 'Kiosks', 'Trade'][i]}</text>
     <rect x="-60" y="-5" width="120" height="41" rx="4" fill="#0e2123" stroke="#bd9148" stroke-width="3"/>
     <g data-shutter>
       <path d="M-60-5H60V36H-60Z" fill="#c8eafa"/>
       <text y="23" font-size="21" fill="#182335">${i === 2 ? 'Feed ✓' : 'Hold'}</text>
     </g>
     ${
       i === 2
         ? `<g data-trade-book visibility="hidden">
       <path d="M-61-6H61V38H-61Z" fill="url(#stock)" stroke="#734621" stroke-width="3"/>
       <text y="24" font-size="21" fill="#291c16">Local</text>${pin(-7, -3)}
     </g>`
         : ''
     }
    </g>`,
    )
    .join('')}
  <g data-frost-post visibility="hidden"><rect x="-36" y="-16" width="72" height="32" rx="15" fill="#c3edff" stroke="#2d5265" stroke-width="3"/>
    <text y="6" font-size="18" fill="#123045">Hold</text></g>
  <g transform="translate(${small ? '304 222' : '965 56'})"><g data-union>${joint(0, 0, true)}</g></g>`;
}

function luggage(small: boolean) {
  const shape = 'M-121 112L-65 53H66L121 112V318Q121 332 107 332H-107Q-121 332-121 318Z';
  return `<g transform="translate(${small ? '274 300' : '917 160'}) scale(${small ? 0.66 : 1})">
   <circle r="10" fill="url(#bar)" stroke="#633019" stroke-width="3"/>
   <g data-string>
     <path d="M0 0Q-36 27 0 84Q36 27 0 0" stroke="#462914" stroke-width="9" fill="none"/>
     <path d="M0 0Q-36 27 0 84Q36 27 0 0" stroke="#ffcb72" stroke-width="4" fill="none"/>
     <g data-tag>
       <path d="${shape}" transform="translate(7 8)" fill="#2b170d" opacity=".69"/>
       <path d="${shape}" fill="url(#stock)" stroke="#6f3217" stroke-width="5"/>
       <path d="${shape}" fill="url(#fibres)" stroke="#ffe8b3" stroke-width="2"/>
       <path d="M-109 117L-59 65H60L109 117V319H-109Z" stroke="#a76933" stroke-width="2" stroke-dasharray="6 4" fill="none"/>
       <circle cy="84" r="16" fill="url(#cast)" stroke="#653411" stroke-width="3"/>
       <circle cy="84" r="8" fill="#382214"/>
       <path d="M0 82V45" stroke="#ffcd75" stroke-width="4"/>
     </g>
     <g data-front visibility="hidden" fill="#321912" font-size="20">
       <path d="M-103 112H103V147H-103Z" fill="#76301d"/>
       <text y="138" fill="#fff4cc" font-size="24">Trade owns it</text>
       <text y="175">Save date on order</text>
       <text y="203">Head of dispatch</text><text y="226">closes it</text>
       <path d="M-90 238H90" stroke="#744126" stroke-width="2"/>
       <text y="263">Review · 30 April</text><text y="287">or 3 hold nights</text><text y="310" font-size="19">Whichever is first</text>
     </g>
     <g data-closed transform="rotate(-8 0 207)">
       <path d="M-53 164l37 30 67-69" stroke="#105441" fill="none" stroke-width="15"/>
       <path d="M-102 210H102V276H-102Z" fill="#154339"/>
       <text y="259" font-size="46" fill="#fff9cc">Closed</text>
     </g>
   </g>
 </g>`;
}

function trial(small: boolean) {
  return `<g transform="${small ? 'translate(93 348) scale(.65)' : 'translate(663 266) scale(.92)'}">
  ${repeat(
    3,
    (i) => `<g data-night transform="translate(0 ${i * 90})">
    ${shadow(0, 65, 152, 16)}
    ${['Feed', 'Trade']
      .map(
        (app, j) => `<g transform="translate(${j ? 67 : -67} 0)">
      <path d="M-61-9L-51-15L-41-9L-29-15L-17-9L-5-15L7-9L19-15L31-9L43-15L54-9H61V63H-61Z" fill="url(#stock)" stroke="#602e17" stroke-width="3"/>
      <path d="M-60-7H60V20H-60Z" fill="${j ? '#743a24' : '#114646'}"/>
      <text y="14" fill="#fff4ce" font-size="21">${app} · ${i + 1}</text>
      <text y="48" font-size="23" fill="#14342a">${[10, 16, 22][i]} Apr ✓</text>
    </g>`,
      )
      .join('')}
  </g>`,
  )}
 </g>`;
}

export function bay(small: boolean) {
  return drawing(
    small ? 'bay-p' : 'bay-w',
    `
  ${grounds(small, small ? 380 : 1080, small ? 534 : 520)}
  ${growerHut(small)}
  ${small ? submission(small) : ''}
  ${loadingDock(small)}
  ${small ? '' : pots(56, 472, 6, 1.16)}
  <g transform="${small ? 'translate(95 449) scale(.72)' : 'translate(634 439) scale(1.25)'}">
   <path data-route="van" d="M0 0H600" fill="none"/>
   <g data-van transform="translate(1000 0)">
     ${vehicle(true)}
     <path d="M-99-81H20V-119H-99Z" fill="#13413d" stroke="url(#lip)" stroke-width="3"/>
     <text x="-39" y="-92" font-size="18" fill="#fff0af">07:00 · −2 °C</text>
     <path d="M-98-48V-16" stroke="#fff2c1" stroke-width="9" stroke-linecap="round"/>
     <circle cx="-98" cy="-15" r="7" fill="#c5efff" stroke="#142832" stroke-width="2"/>
     <path d="M-98-37V-15" stroke="#61c5f5" stroke-width="5"/>
     <g data-barrier visibility="hidden">
       <path d="M-108 4H105V24H-108Z" fill="#a74127" stroke="#4d2216" stroke-width="2"/>
       <path d="${repeat(7, (i) => `M${i * 30 - 103} 22l14-16`)}" stroke="#fff4ce" stroke-width="11"/>
     </g>
   </g>
  </g>
  ${trial(small)}
  ${small ? '' : submission(small)}

  ${luggage(small)}`,
  );
}
