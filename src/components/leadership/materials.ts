export const repeat = (n: number, paint: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => paint(i)).join('');

export function gradient(id: string, stops: string[], axis = '') {
  return `<linearGradient id="${id}" ${axis}>${stops
    .map((color, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${color}"/>`)
    .join('')}</linearGradient>`;
}

export const down = 'x2="0" y2="1"';
export const slant = 'x2=".88" y2="1"';
const brass = ['#652d13', 'var(--brass)', 'var(--glint)', '#efaa40', '#944115', '#ffd376', '#7b3711'];

export function pool(id: string, color: string) {
  return `<radialGradient id="${id}">
    <stop stop-color="${color}"/><stop offset=".48" stop-color="${color}" stop-opacity=".4"/>
    <stop offset="1" stop-color="${color}" stop-opacity="0"/>
  </radialGradient>`;
}

const surfaces = `
  ${gradient('bar', brass)}
  ${gradient('lip', brass, down)}
  ${gradient('cast', ['#fff1a7', '#ffd369', '#aa501e', '#692f17'], slant)}
  ${gradient('zinc', ['var(--steel)', '#e0efec', '#799a9f', '#394e5a'], slant)}
  ${gradient('pot', ['var(--fired)', 'var(--clay)', '#ffa26e', '#c55732', 'var(--fired)'])}
  ${gradient('stock', ['#fff4cd', 'var(--kraft)', '#d59852'], slant)}
  ${gradient('plank', ['var(--knot)', 'var(--timber)', 'var(--knot)'], slant)}
  ${gradient('vault', ['var(--zenith)', 'var(--dawn)'], down)}
  ${gradient('pane', ['var(--slate)', 'var(--glass)', 'var(--heater)', '#ffcf72'], down)}
  ${gradient('verdigris', ['var(--patina)', '#1d615c', '#0c383f', '#061c25'], slant)}
  ${pool('contact', 'var(--shade)')}
  ${pool('glow', '#ffb644')}
  ${pool('cold', 'var(--ice)')}
  <pattern id="wash" width="52" height="154" patternUnits="userSpaceOnUse">
    <rect width="52" height="154" fill="url(#plank)"/>
    <path d="M0 0v154" stroke="#1a1117" stroke-width="5"/>
    <path d="M3 0v154" stroke="#ffda99" stroke-opacity=".42"/>
    <path d="${repeat(11, (i) => `M${6 + i * 4} 0q${(i % 4) - 5} 39 0 72t0 82`)}
      M16 74c-12-26 6-51 3-20s-4 11-4 5M41 138q-14-18-5-36t5 36Z" stroke="#f7bb72" stroke-opacity=".15" fill="none"/>
  </pattern>
  <pattern id="fleck" width="49" height="27" patternUnits="userSpaceOnUse">
    <path fill="#f1feff" opacity=".44" d="M4 6l4-2 3 2-3 5zM22 13l7 1-3 5zM38 6l-3 6 7-5zM4 23h4l-1-2z"/>
    <path fill="#101928" opacity=".35" d="M13 18l2-7 6 1zM28 5l2-3 3 2zM45 24l-6-5-3 3z"/>
  </pattern>
  <pattern id="fibres" width="50" height="26" patternUnits="userSpaceOnUse">
    <path d="M1 2l8 1m9 4h19M5 10h9m8 6 7-1M9 21l10 1m16 2 6-1M42 6h4" stroke="#793b20" opacity=".27"/>
    <path d="M10 4h16M3 19h17m15-6h11M27 22h4" stroke="#fffac4" opacity=".6"/>
  </pattern>
  <g id="sprig">
    <path d="M0 0Q2-24-9-41M0-13L11-32" stroke="#94af61" stroke-width="2.8" fill="none"/>
    <path d="M0-7Q-22-8-24-27Q-5-25 0-7M-5-32Q-22-35-15-51Q-4-47-5-32M4-16Q8-40 24-38Q23-20 4-16" fill="var(--leaf)"/>
    <path d="M-5-32Q-4-54 10-53Q12-37-5-32M0-4Q10-23 23-16Q20-4 0-4" fill="#89af66"/>
    <path d="M-17-21L0-6 18-14M10-24l9-10" fill="none" stroke="#c2cb79" stroke-width="1.4"/>
  </g>
  <g id="seedpot">
    <use href="#sprig" y="-25"/>
    <path d="M-17-29H17L12 0Q0 4-12 0Z" fill="url(#pot)"/>
    <path d="M-20-32Q0-29 20-32V-23Q0-19-20-23Z" fill="url(#pot)" stroke="var(--fired)" stroke-width="2"/>
    <path d="M-18-31Q-4-29 8-30" fill="none" stroke="#ffc994" stroke-width="2"/>
  </g>
  <path id="rime" d="M0 1l12-6-10 2M8-3l3-7m-3 7 7 1M0 1l-5-18m4 13-8-5m7 1 5-6m-6 3-6-3M0 1l-15-4m9 3-5-8M0 1l-4 5" fill="none" stroke="var(--ice)" stroke-width="1.4" stroke-linecap="round"/>
`;

// All markup comes from these drawings. Give each view its own paint servers, even when hidden.
export function drawing(id: string, art: string) {
  return (`<defs>${surfaces}</defs>` + art).replace(/(id="|url\(#|href="#)/g, `$1${id}-`);
}
