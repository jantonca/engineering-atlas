import { parquet } from './materials';

export const repeat = (count: number, draw: (index: number) => string) =>
  Array.from({ length: count }, (_, index) => draw(index)).join('');

export function hall(width: number, height: number, floor: number, rail: number) {
  const inset = width * 0.08;
  return `<rect width="${width}" height="${floor}" fill="url(#wall)"/>
    <ellipse cx="${width * 0.48}" cy="${floor * 0.23}" rx="${width * 0.55}" ry="${floor}" fill="url(#skylight)"
      opacity=".76"/>
    <rect width="${width}" height="${floor}" fill="url(#grain)"/>
    ${parquet(width, floor, height - floor)}
    <rect y="${floor - 72}" width="${width}" height="72" fill="var(--panel)"/>
    ${repeat(
      9,
      (index) => `<rect x="${(width * index) / 9 + 5}" y="${floor - 62}" width="${width / 9 - 10}"
      height="50" fill="none" stroke="var(--sky)" stroke-opacity=".45"/>`,
    )}
    ${[rail, floor - 76, floor - 9]
      .map(
        (y) => `<path d="M0 ${y + 4}h${width}" stroke="var(--recess)" stroke-width="10"/>
      <path d="M0 ${y}h${width}" stroke="var(--gold)" stroke-width="3"/>
      <path d="M0 ${y - 2}h${width}" stroke="var(--rim)" opacity=".67"/>`,
      )
      .join('')}
    ${[0, 1]
      .map(
        (index) => `<g transform="translate(${index * width} 0) scale(${index ? -1 : 1} 1)">
      <path d="M0 0H${inset}V${floor}L0 ${floor + 62}Z" fill="var(--jamb)"/>
      <path d="M0 ${rail - 14}L${inset} ${rail}M0 ${floor - 27}L${inset} ${floor - 76}
        M0 ${floor + 55}L${inset} ${floor - 6}" stroke="var(--gold)" stroke-width="3"/>
      <g transform="translate(${inset - 10} 0)">
        <rect width="19" height="${floor}" fill="var(--panel)" stroke="var(--recess)" stroke-width="3"/>
        <path d="M4 0V${floor}M9 0V${floor}M14 0V${floor}" stroke="var(--sky)" stroke-opacity=".55" stroke-width="2"/>
        <path d="M-6 0H25V17L19 26H0L-6 17ZM0 ${floor - 18}h19l6 8v10h-31v-10Z" fill="url(#gilt)"/>
      </g></g>`,
      )
      .join('')}`;
}

export function plate(x: number, y: number, width: number, height: number, label = '', size = 16) {
  return `<g transform="translate(${x} ${y})">
    <rect x="-2" y="2" width="${width + 5}" height="${height + 3}" rx="5" fill="#24151b" opacity=".8"/>
    <rect width="${width}" height="${height}" rx="4" fill="url(#plate)" stroke="#6d3716" stroke-width="2"/>
    <path d="M1 ${height - 3}V2H${width - 2}" fill="none" stroke="var(--rim)" stroke-width="2"/>
    <rect x="5" y="5" width="${width - 10}" height="${height - 10}" rx="2" fill="none" stroke="#793e16" opacity=".75"/>
    ${[10, width - 10]
      .map(
        (x) => `<circle cx="${x}" cy="${10}" r="2.35"
      fill="url(#knob)"/>`,
      )
      .join('')}
    ${
      label
        ? `<text class="inscription engraved" x="${width / 2}" y="${height / 2}" dy=".35em" text-anchor="middle"
      font-size="${size}">${label}</text>`
        : ''
    }
  </g>`;
}

export function plinth(x: number, y: number, width: number, height: number) {
  const depth = width * 0.1,
    rise = 0.52 * depth;
  return `<g transform="translate(${x - width / 2} ${y})">
    <ellipse cx="${width * 0.55}" cy="${height}" rx="${width * 0.81}" ry="${depth * 1.7}" fill="url(#shadow)"/>
    <path d="M0 0l${depth} -${rise}h${width}v${height}l-${depth} ${rise}Z" fill="var(--side)"/>
    <path d="M0 0l${depth} -${rise}h${width}l-${depth} ${rise}Z" fill="var(--ivory)"/>
    <rect width="${width}" height="${height}" fill="var(--stone)"/>
    <rect width="${width}" height="${height}" fill="url(#stone)"/>
    <rect width="${width}" height="${height}" fill="url(#veins)"/>
    <path d="M0 0h${width}" stroke="#ffffef" stroke-width="2"/>
    ${[8, height - 10]
      .map(
        (
          y,
        ) => `<path d="M0 ${y + 3}h${width}l${depth} -${rise}" stroke="var(--shade)" stroke-width="5" fill="none"/>
      <path d="M0 ${y}h${width}l${depth} -${rise}" stroke="url(#metal)" stroke-width="4" fill="none"/>`,
      )
      .join('')}
    <ellipse cx="${width * 0.53}" cy="-2" rx="${width * 0.47}" ry="${rise}" fill="url(#shadow)"/>
  </g>`;
}

export function stud(x: number, y: number) {
  return `<g transform="translate(${x} ${y}) scale(1 .56)">
    <circle cy="3" r="13" fill="#32191b"/><circle r="12" fill="url(#metal)"/>
    <circle r="8" fill="url(#knob)" stroke="#6c3b19"/><path d="M-6-3Q-3-7 2-6" stroke="#fffee0" fill="none"
      stroke-width="2"/>
  </g>`;
}

export function beamTransform(originX: number, originY: number, x: number, y: number, stretch = 0) {
  const angle = (Math.atan2(y - originY, x - originX) * 180) / Math.PI;
  const length = Math.hypot(x - originX, y - originY) / 100;
  return `translate(${originX} ${originY}) rotate(${angle}) scale(${length} ${1 + stretch})`;
}

export function beam(x: number, y: number, radius: number, target?: [number, number, number, number]) {
  const [cx, cy, width, height] = target ?? [0, 0, 100, 50];
  return `<g data-light data-x="${x}" data-y="${y}" opacity="${target ? 1 : 0}">
    <g data-beam transform="${beamTransform(x, y, cx, cy)}">
      <path d="M0-5L100 -${radius * 0.58}V${radius * 0.58}L0 5Z" fill="url(#beam)"/>
    </g>
    <g data-pool transform="translate(${cx} ${cy})">
      <circle r="${radius}" fill="url(#light)" opacity=".78"/>
      <g data-ring fill="none" transform="scale(${width / 100} ${height / 50})">
        <rect x="-50" y="-25" width="100" height="50" rx="9" stroke="#8a420c" stroke-width="6"/>
        <rect x="-50" y="-25" width="100" height="50" rx="9" stroke="var(--halo)" stroke-width="3"/>
      </g>
    </g>
  </g>`;
}

export function post(x: number, y: number, height: number) {
  return `<g transform="translate(${x} ${y})">
    <ellipse cy="${height + 4}" rx="32" ry="9" fill="url(#shadow)"/>
    <path d="M-6 0H6V${height - 16}q0 9 16 11v6q-22 7-44 0v-6q16-2 16-11Z" fill="url(#metal)" stroke="#542915"/>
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
    ${[-71, 57].map((x) => `<rect x="${x}" y="-9" width="17" height="9" rx="3" fill="url(#metal)"/>`).join('')}
    <path d="M-58-45l22-56h72l24 56Z" fill="url(#metal)" stroke="#4d2913" stroke-width="3"/>
    <circle cy="-74" r="42" fill="url(#gilt)" stroke="#562714" stroke-width="3"/>
    <circle cy="-74" r="34" fill="#132d33" stroke="var(--rim)" stroke-width="2"/>
    ${repeat(
      13,
      (index) => `<path transform="rotate(${index * 12 - 72} 0 -74)" d="M0-105v${index % 3 ? 4 : 8}"
      stroke="var(--rim)" stroke-width="2"/>`,
    )}
    <g transform="translate(0 -74)">
      <g data-arm transform="rotate(${on ? 43 : -43})">
        <path d="M-8 0l3-76H5L8 0Z" fill="url(#metal)" stroke="#532810" stroke-width="2"/>
        <rect x="-12" y="-94" width="24" height="39" rx="9" fill="url(#walnut)" stroke="#482021" stroke-width="2"/>
        ${repeat(
          6,
          (index) => `<rect x="-13" y="${-90 + 6 * index}" width="26" height="3.4" rx="1.5"
          fill="url(#metal)"/>`,
        )}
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
