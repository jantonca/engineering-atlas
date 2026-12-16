import { repeat } from './materials';
import { crystalEdge, pin, pots, shadow } from './objects';

// The two benches and the freestanding kiosk share the same diary page.
export function site(small: boolean) {
  return small
    ? {
        w: 384,
        h: 464,
        grower: [295, 97],
        lamps: [30, 30, 35],
        pages: [
          [290, 190],
          [290, 252],
          [299, 349],
        ],
        inbox: [189, 352],
        load: [262, 371],
        van: [278, 432],
        trolley: [277, 446],
        truck: [93, 435],
      }
    : {
        w: 960,
        h: 680,
        grower: [766, 198],
        lamps: [60, 329, 659],
        pages: [
          [227, 390],
          [494, 390],
          [852, 363],
        ],
        inbox: [842, 449],
        load: [727, 480],
        van: [709, 591],
        trolley: [694, 623],
        truck: [228, 599],
      };
}

function calendar(small: boolean, owner = false, kiosk = false) {
  const w = owner ? 84 : 55,
    h = owner ? 58 : 47;
  return `<g transform="scale(${small ? 0.615 : 1})">
    <path d="M-${w - 4} -${h}h${2 * w}v${h * 2 + 8}h-${w * 2}Z" fill="var(--shade)"/>
    <rect x="-${w}" y="-${h}" width="${w * 2}" height="${h * 2}" rx="3" fill="url(#stock)" stroke="#e3a964" stroke-width="3"/>
    <rect x="-${w}" y="-${h}" width="${w * 2}" height="${h * 2}" rx="3" fill="url(#fibres)"/>
    <path d="M-${w - 4} -${h - 11}h${w * 2 - 8}" stroke="#7e4c2d" stroke-dasharray="4 3"/>
    <path d="M${w - 16} ${h}l16-16v16Z" fill="#ad6632"/><path d="M${w - 16} ${h}l16-16h-16Z" fill="#fff2cd"/>
    <g fill="var(--pencil)">
      <text y="${owner ? -12 : -6}" font-size="${owner ? 24 : 22.6}">${owner ? 'Tue 24 Mar' : 'Tue 24'}</text>
      ${
        owner
          ? '<path d="M-60 0H60M-23 0V46M23 0V46M-60 44H60" fill="none" stroke="#76462d" stroke-width="2"/>'
          : '<path d="M-38 3H38M-38 33H38M-13 4V31M13 4V31" stroke="#a86839" stroke-width="2"/>'
      }
    </g>
    <circle cy="-${h - 5}" r="5" fill="#724421" stroke="#ffe5a9"/>
    ${
      kiosk
        ? ''
        : `<g transform="translate(0 ${owner ? 22 : 18})"><g data-band>
      <path d="M-50-16H50V16H-50Z" fill="#bdeeff" stroke="#23556c" stroke-width="2"/>
      <text y="9" x="5" font-size="25" fill="#10213b">Hold</text>
      <g data-pin>${pin(-45, 3)}</g></g></g>`
    }
  </g>`;
}

export function hut(small: boolean) {
  const [x, y] = site(small).grower;
  return `<g transform="translate(${x} ${y}) scale(${small ? 0.615 : 1})">
    ${shadow(0, 100, 223, 32)}
    <path d="M-155-85H121V89H-155Z" fill="url(#wash)"/>
    <path d="M121-85l58-22V66l-58 23Z" fill="var(--knot)"/>
    <path d="M121-80l58-20M121 63l58-21M121-60l58 107" stroke="var(--timber)" stroke-width="6" fill="none"/>
    <path d="M-155-85L-19-157 121-85Z" fill="url(#wash)"/>
    <path d="M-19-157l61-22 140 70-61 24Z" fill="var(--slate)" stroke="var(--iron)" stroke-width="4"/>
    <path d="M-168-82l149-79 151 79 59-24" stroke="#172432" stroke-width="15" fill="none"/>
    <path d="M-168-88l149-79 151 79 59-24" stroke="var(--ice)" stroke-width="5" fill="none"/>
    <path d="M-159 84H123M-151-79V86M115-80V84M-153-78H118" stroke="var(--knot)" stroke-width="11"/>
    <path d="M-142 73V-43a27 27 0 0 1 54 0V73Z" fill="url(#pane)" stroke="#251c1d" stroke-width="5"/>
    <path d="M-142 13H-88M-142-33H-87M-115-70V14" stroke="var(--timber)" stroke-width="4"/>
    <ellipse cx="-109" cy="-17" rx="87" ry="104" fill="url(#glow)" opacity=".72"/>
    ${pots(-136, 82, 2, 0.82)}
    <g transform="${small ? 'translate(-250 40) scale(.8)' : 'translate(0 10)'}"><path d="M-19-161v-48" stroke="var(--iron)" stroke-width="4"/>
    <g transform="translate(-19 -192)">
      <path class="vane" fill="var(--brass)" stroke="#71390f" stroke-width="2" d="M-57 0l24-11v8H23l9-9h20l-9 12 9 12H31l-8-9h-56v8Z"/>
    </g>
    </g><path d="M-76-116H44V-87H-76Z" fill="#39231e"/><text x="-16" y="-93" font-size="${small ? 23 : 25}" fill="#fff2cc">Grower</text>
    <ellipse data-grown rx="132" ry="89" fill="url(#glow)"/>
    ${calendar(false, true)}
    ${crystalEdge(-152, 87, 250, 11)}
  </g>`;
}

function lamp() {
  return `<path d="M0 0v16" stroke="#17222a" stroke-width="6"/>
    <ellipse cy="67" rx="94" ry="98" fill="url(#glow)" opacity=".73"/>
    <path d="M0 19L-69 134H69Z" fill="#ffd062" opacity=".16"/>
    <circle cy="26" r="10" fill="#fff8b6"/>
    <path d="M-23 25L-10 9h20l13 16Z" fill="url(#verdigris)" stroke="#8fc2a0" stroke-width="2"/>
    <ellipse cy="25" rx="23" ry="3.3" fill="#fff49a"/>`;
}

function roof(x: number, y: number, w: number, h: number, thin: boolean) {
  const rise = thin ? 21 : 51,
    d = thin ? 34 : 65;
  return `<g transform="translate(${x} ${y})">
    ${shadow(w / 2, h + 9, w * 0.71, 32)}
    <path d="M0 0H${w}V${h}H0Z" fill="url(#wash)"/>
    <path d="M0 0H${w}V${h}H0Z" fill="var(--shade)" opacity=".42"/>
    <path d="M${w} 0l${d} -16v${h}l-${d} 16Z" fill="#251b20"/>
    <path d="M${w + 6} 3l${d - 11} -18v${h - 10}l-${d - 11} 19ZM${w + 9} 4l${d - 17} ${h - 31}" fill="none" stroke="#603525" stroke-width="6"/>
    <path d="M-5 0l${d} -${rise}h${w + 8}l-${d} ${rise}Z" fill="var(--slate)" stroke="var(--iron)" stroke-width="3"/>
    <path d="${repeat(Math.floor(w / 32), (i) => `M${i * 32 + 8} 0l${d} -${rise}`)}" stroke="var(--steel)" stroke-width="3"/>
    <path d="M-6 0h${w + 11}l${d} -${rise}v11l-${d} ${rise}h-${w + 11}Z" fill="#25333a"/>
    <path d="M-3 0H${w}l${d} -${rise}" stroke="var(--ice)" stroke-width="4" fill="none"/>
    ${crystalEdge(0, 0, w, 12)}
    <path d="M4 8V${h}M${w - 4} 8V${h}M0 ${h}h${w}" stroke="url(#plank)" stroke-width="12"/>
    <path d="M5 9V${h}M${w - 5} 9V${h}" stroke="#e8b477" stroke-width="2"/>
    <path d="M-6 ${h}h${w + 13}l${d} -16v18l-${d} 16h-${w + 13}Z" fill="var(--slate)" stroke="var(--steel)" stroke-width="2"/>
  </g>`;
}

function bench(x: number, y: number, w: number, name: string, small: boolean) {
  const h = small ? 38 : 49;
  return `<g transform="translate(${x} ${y})">
    <path d="M-6 0l24-15h${w + 8}L${w + 3} 0Z" fill="url(#zinc)"/>
    <path d="M0 0h${w}v${h}H0Z" fill="url(#verdigris)" stroke="#101f24" stroke-width="2"/>
    <path d="M${w} 0l24-15v${h}l-24 15Z" fill="#10232a"/>
    <path d="M0 2h${w}M6 ${h - 3}h${w - 12}" stroke="url(#zinc)" stroke-width="4"/>
    <path d="M0 0h${w}v10H0Z" fill="url(#fleck)" opacity=".65"/>
    <path d="M3 7h${w - 6}v${h - 11}H3Z" fill="#0a393c"/><text x="${w / 2}" y="${h * 0.5 + (small ? 6 : 9)}" font-size="${small ? 17 : 26}" fill="#fffad6">${name}</text>
  </g>`;
}

export function canopy(x: number, y: number, w: number, h: number) {
  return `<g transform="translate(${x} ${y})">
    ${shadow(w / 2, h, w * 0.65, 19)}
    <path d="M8 0V${h}M${w - 7} 0V${h}" stroke="url(#bar)" stroke-width="11"/>
    <path d="M6 0V${h}M${w - 8} 0V${h}M10 32L42 0H${w - 44}L${w - 8} 32" stroke="#1a3940" stroke-width="6" fill="none"/>
    <path d="M-7 0L25 -24H${w + 25}L${w} 0Z" fill="var(--slate)" stroke="var(--ice)" stroke-width="5"/>
    <path d="${repeat(Math.floor(w / 23), (i) => `M${i * 23} -1l32-23`)}" stroke="var(--iron)" stroke-width="2"/>
    <path d="M-7 0H${w}l25-24v11L${w} 10H-7Z" fill="#0b3440" stroke="var(--ice)" stroke-width="2"/>
    <path d="M0 0H${w}" stroke="var(--ice)" stroke-width="6"/>
    ${crystalEdge(0, 0, w, 22)}
  </g>`;
}

export function stations(small: boolean) {
  const { pages, lamps, inbox } = site(small);
  const s = small ? 0.615 : 1;
  return `${small ? roof(12, 151, 314, 133, true) : roof(26, 322, 538, 166, false)}
    ${small ? canopy(20, 304, 323, 88) : canopy(655, 298, 260, 223)}
    ${small ? '' : '<path d="M299 330V484" stroke="url(#bar)" stroke-width="12"/>'}
    ${pages
      .map(
        ([, y], i) => `      <g transform="translate(${lamps[i]} ${y - (small ? 31 : 55)}) scale(${s})">
        <g data-lamp transform="rotate(${small ? -90 : -83})">${lamp()}</g>
      </g>
`,
      )
      .join('')}
    ${pages
      .map(
        ([x, y], i) => `
      <g transform="translate(${x} ${y})">
        <ellipse rx="${75 * s}" ry="${65 * s}" data-lit fill="url(#glow)"/>
        ${calendar(small, false, i === 2)}
      </g>
      ${!i && small ? '<path d="M16 221H322" stroke="url(#lip)" stroke-width="5"/>' : ''}
      ${i === 2 ? '' : pots(small ? 164 : lamps[i] + 25, y + (small ? 21 : 57), small ? 3 : 2, small ? 0.43 : 0.76) + bench(small ? 45 : x - 168, y + (small ? -15 : 51), small ? 80 : 218, i ? 'Trade' : 'Web', small)}
    `,
      )
      .join('')}
    <g transform="translate(${small ? '81 390) scale(.66 .41' : '722 519) scale(1 1'})">
      ${shadow(0, 0, 70, 15)}
      <path d="M-44-10h81l16-12v16L37 3h-81Z" fill="url(#zinc)"/>
      <path d="M-23-14V-106H25V-14" fill="url(#bar)" stroke="#182d38" stroke-width="5"/>
      <path d="M37-170l17-12v112L37-57" fill="#1a2931"/>
      <path d="M-44-170l17-12h81l-17 12" fill="url(#zinc)"/>
      <rect x="-46" y="-170" width="86" height="113" rx="10" fill="#10252e" stroke="url(#zinc)" stroke-width="6"/>
      <path d="M-37-159H32V-87H-37Z" fill="url(#verdigris)"/>
      <use href="#sprig" transform="translate(-4 -118) scale(.68)"/>
      <path d="M-25-105H17" stroke="#fff6be" stroke-width="11" stroke-linecap="round"/>
      <path d="M-24-73H18" stroke="var(--glint)" stroke-width="5"/>
      <path d="M-43-53H40V-15H-43Z" fill="#0a393c"/>
      <text y="-23" font-size="${small ? 34 : 21}" transform="scale(${small ? 0.645 : 1} 1)" fill="#fffad6">Kiosks</text>
    </g>
    <g transform="translate(${inbox.join(' ')}) scale(${small ? 0.8 : 1})">
      <path d="M-72 0l12-10H84L72 0Z" fill="#121d24" stroke="var(--steel)" stroke-width="3"/>
      <path d="M-72 0H72V49H-72Z" fill="url(#zinc)"/>
      <path d="M72 0l12-10v47L72 49Z" fill="#39525d"/>
      <path d="M-67 7H67V42H-67Z" fill="#cee0df"/>
      <text y="31" font-size="18" fill="#101923">Next release</text>
    </g>`;
}
