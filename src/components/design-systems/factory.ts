import { car, driver, finishes } from './cars';
import { amber, copied, graphite, paper } from './palette';
import { hall } from './hall';
import { drawing, repeat } from './materials';
import { loom, models, modulePart, pool } from './objects';

function store(small: boolean) {
  return `<g transform="translate(${small ? '104 146' : '363 351'})">
    <g transform="scale(${small ? '.8 .435' : '1 1'})">
      <path d="M-104-100H100L114-91V142H-104Z" fill="#11182a"/>
      <path d="M-103-100L-90-107H110L100-100V139H-103Z" fill="url(#enamel)" stroke="#123139" stroke-width="3"/>
      <rect x="-96" y="-64" width="188" height="194" fill="#102330"/>
      ${repeat(6, (r) =>
        repeat(
          4,
          (c) => `<g transform="translate(${c * 46 - 94} ${r * 32 - 62})">
        <rect width="43" height="29" fill="url(#edge)" rx="2"/>
        <path d="M0 2h43v24H0Z" fill="#244757" opacity=".57"/>
        <path d="M12 9H30" stroke="#10182b" stroke-width="7"/><path d="M12 7h18" stroke="#fff3cd" stroke-width="2"/>
      </g>`,
        ),
      )}
      <rect x="-97" y="-31" width="191" height="63" fill="#101426" stroke="var(--signal)" stroke-width="3"/>
      <path d="M-101-98H99M-101-67H99M-99 132H98" stroke="#abede5" stroke-width="3"/>
      <g data-drawer-light>${pool(-2, 1, 152, 113, 'led')}</g>
    </g>
    <text y="${small ? -29 : -76}" font-size="${small ? 15 : 23}" fill="#fcfae7">Parts store</text>
    <g data-drawer>
      <rect x="${small ? -70 : -90}" y="${small ? -23 : -26}" width="${small ? 140 : 180}" height="${small ? 46 : 52}" fill="url(#enamel)" stroke="#b2fff1" stroke-width="3"/>
      <text x="${small ? -21 : -29}" y="${small ? 6 : 9}" font-size="${small ? 18 : 27}" fill="#fff">Switch</text>
      <g transform="translate(${small ? 40 : 51} 1) scale(${small ? 0.57 : 0.88})">${modulePart()}</g>
    </g>
    <g data-patch transform="translate(${small ? 39 : 47} ${small ? 45 : 65})">
      <rect x="-36" y="-21" width="76" height="44" fill="#143535" stroke="#76ead9" stroke-width="2"/>
      <text class="code" y="6" fill="#fffce4" font-size="${small ? 14 : 16}">3.3.1</text>
    </g>
  </g>`;
}

function lamps(small: boolean) {
  const names = ['Portal', 'Dealer', 'App', 'Arc'];
  const radius = small ? 6 : 14;
  return `<g transform="translate(0 ${small ? 219 : 506})">
 ${loom(small ? 'M36 0H350' : 'M35 0H889')}
 ${repeat(20, (i) => {
   const ok = i >= 16;
   const x = small
     ? ok
       ? [208, 257, 301, 338][i - 16]
       : 13 + i * 11.7
     : ok
       ? 573 + (i - 16) * 91
       : 57 + 31 * i;
   return `<g transform="translate(${x} 0)">
    <circle r="${radius + 1}" fill="url(#steel)" stroke="#101728"/>
    <circle data-lamp r="${radius - 1}" fill="${ok ? '#68ffbf' : '#ff7a73'}"/>
    <g data-mark>
      <path d="${ok ? 'M-4 0l3 3 5-6' : 'M-3-3L3 3M-3 3L3-3'}" stroke="#102230" stroke-width="2" fill="none" transform="scale(${small ? 1 : 2.1})"/>
      ${ok ? `<text y="${small ? -14 : 33}" font-size="${small ? 13 : 18}" stroke="#091425" stroke-width="5" paint-order="stroke" fill="#fff">${names[i - 16]}</text>` : ''}
    </g></g>`;
 })}
  </g>`;
}

function bay(small: boolean, i: number) {
  const [x, y] = small
    ? [197, 258 + i * 62]
    : [
        [139, 352],
        [574, 352],
        [779, 352],
      ][i];
  const w = small ? 287 : 197;
  const h = small ? 56 : 204;
  return `<g transform="translate(${x} ${y})">
    <rect x="-${w / 2}" y="-${h / 2}" width="${w}" height="${h}" fill="url(#rubber)" stroke="#122338" stroke-width="4"/>
    <path d="M-${w / 2} -${h / 2}l${small ? 18 : 34} 14V${h / 2 - 22}L-${w / 2} ${h / 2}Z" fill="url(#brick)"/>
    <path d="M-${w / 2} -${h / 2}l${small ? 18 : 34} 14V${h / 2 - 22}L-${w / 2} ${h / 2}Z" fill="#1e1f38" opacity=".62"/>
    <path d="M-${w / 2} ${h / 2}l${small ? 18 : 34}-22H${w / 2}v22Z" fill="var(--concrete)"/>
    <path d="M-${w / 2} ${h / 2}h${w}v7H-${w / 2}Z" fill="url(#edge)" stroke="#16212b" stroke-width="2"/>
    <path d="M-${w / 2 - 14} ${h / 2}l34-22M${w / 2 - 56} ${h / 2}l34-22" stroke="#fff0b4" stroke-width="3"/>
    <path d="M-${w / 2} ${-h / 2}v${h}M${w / 2} ${-h / 2}v${h}" stroke="var(--alloy)" stroke-width="6"/>
    <path d="M-${w / 2} ${h / 2 - 20}v20M${w / 2} ${h / 2 - 20}v20" stroke="#efaa43" stroke-width="7"/>
    <path d="M-${w / 2 - 18} -${h / 2 - 4}h${w - 36}" stroke="#fff6bd" stroke-width="4"/>
    <path d="M-${w / 2 - 19} -${h / 2 - 4}h${w - 38}l21 ${h - 5}h-${w + 4}Z" fill="url(#light)"/>
    <g transform="translate(${small ? '5 1' : '11 -41'})">
      <g class="ambient">${pool(0, 0, small ? 59 : 122, small ? 39 : 86, 'led')}</g>
      <g transform="scale(${small ? 0.48 : 0.9})">
        <rect x="-81" y="-48" width="162" height="94" rx="12" fill="#080f21" stroke="url(#edge)" stroke-width="4"/>
        <rect data-display="${i}" x="-72" y="-40" width="144" height="78" rx="7" fill="${graphite}"/>
        <rect data-outline x="-59" y="-26" width="118" height="50" rx="9" fill="none" stroke="${i === 2 ? copied : amber}" stroke-width="6"/>
        ${
          i === 2
            ? `<path data-detents d="M-34 0H34M-34-10V10M34-10V10" stroke="${paper}" stroke-width="5"/>
        <circle r="11" fill="url(#edge)" stroke="#142330" stroke-width="2"/>`
            : `<rect x="-31" y="-15" width="62" height="29" rx="15" fill="#007771"/>
        <circle cx="15" cy="-1" r="11" fill="#fffedc"/>`
        }
      </g>
    </g>
    <text x="${small ? -85 : 8}" y="${small ? 6 : 22}" font-size="${small ? 13 : 18}" fill="#fffced" stroke="#142030" stroke-width="4" paint-order="stroke">${models[i]}</text>
    <g transform="translate(${small ? '88 17' : '0 85'}) scale(${small ? 0.36 : 0.6})">${car(i)}</g>
  </g>`;
}

function park(small: boolean) {
  return `<g transform="translate(${small ? '84 539' : '268 648'}) scale(${small ? 0.45 : 1.19})">${car(1, true)}</g>
    <g transform="translate(${small ? '58 467' : '129 570'}) scale(${small ? 0.68 : 1})">
      <g data-lock-light>${pool(0, 0, 80, 68, 'warm')}</g>
      <path d="M-12-6v-16a13 13 0 0 1 26 0" stroke="#241b2b" stroke-width="11" fill="none"/>
      <path d="M-12-6v-16a13 13 0 0 1 26 0" stroke="#ffdb76" stroke-width="6" fill="none"/>
      <rect x="-24" y="-9" width="50" height="37" rx="6" fill="#ffca61" stroke="#3b2632" stroke-width="3"/>
      <circle cy="5" r="6" fill="#442a28"/><path d="M0 5v13" stroke="#442a28" stroke-width="6"/>
    </g>
    <g transform="translate(${small ? '191 490' : '514 610'}) rotate(-5)">
      <rect x="-49" y="-49" width="98" height="100" rx="12" fill="#101928" stroke="url(#steel)" stroke-width="3"/>
      <path d="M-12-42h24M-15 44h30" stroke="#99b5be" stroke-width="3" stroke-linecap="round"/>
      <text y="-23" font-size="14" fill="#fff">Lock when I</text>
      <text y="0" font-size="14" fill="#fff">walk away</text>
      <rect data-request x="-21" y="8" width="42" height="22" rx="11" fill="#008778"/>
      <circle data-thumb cx="10" cy="19" r="8" fill="#fff9dd"/>
    </g>
    <g transform="translate(${small ? '316 465' : '909 587'})">
      <path d="M0 0v${small ? 91 : 78}" stroke="#121929" stroke-width="15"/>
      <path d="M-4 0v${small ? 91 : 78}" stroke="var(--alloy)" stroke-width="3"/>
      <rect x="-49" y="-38" width="98" height="76" fill="url(#rubber)" stroke="url(#steel)" stroke-width="4"/>
      <text y="-17" font-size="${small ? 14 : 15}" fill="#fff5d1">Reports</text>
      <text y="26" font-size="${small ? 13 : 14}" fill="#fff5d1" data-reports>2 days</text>
      <text data-tally y="9" fill="#ffbe74" font-size="24">41</text>
    </g>
    <g data-owner transform="${small ? 'translate(328 560) scale(.72)' : 'translate(790 660)'}">${driver()}</g>
    <path data-pointer d="${small ? 'M235 496Q260 517 343 524l-7-6m7 6-9 2' : 'M557 586Q653 550 815 616l-6-7m6 7-9 2'}" stroke="#e4faf7" stroke-width="2" fill="none"/>`;
}

export function factory(small: boolean) {
  const path = small ? 'M104 192H55q-19 0-19 19V412' : 'M363 415v35q0 24 34 24H927';
  return drawing(
    small ? 'works-p' : 'works-w',
    `
    ${finishes}${hall(small)}
    ${small ? `<g transform="translate(202 120)"><path d="M0 0H145V70H0Z" fill="url(#rubber)"/><path d="M0 41H145" stroke="url(#edge)" stroke-width="10"/>${repeat(3, (i) => `<g transform="translate(${24 + i * 47} 26) scale(.68)">${modulePart()}</g>`)}</g>` : ''}
    ${repeat(3, (i) => bay(small, i))}
    ${park(small)}
    ${loom(small ? 'M36 412v9Q17 443 17 466V570' : 'M363 474H79Q34 474 34 506V700')}
    ${loom(small ? 'M36 231V412' : 'M363 450q0 24 34 24H927')}
    ${store(small)}
    ${loom(small ? 'M104 166v8q0 18-18 18H55q-19 0-19 19V231' : 'M363 380V455')}
    ${lamps(small)}
    <path data-route="tray" d="${path}" fill="none"/>
    <path data-belt d="${small ? 'M46 236V391' : 'M413 485H806'}" stroke="#dceef5" stroke-width="4" stroke-dasharray="6 16"/>
    <g data-tray transform="translate(${small ? '36 412' : '927 474'})">
      <g transform="scale(${small ? 0.7 : 1})">
        ${pool(0, 15, 60, 13)}
        <g transform="translate(-18 ${small ? -25 : -14}) scale(.64)">${modulePart()}</g>
        <g transform="translate(17 ${small ? -25 : -14}) scale(.64)">${modulePart()}</g>
        <path d="${small ? 'M-48-26H40l8-6V16l-8 13h-88Z' : 'M-48-13H40l8-8V8l-8 12h-88Z'}" fill="url(#edge)" stroke="#131d2e" stroke-width="2"/>
        <path d="${small ? 'M-45-23H37V26H-45Z' : 'M-45-10H37V17H-45Z'}" fill="#d6e4ec"/>
        <text x="-2" y="${small ? 6 : 10}" font-size="${small ? 18 : 19}" class="code" fill="#081121">3.3.0</text>
      </g>
    </g>`,
  );
}
