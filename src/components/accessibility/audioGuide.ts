import { repeat } from './objects';

// Origin at the speaker. The ribbon is drawn in the gallery's coordinates.
export function wand(x: number, y: number, scale: number) {
  return `<g transform="translate(${x} ${y}) scale(${scale}) rotate(14)">
    <ellipse cy="80" rx="116" ry="172" fill="url(#shadow)"/>
    <path d="M-63 6A65 65 0 1 1 67 6L51 159Q50 202 6 204Q-39 202-40 164Z" fill="#07131f" stroke="#080f19"
      stroke-width="4"/>
    <path d="M-67 0A65 65 0 1 1 63 0L45 154Q43 191-3 192Q-47 190-48 154Z" fill="url(#metal)"/>
    <path d="M-62 0A60 60 0 1 1 58 0L40 154Q38 186-3 187Q-42 185-43 154Z" fill="#182e38"/>
    <path d="M-55 0L-37 154Q-33 173-12 178" stroke="#668b90" stroke-width="3" fill="none"/>
    <circle cx="-2" r="54" fill="url(#metal)"/>
    <circle cx="-2" r="47" fill="#091725" stroke="#372219" stroke-width="4"/>
    ${repeat(
      11,
      (index) => `<rect x="${-2 - Math.sqrt(1650 - 49 * (index - 5) ** 2)}" y="${-37 + index * 7}"
      width="${Math.sqrt(1650 - 49 * (index - 5) ** 2) * 2}" height="3.8" rx="2" fill="url(#metal)"/>`,
    )}
    <rect x="-39" y="61" width="73" height="21" rx="4" fill="#041d21"/>
    ${repeat(
      14,
      (index) => `<path d="M${-29 + index * 4} 72v${Math.sin(index * 4) * 6}" stroke="#70f5bd"
      stroke-width="3" stroke-linecap="round"/>`,
    )}
    ${repeat(
      12,
      (index) => `<g transform="translate(${((index % 3) - 1) * 22 - 2} ${98 + 20 * Math.floor(index / 3)})">
      <rect x="-9" y="-7" width="18" height="17" rx="6" fill="#06111c"/>
      <rect x="-9" y="-8" width="18" height="14" rx="5" fill="${index === 10 ? '#4ccbab' : 'url(#plate)'}"/>
      <path d="M-4-4h7" stroke="#fff4cf" opacity=".85"/>
    </g>`,
    )}
  </g>`;
}

export function ribbon(x: number, y: number, length: number, small: boolean, scene = false, initial = '…') {
  const dy = small ? 40 : scene ? 80 : 133,
    height = small ? 44 : 70;
  const path = `M0 0C-46 -2 -24 ${dy} -70 ${dy}H-${length}`;
  return `<g transform="translate(${x} ${y})">
    <path data-ribbon-path d="${path}" stroke="url(#paper)" stroke-width="${height}" fill="none"/>
    <g data-curl transform="translate(-${length} ${dy})">
      <path d="M1 -${height / 2}q-33-5-19 ${height + 4}q10-5 19-4Z" fill="url(#paper)"/>
      <path d="M-18 ${height / 2 + 4}q17-9 6-18h-8Z" fill="#c3955c"/>
    </g>
    <text data-speech x="${-(length + 54) / 2}" y="${dy}" dy=".34em" font-size="${small ? (scene ? 13 : 14) : 24}"
      text-anchor="middle" font-weight="650" fill="#302133" style="font-variation-settings:'wdth' 88">${initial}</text>
  </g>`;
}

// The same instrument sits in the foreground of each scroll scene.
export function guide(small: boolean, bottom: number, initial: string) {
  const x = small ? 332 : 957;
  const y = bottom - (small ? 81 : 139);
  return (
    wand(x, y, small ? 0.38 : 0.65) + ribbon(x - (small ? 7 : 13), y, small ? 287 : 676, small, true, initial)
  );
}
