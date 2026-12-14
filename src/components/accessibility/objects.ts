import { parquet } from './materials';

export const repeat = (n: number, draw: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => draw(i)).join('');

export function hall(w: number, h: number, floor: number, rail: number) {
  const inset = w * .08;
  return `<rect width="${w}" height="${floor}" fill="url(#wall)"/>
    <ellipse cx="${w*.48}" cy="${floor*.23}" rx="${w*.55}" ry="${floor}" fill="url(#skylight)" opacity=".76"/>
    <rect width="${w}" height="${floor}" fill="url(#grain)"/>
    ${parquet(w, floor, h-floor)}
    <rect y="${floor-72}" width="${w}" height="72" fill="var(--panel)"/>
    ${repeat(9,i => `<rect x="${w*i/9+5}" y="${floor-62}" width="${w/9-10}" height="50" fill="none" stroke="var(--sky)" stroke-opacity=".45"/>`)}
    ${[rail, floor-76, floor-9].map(y => `<path d="M0 ${y+4}h${w}" stroke="var(--recess)" stroke-width="10"/>
      <path d="M0 ${y}h${w}" stroke="var(--gold)" stroke-width="3"/>
      <path d="M0 ${y-2}h${w}" stroke="var(--rim)" opacity=".67"/>`).join('')}
    ${[0,1].map(i => `<g transform="translate(${i*w} 0) scale(${i?-1:1} 1)">
      <path d="M0 0H${inset}V${floor}L0 ${floor+62}Z" fill="var(--jamb)"/>
      <path d="M0 ${rail-14}L${inset} ${rail}M0 ${floor-27}L${inset} ${floor-76}M0 ${floor+55}L${inset} ${floor-6}" stroke="var(--gold)" stroke-width="3"/>
      <g transform="translate(${inset-10} 0)">
        <rect width="19" height="${floor}" fill="var(--panel)" stroke="var(--recess)" stroke-width="3"/>
        <path d="M4 0V${floor}M9 0V${floor}M14 0V${floor}" stroke="var(--sky)" stroke-opacity=".55" stroke-width="2"/>
        <path d="M-6 0H25V17L19 26H0L-6 17ZM0 ${floor-18}h19l6 8v10h-31v-10Z" fill="url(#gilt)"/>
      </g></g>`).join('')}`;
}

export function plate(x: number, y: number, w: number, h: number, label = '', size = 16) {
  return `<g transform="translate(${x} ${y})">
    <rect x="-2" y="2" width="${w+5}" height="${h+3}" rx="5" fill="#24151b" opacity=".8"/>
    <rect width="${w}" height="${h}" rx="4" fill="url(#plate)" stroke="#6d3716" stroke-width="2"/>
    <path d="M1 ${h-3}V2H${w-2}" fill="none" stroke="var(--rim)" stroke-width="2"/>
    <rect x="5" y="5" width="${w-10}" height="${h-10}" rx="2" fill="none" stroke="#793e16" opacity=".75"/>
    ${[10,w-10].map(x => `<circle cx="${x}" cy="${label ? 10 : h/2}" r="2.35" fill="url(#knob)"/>`).join('')}
    ${label ? `<text class="inscription engraved" x="${w/2}" y="${h/2}" dy=".35em" text-anchor="middle" font-size="${size}">${label}</text>` : ''}
  </g>`;
}

export function plinth(x: number, y: number, w: number, h: number) {
  const d = w*.1, rise = .52*d;
  return `<g transform="translate(${x-w/2} ${y})">
    <ellipse cx="${w*.55}" cy="${h}" rx="${w*.81}" ry="${d*1.7}" fill="url(#shadow)"/>
    <path d="M0 0l${d} -${rise}h${w}v${h}l-${d} ${rise}Z" fill="var(--side)"/>
    <path d="M0 0l${d} -${rise}h${w}l-${d} ${rise}Z" fill="var(--ivory)"/>
    <rect width="${w}" height="${h}" fill="var(--stone)"/>
    <rect width="${w}" height="${h}" fill="url(#stone)"/>
    <rect width="${w}" height="${h}" fill="url(#veins)"/>
    <path d="M0 0h${w}" stroke="#ffffef" stroke-width="2"/>
    ${[8,h-10].map(y => `<path d="M0 ${y+3}h${w}l${d} -${rise}" stroke="var(--shade)" stroke-width="5" fill="none"/>
      <path d="M0 ${y}h${w}l${d} -${rise}" stroke="url(#metal)" stroke-width="4" fill="none"/>`).join('')}
    <ellipse cx="${w*.53}" cy="-2" rx="${w*.47}" ry="${rise}" fill="url(#shadow)"/>
  </g>`;
}

export function stud(x: number, y: number) {
  return `<g transform="translate(${x} ${y}) scale(1 .56)">
    <circle cy="3" r="13" fill="#32191b"/><circle r="12" fill="url(#metal)"/>
    <circle r="8" fill="url(#knob)" stroke="#6c3b19"/><path d="M-6-3Q-3-7 2-6" stroke="#fffee0" fill="none" stroke-width="2"/>
  </g>`;
}

export function beam(x: number, y: number, r: number) {
  return `<g data-light data-x="${x}" data-y="${y}" opacity="0">
    <g data-beam><path d="M0-5L100 -${r*.58}V${r*.58}L0 5Z" fill="url(#beam)"/></g>
    <g data-pool>
      <circle r="${r}" fill="url(#light)" opacity=".78"/>
      <g fill="none" stroke-width="3">
        <ellipse rx="${r*.4}" ry="${r*.21}" stroke="#653811"/>
        <ellipse rx="${r*.4}" ry="${r*.21}" stroke="var(--halo)" stroke-width="2"/>
        <ellipse rx="${r*.44}" ry="${r*.24}" stroke="var(--torch)" stroke-dasharray="3 6"/>
      </g>
    </g>
  </g>`;
}

export function post(x: number, y: number, h: number) {
  return `<g transform="translate(${x} ${y})">
    <ellipse cy="${h+4}" rx="32" ry="9" fill="url(#shadow)"/>
    <path d="M-6 0H6V${h-16}q0 9 16 11v6q-22 7-44 0v-6q16-2 16-11Z" fill="url(#metal)" stroke="#542915"/>
    <circle cy="-12" r="13" fill="url(#knob)"/>
    <rect x="-10" width="20" height="6" rx="3" fill="url(#metal)"/>
  </g>`;
}

export function lever(on = true) {
  return `<g>
    <path d="M-88 -7v-28l28-14H102v29L76-7Z" fill="#3b1820" stroke="#190f14" stroke-width="3"/>
    <path d="M-88-35l26-14h164L76-35Z" fill="url(#plate)"/>
    <rect x="-88" y="-35" width="164" height="28" rx="3" fill="url(#walnut)"/>
    <path d="M-87-32H75M-87-11H75" stroke="url(#metal)" stroke-width="3"/>
    ${[-71,57].map(x=>`<rect x="${x}" y="-9" width="17" height="9" rx="3" fill="url(#metal)"/>`).join('')}
    <path d="M-58-45l22-56h72l24 56Z" fill="url(#metal)" stroke="#4d2913" stroke-width="3"/>
    <circle cy="-74" r="42" fill="url(#gilt)" stroke="#562714" stroke-width="3"/>
    <circle cy="-74" r="34" fill="#132d33" stroke="var(--rim)" stroke-width="2"/>
    ${repeat(13,i=>`<path transform="rotate(${i*12-72} 0 -74)" d="M0-105v${i%3?4:8}" stroke="var(--rim)" stroke-width="2"/>`)}
    <g transform="translate(0 -74)">
      <g data-arm transform="rotate(${on ? 43 : -43})">
        <path d="M-8 0l3-76H5L8 0Z" fill="url(#metal)" stroke="#532810" stroke-width="2"/>
        <rect x="-12" y="-94" width="24" height="39" rx="9" fill="url(#walnut)" stroke="#482021" stroke-width="2"/>
        ${repeat(6,i=>`<rect x="-13" y="${-90+6*i}" width="26" height="3.4" rx="1.5" fill="url(#metal)"/>`)}
        <circle cy="-95" r="18" fill="url(#knob)" stroke="#612f0c" stroke-width="2"/>
        <ellipse cx="-7" cy="-104" rx="6" ry="3" transform="rotate(-35 -7 -104)" fill="#fff"/>
      </g>
      <circle r="17" fill="url(#knob)" stroke="var(--gold)" stroke-width="2"/>
      <path d="M-6 5L6-5" stroke="#4d2a15" stroke-width="3"/>
    </g>
    <g transform="translate(-65 -58)">
      <circle r="19" fill="url(#metal)" stroke="#542516" stroke-width="2"/>
      <circle r="14" fill="#102f2b"/>
      <g data-jewel opacity="${+on}"><circle r="52" fill="url(#green)"/><circle r="14" fill="url(#jade)"/></g>
      <ellipse cx="-4" cy="-6" rx="6" ry="3" fill="#fff9"/>
    </g>
  </g>`;
}
