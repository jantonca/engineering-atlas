import { savedCount, savedStacks, midnight } from './orders';
import { repeat } from './materials';
import { shadow } from './objects';

export function dibber(small: boolean) {
  return `<g transform="${small ? 'translate(185 476) scale(.72)' : 'translate(593 445) scale(.98)'}">
   <g data-tray transform="translate(0 400)">
    ${shadow(0, 53, 282, 31)}
    <path d="M-228-32H256L222 28H-263Z" fill="#3a211d" stroke="url(#pot)" stroke-width="12"/>
    <path d="M-256 28H222L254-29V3L222 66H-256Z" fill="url(#plank)" stroke="#36191a" stroke-width="3"/>
    <path d="M-256 29H222L253-29M220 29V65" stroke="#df9160" stroke-width="5" fill="none"/>
    <path d="M-245 33H213V61H-245Z" fill="#452519"/>
    <text x="-61" y="55" font-size="20" fill="#fff2bd">5 identical calls</text>
    <text x="154" y="55" font-size="20" fill="#fff2bd">2 odd</text>
    <path d="M-231-31H251L221 27H-256Z" fill="url(#fleck)"/>
    ${repeat(
      5,
      (i) => `<g transform="translate(${i * 65 - 207} -2)">
      <ellipse rx="26" ry="19" fill="#8d4f30" stroke="#c9945f" stroke-width="3"/>
      <ellipse data-hole rx="19" ry="14" fill="#190f11"/>
      <path data-soil d="M-13-17l-7-8 12-4M5-26l-3-13 6 2M18-13l12-15 2 5M-25 7l-13-7 1 7" fill="#edaf66"/>
    </g>`,
    )}
    <path d="M87-19H141L125 15H71ZM178-23L214 0 172 18 156-2Z" stroke="#f1b87b" stroke-width="4" fill="#150f12"/>
    ${[105, 183]
      .map(
        (x) => `<g transform="translate(${x} -2)">
      <path data-pencil d="M-22 7l13-20-6 22 13-18-10 20 23-26-10 23 16-22" fill="none" stroke="#efd597" stroke-width="3" stroke-dasharray="1" pathLength="1"/>
      <g data-approval>
        <circle cx="20" cy="-16" r="17" stroke="#d1f4b7" stroke-width="2" fill="#154538"/>
        <path d="M11-17l8 8 11-16" stroke="#dbff9e" stroke-width="5" fill="none"/>
      </g>
    </g>`,
      )
      .join('')}
    <g data-join fill="none" stroke-linecap="round">
      ${repeat(5, (i) => `<path data-channel d="M${i * 65 - 207} -3Q${i * 65 - 207} -48 -24 -48" stroke="#ffe38a" stroke-width="6" pathLength="1" stroke-dasharray="1"/>`)}
      <path data-channel d="${small ? 'M-24-48Q-6-48 -6-64V-99' : 'M-24-48H300Q326-48 326-78V-228'}" pathLength="1" stroke-dasharray="1" stroke="#ffda72" stroke-width="10"/>
    </g>
    <g data-board>
      ${repeat(5, (i) => `<path transform="translate(${i * 65 - 207} 0)" d="M-16-67V-23L0 1L16-23V-67Z" stroke="#57260f" stroke-width="3" fill="url(#bar)"/>`)}
      <path d="M-137-90V-108Q-137-120-123-120H-34Q-20-120-20-108V-90" stroke="url(#bar)" stroke-width="14" fill="none"/>
      <path d="M-239-88L-217-108H108L82-88V-53L108-75V-108" fill="url(#plank)" stroke="#512716" stroke-width="4"/>
      <path d="M-239-88H82V-53H-239Z" fill="url(#plank)" stroke="#ffc879" stroke-width="3"/>
      <path d="M-237-85H80V-54H-237Z" fill="url(#fibres)"/>
      <rect x="-155" y="-85" width="152" height="29" fill="#ffdd91" rx="4"/>
      <text x="-79" y="-63" font-size="21" fill="#352012">Codemod</text>
    </g>
    <g data-pencil-tool><path d="M0 0l21-9 62-62-12-12-62 62Z" fill="#ffc65c" stroke="#4e2c19" stroke-width="3"/>
      <path d="M0 0l13-5-8-8Z" fill="#18151c"/><path d="M15-17L74-76" stroke="#ffeda2" stroke-width="4"/></g>
  </g>
 </g>`;
}

// Turn the three tickets over to trace one of the orders through both lookups.
const trace = [
  ['Order time', '23:30 UTC', '00:30 store'],
  ['Order date', '7 Apr · clear', '8 Apr · hold'],
  ['Delivery', '8 Apr hold ✕', '9 Apr ✓'],
];

function ticketBack(i: number) {
  const [heading, utc, store] = trace[i];
  const shape = 'M-72-58H72V58l-12-5-12 5-12-5-12 5H-72Z';
  const arrows = 'M-86-4H-66l-6-6m6 6-6 6M-86 32H-66l-6-6m6 6-6 6';
  return `<g data-trace visibility="hidden" font-size="18">
    <path d="${shape}" fill="url(#stock)" stroke="#5d2e18" stroke-width="3"/>
    <path d="${shape}" fill="url(#fibres)"/>
    <path d="M-71-57H71V-24H-71Z" fill="#17433e"/>
    <text y="-34" fill="#fff3cc">${heading}</text>
    <path d="M-64 14H64" stroke="#9a663f" stroke-dasharray="5 4" stroke-width="2"/>
    ${i === 1 ? '<path d="M-70 17H70V46H-70Z" fill="#bde8f1"/>' : ''}
    <text y="2" fill="#842519">${utc}</text>
    <text y="38" fill="#104432">${store}</text>
    ${i === 0 ? '' : `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="${arrows}" stroke="#fff0b9" stroke-width="7"/>
      <path d="${arrows}" stroke="#502714" stroke-width="3.5"/>
    </g>`}
  </g>`;
}

export function mismatches(small: boolean, game = false) {
  const centre = (i: number) => small ? 65 + i * 124 : 649 + i * 165;
  const y = small ? 478 : 409;
  const scale = small ? 0.805 : 1.1;
  const tickets = repeat(midnight, (i) => {
    const x = centre(i);
    return `<path data-route="bad${i}" d="M${small ? 181 : 913} ${small ? 442 : 282}Q${x} ${y - 54} ${x} ${y}" fill="none"/>
    <g data-bad visibility="hidden" transform="translate(${x} ${y})">
      <g transform="scale(${scale})">
       <path d="M-72-43H72V50l-10-5-10 5-11-5-11 5H-72Z" fill="url(#stock)" stroke="#5d2e18" stroke-width="3"/>
       <path d="M-69-40H69V47H-69Z" fill="url(#fibres)"/>
       <text y="-15" font-size="18" fill="#402114">00:00–00:59</text>
       <path d="M-72-6H72" stroke="#83401d" stroke-dasharray="4 3" stroke-width="2"/>
       <text ${game ? 'data-expected' : ''} y="16" font-size="18" fill="#193b2c">9 Apr ✓</text><text y="39" font-size="18" fill="#862316">${game ? 'Hold · ' : ''}8 Apr ✕</text>
      </g>
    </g>`;
  });
  if (game) return tickets;
  return tickets + repeat(trace.length, (i) =>
    `<g transform="translate(${centre(i)} ${y}) scale(${scale})">${ticketBack(i)}</g>`,
  );
}

export function drawer(small: boolean) {
  return `<g transform="${small ? 'translate(181 460) scale(.74)' : 'translate(264 425) scale(.94)'}">
  <g data-drawer transform="translate(0 500)">
    ${shadow(-14, 76, 272, 22)}
    <path d="M-207-60H244L212 27H-244Z" fill="#271718" stroke="url(#plank)" stroke-width="9"/>
    ${repeat(
      savedStacks.length,
      (i) => `<g transform="translate(${i * 109 - 159} 0)">
      ${repeat(savedStacks[i], (j) => `<path d="M-46 0V-70h92V0Z" transform="translate(${-j * 2.5} ${j * 9.2})" fill="url(#stock)" stroke="#6f442a" stroke-width="2"/>`)}
     </g>`,
    )}
    ${repeat(
      midnight,
      (i) => `<g transform="translate(${-149 + i * 127} 0)">
     <g data-replay-fail visibility="hidden">
       <path d="M-51 19V-62H51V19Z" fill="url(#stock)" stroke="#723314" stroke-width="3"/>
       <text y="-31" font-size="21" fill="#781612">8 Apr</text><path d="M-11-18L11 4M11-18L-11 4" stroke="#a32a1e" stroke-width="6"/>
     </g></g>`,
    )}
    <path d="M-245 25H215L245-60V1L215 88H-245Z" fill="url(#wash)" stroke="#43271a" stroke-width="4"/>
    <path d="M-245 25H215L245-60M215 25V88" fill="none" stroke="#eaac71" stroke-width="5"/>
    <path d="M-224 36H191V78H-224Z" fill="#0e3633" stroke="url(#lip)" stroke-width="4"/>
    <text x="-116" y="65" font-size="21" fill="#fff2bb">${savedCount} saved orders</text>
    <text data-replay x="78" y="65" font-size="21" fill="#fff2bb">${savedCount} ✓</text>
    <g data-rejected visibility="hidden">
      <text x="105" y="65" font-size="21" fill="#ffbba0">${midnight}</text>
      <path d="M122 50l14 14M136 50L122 64" stroke="#ff9a79" stroke-width="4" stroke-linecap="round"/>
    </g>
  </g>
  <g transform="${small ? 'translate(12 -290)' : 'translate(555 19)'}"><g data-test-edit transform="translate(-1300 0)">
    <path d="${small ? 'M-122-111H70L91-87V31H-122Z' : 'M-218-72H161L184-50V6H-218Z'}" fill="url(#stock)" stroke="#67311b" stroke-width="4"/>
    <text x="${small ? -17 : -32}" y="-43" font-size="22" fill="#481e15">${small ? 'Agent edit' : 'Agent · expected date'}</text>
    <text data-expect x="${small ? -16 : -35}" y="-11" fill="#113229" font-size="23">9 Apr</text>
    <g data-edit-pencil>
      <path d="M0 0l21-10 69-69-11-11-69 69Z" fill="#fabe4f" stroke="#4e2814" stroke-width="3"/>
      <path d="M0 0l14-6-8-8Z" fill="#1c1723"/><path d="M15-16l66-66" stroke="#ffe595" stroke-width="5"/>
    </g>
    <path data-reject d="M-104-38L43-7M-99-12L41-39" stroke="#8a2118" stroke-width="5" pathLength="1" stroke-dasharray="1"/>
    <text data-correction x="${small ? -12 : -20}" y="${small ? 16 : 40}" fill="#f0ffd5" stroke="#103e3a" stroke-width="8" paint-order="stroke" font-size="20">Store time ✓</text>
  </g></g>
 </g>
 ${repeat(
   savedStacks.length,
   (i) => {
     const x = small ? 56 + i * 80 : 110 + i * 100;
     const route = small ? `M${x} 462Q180 446 181 418` : `M${x} 430C${x} 347 500 349 781 349Q913 349 913 223`;
     return `<path data-route="saved${i}" d="${route}" fill="none"/>
 <g data-saved visibility="hidden"><path d="M-32-14H32V14H-32Z" fill="#ffefc6" stroke="#7b441f" stroke-width="2"/>
 <text y="6" font-size="15" fill="#342316">9 Apr</text></g>`;
   },
 )}`;
}
