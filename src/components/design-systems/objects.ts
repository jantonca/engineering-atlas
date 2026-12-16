import { repeat } from './materials';

export function pool(x: number, y: number, rx: number, ry: number, paint = 'contact') {
  return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${paint})"/>`;
}

export function loom(d: string) {
  return `<g fill="none" stroke-linejoin="round">
    <path d="${d}" stroke="#0c1220" stroke-width="16"/>
    <path d="${d}" stroke="#50566a" stroke-width="12" stroke-dasharray="2 3"/>
    <path d="${d}" stroke="#ffac50" stroke-width="3" transform="translate(-3 -3)"/>
    <path d="${d}" stroke="#55f5df" stroke-width="3"/>
    <path d="${d}" stroke="#d45560" stroke-width="3" transform="translate(3 3)"/>
    <path d="${d}" stroke="#101625" stroke-width="16" stroke-dasharray="8 45"/>
    <path d="${d}" stroke="#98aabc" stroke-width="11" stroke-opacity=".6" stroke-dasharray="1 52"/>
  </g>`;
}

export const brands = ['vantry', 'oriel', 'kestel'] as const;
export const models = ['Vantry Mile', 'Oriel Arc', 'Kestel Wren'];

export function knob() {
  return `<circle cy="5" r="31" fill="#020813"/><circle r="30" fill="url(#steel)"/>
    <circle r="26" fill="url(#rubber)" stroke="#070d18" stroke-width="2"/>
    <path d="${repeat(36, (i) => {
      const a = (i * Math.PI) / 18;
      return `M${28 * Math.sin(a)} ${28 * Math.cos(a)}l${3 * Math.sin(a)} ${3 * Math.cos(a)}`;
    })}" stroke="#091121" stroke-width="1.6"/>
    <circle r="20" fill="url(#rubber)" stroke="#91a6b9"/>
    <path d="M0-23v9" stroke="#fbf7ce" stroke-width="3.5" stroke-linecap="round"/>`;
}

export function modulePart() {
  return `<path d="M-30-11l10-8h47l5 5v22l-8 6H-30Z" fill="#103e4a" stroke="#071729" stroke-width="2"/>
    <path d="M-30-11l10-8h47l-6 8Z" fill="#87e6de"/>
    <path d="M-15-17v-6m9 6v-6m9 6v-6m9 6v-6" stroke="#ffcb65" stroke-width="4"/>
    <rect x="-30" y="-11" width="52" height="25" rx="3" fill="url(#enamel)" stroke="#b1f5eb"/>
    <rect x="-20" y="-6" width="32" height="15" rx="7" fill="#092b33"/>
    <circle cx="4" cy="1" r="6" fill="#feffe4"/>`;
}
