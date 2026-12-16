import { drawing, repeat } from './materials';
import { shed } from './shed';
import { bench } from './lookup';
import { dibber, drawer, mismatches } from './propagation';
import { pipe } from './copper';
import { pots } from './objects';

function devices(small: boolean) {
  return `<g transform="${small ? 'translate(35 459) scale(.7)' : 'translate(335 390) scale(1.10)'}">
   <g data-devices>
    ${repeat(
      6,
      (i) => `<g transform="translate(${i * 87} 0)">
      <path d="M-30 49h61v8h-61ZM-8 21H8V54H-8Z" fill="url(#bar)" stroke="#54311a" stroke-width="2"/>
      <path d="M-35-34L-22-46H45L34-34V25L45 14V-46" fill="url(#zinc)" stroke="#1c343e" stroke-width="3"/>
      <rect x="-36" y="-34" width="70" height="61" rx="4" fill="#0f3137" stroke="url(#zinc)" stroke-width="5"/>
      <text y="-7" data-app class="code" font-size="19" fill="#ffefc1">v4.3</text>
      <path data-online d="M-10 6l8 9 14-15" fill="none" stroke="#abebb7" stroke-width="5"/>
     </g>`,
    )}
    <path d="M67 65H372V103H67Z" fill="#0b3136" stroke="url(#lip)" stroke-width="4"/>
    <text data-quiet x="218" y="91" font-size="21" fill="#fff3c8">0 reads · 14 days</text>
   </g>
 </g>`;
}

export function packing(small: boolean) {
  const w = small ? 380 : 1080;
  return drawing(
    small ? 'pack-p' : 'pack-w',
    `
   ${shed(small)}
   ${repeat(
     small ? 3 : 1,
     (i) => `<g transform="translate(0 ${small ? 124 + 140 * i : 249})">
     <path d="M0 0L34-39H${w}V104H0Z" fill="url(#wash)" stroke="#29191a" stroke-width="4"/>
     <path d="M0 0L34-39H${w}V8H0Z" fill="url(#zinc)"/>
     <path d="M0 0L34-39H${w}V8H0Z" fill="url(#fleck)"/>
     <path d="M0 0H${w}v18H0Z" fill="#3c575a" stroke="#c1dfd5" stroke-width="3"/>
     <path d="M0 21H${w}" stroke="#211719" stroke-width="6"/>
   </g>`,
   )}
   ${small ? '' : pipe('M0 53H1080') + pots(40, 483, 3, 0.93)}
   ${repeat(3, (i) => bench(small, i))}
   ${devices(small)}
   ${mismatches(small)}
   ${drawer(small)}
   ${dibber(small)}
 `,
  );
}
