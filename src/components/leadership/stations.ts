import { repeat } from './materials';
import { crystalEdge, pin, pots, shadow } from './objects';

// The two benches and the freestanding kiosk share the same diary page.
export function site(small: boolean) {
  return small
    ? {
        w: 384,
        h: 464,
        grower: [295, 97],
        lamps: [34, 34, 34],
        pages: [
          [305, 206],
          [305, 276],
          [305, 346],
        ],
        inbox: [206, 339],
        load: [262, 371],
        van: [278, 432],
        trolley: [277, 446],
        truck: [93, 435],
      }
    : {
        w: 960,
        h: 680,
        grower: [766, 198],
        lamps: [77, 347, 692],
        pages: [
          [182, 390],
          [446, 390],
          [816, 385],
        ],
        inbox: [826, 448],
        load: [727, 480],
        van: [709, 591],
        trolley: [694, 623],
        truck: [228, 599],
      };
}

function calendar(small: boolean, owner = false) {
  const w = owner ? 84 : 55,
    h = owner ? 58 : 47;
  return `<g transform="scale(${small ? 0.615 : 1})">
    <path d="M-${w - 4} -${h}h${2 * w}v${h * 2 + 8}h-${w * 2}Z" fill="var(--shade)"/>
    <rect x="-${w}" y="-${h}" width="${w * 2}" height="${h * 2}" rx="3" fill="url(#stock)" stroke="#e3a964" stroke-width="3"/>
    <rect x="-${w}" y="-${h}" width="${w * 2}" height="${h * 2}" rx="3" fill="url(#fibres)"/>
    <path d="M-${w - 4} -${h - 11}h${w * 2 - 8}" stroke="#7e4c2d" stroke-dasharray="4 3"/>
    <path d="M${w - 16} ${h}l16-16v16Z" fill="#ad6632"/><path d="M${w - 16} ${h}l16-16h-16Z" fill="#fff2cd"/>
    <g fill="var(--pencil)">
      <text y="${owner ? -12 : -6}" font-size="${owner ? 24 : 23}">${owner ? 'Tue 24 Mar' : 'Tue'}</text>
      ${
        owner
          ? '<path d="M-60 0H60M-23 0V46M23 0V46M-60 44H60" fill="none" stroke="#76462d" stroke-width="2"/>'
          : '<text y="28" font-size="41">24</text>'
      }
    </g>
    ${pin(-6, -h + 7)}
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
    </g><text x="-16" y="-93" font-size="${small ? 23 : 25}" fill="#fff2cc">Grower</text>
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
    d = thin ? 20 : 39;
  return `<g transform="translate(${x} ${y})">
    ${shadow(w / 2, h + 9, w * 0.71, 32)}
    <path d="M0 0H${w}V${h}H0Z" fill="url(#wash)"/>
    <path d="M0 0H${w}V${h}H0Z" fill="var(--shade)" opacity=".42"/>
    <path d="M${w} 0l${d} -16v${h}l-${d} 16Z" fill="var(--knot)"/>
    <path d="M-5 0l${d} -${rise}h${w + 8}l-${d} ${rise}Z" fill="var(--slate)" stroke="var(--iron)" stroke-width="3"/>
    <path d="${repeat(Math.floor(w / 32), (i) => `M${i * 32 + 8} 0l${d} -${rise}`)}" stroke="var(--steel)" stroke-width="3"/>
    <path d="M-6 0h${w + 11}l${d} -${rise}v11l-${d} ${rise}h-${w + 11}Z" fill="#25333a"/>
    <path d="M-3 0H${w}l${d} -${rise}" stroke="var(--ice)" stroke-width="4" fill="none"/>
    ${crystalEdge(0, 0, w, 12)}
    <path d="M4 8V${h}M${w - 4} 8V${h}M0 ${h}h${w}" stroke="url(#plank)" stroke-width="12"/>
    <path d="M5 9V${h}M${w - 5} 9V${h}" stroke="#e8b477" stroke-width="2"/>
    <path d="M-6 ${h}h${w + 13}l${d} -16v11l-${d} 16h-${w + 13}Z" fill="var(--slate)" stroke="var(--steel)" stroke-width="2"/>
  </g>`;
}

function bench(x: number, y: number, w: number, name: string, small: boolean) {
  const h = small ? 38 : 49;
  return `<g transform="translate(${x} ${y})">
    <path d="M0 0l14-10h${w}L${w} 0Z" fill="url(#zinc)"/>
    <path d="M0 0h${w}v${h}H0Z" fill="url(#verdigris)" stroke="#101f24" stroke-width="2"/>
    <path d="M${w} 0l14-10v${h}l-14 10Z" fill="#10232a"/>
    <path d="M0 2h${w}M6 ${h - 3}h${w - 12}" stroke="url(#zinc)" stroke-width="4"/>
    <path d="M0 0h${w}v10H0Z" fill="url(#fleck)" opacity=".65"/>
    <text x="${w / 2}" y="${h * 0.5 + (small ? 6 : 9)}" font-size="${small ? 17 : name === 'Kiosks' ? 18 : 26}" fill="#fffad6">${name}</text>
  </g>`;
}

export function stations(small: boolean) {
  const { pages, lamps, inbox } = site(small);
  return `${small ? roof(16, 165, 331, 213, true) : roof(32, 326, 555, 178, false) + roof(648, 319, 257, 185, false)}
    ${small ? '' : '<path d="M310 334V503M675 327V502M879 327V502" stroke="url(#bar)" stroke-width="10"/>'}
    ${pages
      .map(([x, y], i) => {
        const k = i === 2;
        const angle = small ? -90 : -83;
        const s = small ? 0.615 : 1;
        return `<g transform="translate(${lamps[i]} ${y - (small ? 17 : 55)}) scale(${s})">
        <g data-lamp transform="rotate(${angle})">${lamp()}</g>
      </g>
      <g transform="translate(${x} ${y})">
        <ellipse rx="${75 * s}" ry="${65 * s}" data-lit fill="url(#glow)"/>
        ${calendar(small)}
        ${
          k
            ? ''
            : `<g transform="scale(${s})">
          <path data-cross d="M-33 31L32-23M-30-25L34 31" fill="none" stroke="#67281d" stroke-width="6" stroke-linecap="round" pathLength="1" stroke-dasharray="1"/>
        </g>`
        }
      </g>
      ${small ? `<path d="M22 ${y + 33}H341" stroke="url(#lip)" stroke-width="5"/>` : ''}
      ${!k ? pots(small ? (i === 0 ? 160 : 165) : lamps[i], y + (small ? 23 : 63), small ? (i === 0 ? 1 : 4) : 2, small ? 0.49 : 0.78) : ''}
      ${bench(small ? 54 : x - (k ? 144 : 112), y + (small ? -14 : k ? 68 : 63), small ? 85 : k ? 87 : 226, ['Web', 'Trade', 'Kiosks'][i], small)}
    `;
      })
      .join('')}
    <g transform="translate(${small ? 115 : 721} ${small ? 322 : 417}) scale(${small ? 0.46 : 1})">
      <path d="M0 38V4" stroke="url(#zinc)" stroke-width="12"/>
      <rect x="-24" y="-33" width="48" height="39" rx="5" fill="#172634" stroke="#94a9a6" stroke-width="4"/>
      <path d="M-16-25h32v22h-32Z" fill="var(--glass)"/><path d="M-9-18H9M-9-11H4" stroke="#fffaca" stroke-width="4"/>
    </g>
    <g transform="translate(${inbox.join(' ')}) scale(${small ? 0.79 : 1})">
      <path d="M-72 0l12-10H84L72 0Z" fill="#121d24" stroke="var(--steel)" stroke-width="3"/>
      <path d="M-72 0H72V49H-72Z" fill="url(#zinc)"/>
      <path d="M72 0l12-10v47L72 49Z" fill="#39525d"/>
      <text y="31" font-size="17.5" fill="#101923">Next release</text>
    </g>
    <g transform="translate(${small ? '208 206' : '548 396'}) scale(${small ? 0.72 : 1})">
      <path d="M-29-35H29V35H-29Z" fill="#152c2b" stroke="var(--timber)" stroke-width="6"/>
      <g fill="#fffacc">
        <path d="M-16-19v11m8-11v11m8-11v11m8-11v11m-27 0 32-12" stroke="#ffebbb" stroke-width="2"/>
        <text data-tally y="23" font-size="29">38</text>
      </g>
    </g>`;
}
