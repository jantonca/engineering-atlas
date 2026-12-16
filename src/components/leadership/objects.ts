import { repeat } from './materials';

export function shadow(x: number, y: number, w: number, h: number) {
  return `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="url(#contact)"/>`;
}

export function crystalEdge(x: number, y: number, length: number, n: number) {
  return `<g transform="translate(${x} ${y})">${repeat(
    n,
    (i) =>
      `<use href="#rime" transform="translate(${(i * length) / n} 0) rotate(${((i * 37) % 70) - 30}) scale(${0.3 + ((17 * i) % 8) / 10})"/>`,
  )}</g>`;
}

export function pots(x: number, y: number, n: number, size: number) {
  return `<g transform="translate(${x} ${y}) scale(${size})">
    ${shadow(22 * (n - 1), 1, 26 * n, 8)}
    ${repeat(n, (i) => `<use href="#seedpot" transform="translate(${i * 44} 0) scale(1 ${0.76 + ((i * 41) % 7) / 15})"/>`)}
  </g>`;
}

// A row of seedlings, upright on departure and collapsed over the rim on return.
export function tray(w: number, lost: boolean) {
  return `<g transform="scale(${w / 120})">
    ${shadow(0, 2, 78, 11)}
    <path d="M-59-21L-44-31H64L53-21Z" fill="#25181c" stroke="#d09969" stroke-width="3"/>
    ${repeat(
      5,
      (i) => `<g transform="translate(${i * 22 - 47} -23) scale(.6 ${0.64 + (i % 3) * 0.12})">
      ${
        lost
          ? `<path d="M0 6Q-6-46 15-20" stroke="#26202d" stroke-width="4" fill="none"/>
      <path d="M6-28q25-6 14 25L9-18l-1 6-20-21Q1-35 6-28" fill="#191924" stroke="#8e92a5" stroke-width="1.5"/>`
          : '<use href="#sprig"/>'
      }
    </g>`,
    )}
    <path d="M-59-20H53V0H-59Z" fill="var(--timber)" stroke="#4f2d22" stroke-width="2"/>
    <path d="M-59-20H53V0H-59Z" fill="url(#fibres)"/>
    <path d="M53-20l11-11v21L53 0" fill="var(--knot)"/>
    <path d="M-60-20H53L65-31M-58-10H52" stroke="#e7ad6b" stroke-width="2.5" fill="none"/>
    <path d="M-52-20v20M46-20v20" stroke="url(#bar)" stroke-width="7"/>
  </g>`;
}

export function wheel(x: number, y: number, r: number) {
  return `<g transform="translate(${x} ${y}) scale(${r / 20})">
    <circle r="20" fill="#101320" stroke="#425064" stroke-width="2"/>
    <circle r="12" fill="url(#zinc)" stroke="#030d16" stroke-width="2"/>
    <circle r="6" stroke="#fff7dc" fill="var(--slate)"/>
    <path d="M0-11V-7M-11 0h4M0 7v4M7 0h4" stroke="#344358" stroke-width="3"/>
  </g>`;
}

export function pin(x: number, y: number) {
  return `<g transform="translate(${x} ${y})">
    <path d="M0 0l7 2" stroke="#493329" stroke-width="4"/>
    <circle cx="6" cy="-5" r="7" fill="#ba2521" stroke="#6d1b19"/>
    <circle cx="4" cy="-8" r="2.4" fill="#ffbfa2"/>
  </g>`;
}
