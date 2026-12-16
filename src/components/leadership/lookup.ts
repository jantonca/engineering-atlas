import { stations, matches, midnight, replayTotal } from './orders';
import { repeat } from './materials';
import { pin, shadow } from './objects';
import { pipe, joint } from './copper';

// Tie the shorter version of the loading-bay tag to the handle at Local.
export function exception(small: boolean) {
  const cord = small ? 'M0 0C-22 8 -13 76 -6 91' : 'M0 0Q62 -17 99 51';
  const shape = 'M-17 -9L9-33H133Q140-33 140-26V26Q140 33 133 33H9L-17 9Z';
  return `<g transform="translate(${small ? '287 167' : '396 240'})">
    <g data-exception>
      <g fill="none" stroke-linecap="round">
        <path d="${cord}" stroke="#492311" stroke-width="6"/>
        <path d="${cord}" stroke="#ffcd75" stroke-width="3"/>
        <ellipse rx="${small ? 10 : 12}" ry="6" transform="rotate(-35)" stroke="#ffcd75" stroke-width="3"/>
      </g>
      <g transform="${small ? 'translate(-6 91) scale(.68)' : 'translate(99 51) rotate(-3)'}">
        <path d="${shape}" transform="translate(3 4)" fill="#28130d" opacity=".7"/>
        <path d="${shape}" fill="url(#stock)" stroke="#713619" stroke-width="4"/>
        <path d="${shape}" fill="url(#fibres)" stroke="#ffdc9c" stroke-width="2"/>
        <path d="M-10 -6L12-27H134V27H12L-10 6Z" stroke="#ab7143" fill="none" stroke-dasharray="4 3" stroke-width="1.6"/>
        <circle r="8" stroke="url(#cast)" stroke-width="4" fill="#422314"/>
        <path d="M-8-7L0 0" stroke="#ffcd75" stroke-width="3"/>
        <path d="M12-25H131V-1H12Z" fill="#76301d"/>
        <text x="72" y="-6" font-size="19" fill="#fff4cc">Exception</text>
        <text x="72" y="20" font-size="19" fill="#371a10">Heated vans</text>
      </g>
    </g>
  </g>`;
}

export function bench(small: boolean, i: number, game = false) {
  const x = small ? 181 : 211 + i * 351,
    y = small ? 76 + 140 * i : 160;
  const s = small ? 0.77 : 1;
  const calendarX = small ? -128 : -154;
  const leverX = small ? 131 : -136;
  const name = stations[i];
  const trade = i === 1;
  const local = game || trade;
  const total = i === 2 ? replayTotal : `${matches[i]} ✓`;
  return `<g transform="translate(${x} ${y})">
    ${small ? pipe('M166 -80V80M166 16H84') + joint(166, 16, true) : pipe('M103 -107V-11H75') + joint(103, -107, true)}
    <g transform="translate(${calendarX} ${small ? 0 : -10}) scale(${small ? 0.83 : 0.9})">
      <g data-local visibility="${local ? 'visible' : 'hidden'}">
        <path d="M-47-52H49V80H-47Z" fill="#1d1417" stroke="#583428" stroke-width="3"/>
        <path d="M-50-59H45V68H-50Z" fill="url(#stock)"/>
        <path data-paper d="M-50-59H45V68H-50Z" fill="${game ? '#d1cfbc' : '#c8c6bd'}" opacity="${trade && !game ? 0 : 1}"/>
        <path d="M-50-59H45V68H-50Z" fill="url(#fibres)"/>
        <g data-tack>${pin(-7, -50)}</g>
        <g fill="#2f1d12">
          <text x="-2" y="-23" font-size="18">8 Apr</text>
          <path d="M-43-16H38V7H-43Z" fill="#bdeeef"/>
          <text data-quiet x="-2" y="2" font-size="17">Hold</text>
          <text x="-2" y="26" font-size="16">Reads</text>
        </g>
        <rect x="-38" y="30" width="72" height="32" rx="5" fill="#2c2521"/>
        <svg x="-37" y="31" width="70" height="30" overflow="hidden">
          <g data-counter fill="#fff1cb" font-size="23">
            <text data-read x="35" y="23">${game ? '—' : trade ? matches[i] : 0}</text><text data-roll x="35" y="53">0</text>
          </g>
        </svg>
      </g>
    </g>
    <g transform="translate(${leverX} ${small ? (trade && !game ? -20 : 2) : 115}) scale(${small ? 0.69 : 0.82})">
      <path d="M-54 15V-45Q0-91 54-45V15Z" fill="#0b312f" stroke="url(#bar)" stroke-width="5"/>
      <path d="M-39-35Q0-69 39-35" stroke="#fcdfa6" fill="none" stroke-width="5" stroke-dasharray="2 5"/>
      <g data-lever transform="rotate(${local ? -41 : 41})">
        <path d="M-6 3L-9-50H9L6 3" fill="url(#bar)" stroke="#401f12" stroke-width="2"/>
        <circle cy="-56" r="14" fill="url(#cast)" stroke="#613118" stroke-width="3"/>
        <ellipse cy="-61" rx="8" ry="4" fill="#fff8b8"/>
      </g>
      <circle r="15" fill="url(#lip)" stroke="#532917" stroke-width="3"/>
      <circle r="7" fill="#302123"/>
      <path d="M-49 18H49V53H-49Z" stroke="url(#lip)" stroke-width="3" fill="#0a3231"/>
      <text data-source fill="#fff0bc" y="43" font-size="21">${local ? 'Local' : 'Feed'}</text>
      ${
        i === 2
          ? `<g data-lockout transform="translate(1500 0)">
        <path d="M-17-3V-18a17 17 0 0 1 34 0V-3" stroke="url(#bar)" stroke-width="9" fill="none"/>
        <rect x="-31" y="-11" width="62" height="38" rx="5" stroke="#612415" stroke-width="3" fill="url(#cast)"/>
        <path d="M0 1V16" stroke="#421714" stroke-width="7" stroke-linecap="round"/>
      </g>`
          : ''
      }
    </g>
    <g transform="scale(${s})">
      ${shadow(0, 84, 150, 27)}
      <path d="M-106-80L-84-98H131L110-80V74L131 55V-98" fill="url(#zinc)" stroke="#10202c" stroke-width="4"/>
      <path d="M110-80L131-98V55L110 74Z" fill="#582e19"/>
      <rect x="-110" y="-83" width="221" height="165" rx="14" fill="url(#bar)" stroke="#552512" stroke-width="5"/>
      <rect x="-108" y="-80" width="216" height="155" rx="12" fill="url(#fibres)" stroke="#ffecac" stroke-width="3"/>
      <rect x="-99" y="-73" width="198" height="119" rx="9" fill="#103437" stroke="#53291c" stroke-width="4"/>
      <text y="-48" font-size="23" fill="#fff0ba">${name}</text>
      <path d="M-93-39H93V11H-93Z" fill="#0a1b20" stroke="#b38555" stroke-width="2"/>
      <clipPath id="display${i}"><rect x="-93" y="-39" width="186" height="50"/></clipPath>
      <g clip-path="url(#display${i})">${game ? '<text data-served y="-5" font-size="24" fill="#fff0c7" visibility="hidden"></text>' : ''}
      <g data-compare visibility="${game ? 'hidden' : 'visible'}">
        ${['Local', 'Feed']
          .map(
            (side, j) => `<g transform="translate(${j ? 46 : -46} 0)">
          <text y="-20" font-size="17" fill="#f9d992">${side}</text>
          <text data-answer y="3" font-size="21" fill="#fef5db">${j || trade ? '9 Apr' : '—'}</text>
         </g>`,
          )
          .join('')}
        <path d="M0-37V10" stroke="#91603f" stroke-width="2"/>
      </g></g>
      <text data-totals y="36" font-size="21" fill="#d8ffc9">${game ? 'Ready' : total}</text>
      ${
        i === 2
          ? `<g data-differences visibility="hidden">
        <text data-wrong x="17" y="36" font-size="21" fill="#ffbba0">${midnight}</text>
        <path d="M34 22l14 14M48 22L34 36" stroke="#ff9a79" stroke-width="4" stroke-linecap="round"/>
      </g>`
          : ''
      }
      <rect x="-92" y="53" width="184" height="20" rx="10" fill="#482316" stroke="#ffe499" stroke-width="3"/>
      <rect x="-83" y="54" width="166" height="12" rx="6" fill="#0a111b"/>
      ${repeat(4, (j) => `<circle cx="${j % 2 ? 91 : -91}" cy="${j < 2 ? -60 : 32}" r="5" fill="url(#cast)"/>`)}
      <path data-route="order${i}" d="M-43 60Q-45 95 0 97Q47 96 43 60" fill="none"/>
      <g data-order visibility="hidden">
        <path d="M-42 0H42V35L30 31L16 35H-42Z" stroke="#773f19" stroke-width="2" fill="#ffedc2"/>
        <text y="24" font-size="19" fill="#2e1b11">9 Apr</text>
      </g>
    </g>
    ${
      i === 2
        ? `<g transform="translate(${small ? 126 : 104} ${small ? -48 : -107}) scale(${small ? 0.55 : 0.78})">
      <g data-bell>
        <circle cy="27" r="10" fill="#723412" stroke="#ffae50" stroke-width="4"/>
        <path d="M-34 24Q-24 16-24-7A24 24 0 0 1 24-7Q24 16 34 24Z" fill="url(#bar)" stroke="#57250c" stroke-width="3"/>
        <ellipse cy="24" rx="35" ry="6" fill="url(#lip)"/>
      </g></g>`
        : ''
    }
  </g>`;
}
