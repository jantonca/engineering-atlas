export const repeat = (count: number, draw: (i: number) => string) =>
  Array.from({ length: count }, (_, i) => draw(i)).join('');

function metal(id: string, colors: string[], direction = '') {
  return `<linearGradient id="${id}" ${direction}>${colors
    .map((color, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${color}"/>`)
    .join('')}</linearGradient>`;
}

const vertical = 'x2="0" y2="1"';
const diagonal = 'x2=".85" y2="1"';
const brass = ['var(--bronze)', 'var(--brass)', '#fff3b6', '#e6a340', '#9c4c1f', '#ffdb82', '#ac5c22'];

function halo(id: string, color: string) {
  return `<radialGradient id="${id}">
    <stop stop-color="${color}"/><stop offset=".45" stop-color="${color}" stop-opacity=".44"/>
    <stop offset="1" stop-color="${color}" stop-opacity="0"/>
  </radialGradient>`;
}

// All grain is baked into small repeating tiles. No filter surfaces on moving parts.
const materials = `
  ${metal('gold', brass)}
  ${metal('gilt', brass, vertical)}
  ${metal('edge', brass, diagonal)}
  ${metal('wood', ['var(--burl)', 'var(--walnut)', 'var(--burl)'], diagonal)}
  ${metal('window', ['var(--glass)', 'var(--window)', '#fff4b1'], vertical)}
  ${metal('emerald', ['#519d84', 'var(--enamel)', '#0d242b'], diagonal)}
  ${metal('bone', ['#fffcda', '#ffd798', '#b8764e'], diagonal)}
  ${metal('sky', ['var(--dusk)', 'var(--horizon)'], vertical)}
  ${metal('depth', ['#10071596', '#10071500', '#ffcb8045'], vertical)}
  ${halo('pool', 'var(--shadow)')}
  ${halo('light', '#ffb044')}
  ${halo('pulse', 'var(--secret)')}
  ${halo('neon', '#ff584a')}
  <pattern id="chips" width="76" height="45" patternUnits="userSpaceOnUse">
    <rect width="76" height="45" fill="var(--stone)"/>
    <path fill="#ffe5b9" opacity=".5" d="M5 2l6 2-4 4zM39 25l-8 3-1-4 5-2zM55 6l-2 3-5-4zM9 36l-4-4 2-1zM65 33l3 5-6-2z"/>
    <path fill="#4e3c46" opacity=".45" d="M19 17l7-2 1 4-9 2zM60 19l4 3-7 2zM40 37l3 3-6 2zM72 9l-4-1 2-5zM2 21l6-2-1 4z"/>
    <path stroke="#832d22" opacity=".5" stroke-width="2" d="M25 39l-4-3M50 32l3-3M33 5l2 4M71 29h3"/>
  </pattern>
  <pattern id="panel" width="77" height="240" patternUnits="userSpaceOnUse">
    <rect width="77" height="240" fill="url(#wood)"/>
    <path d="${repeat(14, (i) => `M${i * 5 + 4} 0c${(i % 3) * 6} 80 -10 140 0 240`)}" fill="none" stroke="#ffb366" stroke-opacity=".13"/>
    <path d="M76 0v240" stroke="var(--etch)" stroke-width="4"/><path d="M2 0v240" stroke="#ffa95f" opacity=".52"/>
  </pattern>
  <pattern id="frost" width="32" height="60" patternUnits="userSpaceOnUse">
    <path fill="none" stroke="#fff5d3" stroke-width="1.4" d="M0 30L16 0l16 30-16 30ZM0 30l16-16 16 16-16 14ZM16 0v60"/>
  </pattern>
  <pattern id="amber" width="9" height="9" patternUnits="userSpaceOnUse">
    <rect width="9" height="9" fill="var(--guest)"/>
    <path d="M-1 1l2-2M0 9l9-9M8 10l2-2" stroke="#c86510" opacity=".48" stroke-width="2"/>
  </pattern>
  <pattern id="brush" width="32" height="8" patternUnits="userSpaceOnUse">
    <path stroke="#fff2cd" stroke-width=".7" stroke-opacity=".42" d="M0 2h12m5 0h15M7 5h17M1 7h30"/>
    <path stroke="#8a4a24" opacity=".35" d="M0 3h28M10 6h18"/>
  </pattern>
  <pattern id="felt" width="42" height="10" patternUnits="userSpaceOnUse">
    <rect width="42" height="10" fill="var(--felt)"/>
    <path stroke="#000" stroke-width="3" d="M0 2h42"/><path stroke="#a4b1b7" opacity=".26" d="M0 4h42"/>
    <path stroke="#ccc" opacity=".13" d="M2 7l5-1m3 2h4m8-1h4m4-1l6 2"/>
  </pattern>`;

// The art is authored here, never taken from a guest. Scope paint servers to one SVG
// so switching layouts cannot resolve a reference into a hidden sibling.
export function drawing(id: string, art: string) {
  return (`<defs>${materials}</defs>` + art).replace(/(id="|url\(#|href="#)/g, `$1${id}-`);
}
