export const repeat = (n: number, draw: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => draw(i)).join('');

export const down = 'x2="0" y2="1"';
export const slant = 'x2=".85" y2="1"';

export function gradient(id: string, colors: string[], axis = '') {
  return `<linearGradient id="${id}" ${axis}>${colors
    .map((color, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${color}"/>`)
    .join('')}</linearGradient>`;
}

function pool(id: string, color: string) {
  return `<radialGradient id="${id}">
    <stop stop-color="${color}"/><stop offset=".45" stop-color="${color}" stop-opacity=".45"/>
    <stop offset="1" stop-color="${color}" stop-opacity="0"/>
  </radialGradient>`;
}

const surfaces = `
  ${gradient('sky', ['var(--sky)', 'var(--glass)', 'var(--haze)', 'var(--sun)'], down)}
  ${gradient('floor', ['var(--concrete)', 'var(--asphalt)'], down)}
  ${gradient('steel', ['#506275', 'var(--alloy)', '#fffceb', '#a6b7c7', '#4d6077', '#c0d2d6', '#4a566a'])}
  ${gradient('edge', ['#f5fdff', 'var(--alloy)', '#8494a8', '#415269', '#a8c1d5'], slant)}
  ${gradient('rubber', ['#586677', '#222a3c', '#0a1221', '#313847'], down)}
  ${gradient('enamel', ['#8bf8e0', 'var(--signal)', '#056563', '#043536'], slant)}
  ${gradient('window', ['#14344d', 'var(--glass)', '#a9e8fc', '#fff1bd'], down)}
  ${gradient('light', ['#ffe3a289', '#ffb04200'], down)}
  ${pool('contact', 'var(--shade)')}
  ${pool('warm', 'var(--lamp)')}
  ${pool('shine', '#fff8cd')}
  ${pool('led', '#66fff2')}
  <pattern id="brick" width="48" height="18" patternUnits="userSpaceOnUse">
    <rect width="48" height="18" fill="var(--brick)"/>
    <path d="M0 0h24v9H0zM12 9h24v9H12z" fill="#10081b" opacity=".15"/>
    <path d="M0 0H48M0 9H48M0 0V9M24 0V9M12 9v9M36 9v9" stroke="var(--mortar)" fill="none" stroke-width="1.4"/>
    <path d="M27 3h11M1 12h7M16 12h4" stroke="#ffce90" opacity=".26"/>
  </pattern>
  <pattern id="brush" width="48" height="13" patternUnits="userSpaceOnUse">
    <path d="M2 2h29m-15 5h33M6 12h18" stroke="#fff" stroke-opacity=".19"/>
    <path d="M9 4h29m-7 6h17M0 9h9" stroke="#0c1c31" stroke-opacity=".15"/>
  </pattern>
  <pattern id="grit" width="71" height="39" patternUnits="userSpaceOnUse">
    <path d="M3 4h4M25 11h2M59 5h4M11 28h8M51 24h1M29 34h4" stroke="#fff" opacity=".22"/>
    <path d="M17 8h5M4 21h3M39 18h9M57 37h4M55 13h5" stroke="#080b1f" opacity=".31"/>
  </pattern>
  <pattern id="hazard" width="21" height="20" patternUnits="userSpaceOnUse" patternTransform="skewX(-29)">
    <rect width="21" height="20" fill="#202735"/><path d="M0 0h10v20H0Z" fill="#ffbf50"/>
  </pattern>
  <g id="bolt"><circle r="5" fill="url(#edge)" stroke="#172439"/><path d="M-2 2L2-2" stroke="#213645" stroke-width="2"/></g>`;

// All SVG fragments are local constants. Keep paint servers unique across hidden views too.
export function drawing(id: string, art: string) {
  return (`<defs>${surfaces}</defs>` + art).replace(/(id="|url\(#|href="#)/g, `$1${id}-`);
}
