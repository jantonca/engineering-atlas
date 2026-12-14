import { alcove } from './alcove';
import { guide } from './audioGuide';
import { bird, box, orrery } from './exhibits';
import { plan } from './gallery';
import { drawing } from './materials';
import { beam, hall, plate, plinth, stud } from './objects';

function entrance(x: number, y: number, small: boolean) {
  return `<g transform="translate(${x} ${y}) scale(${small ? 0.65 : 1})">
    <path d="M-38 34V-14a38 38 0 0 1 76 0V34Z" fill="var(--recess)" stroke="url(#gilt)" stroke-width="6"/>
    <path d="M-31 34V-14a31 31 0 0 1 62 0V34Z" fill="url(#walnut)"/>
    <path d="M-31 34l18-11v-66a31 31 0 0 1 44 29V34Z" fill="#041924"/>
    <path d="M-47 34H46l9 9H-53Z" fill="url(#stone)"/>
    <circle cx="-19" cy="6" r="4" fill="url(#knob)"/>
    <g data-entrance opacity="0">
      <circle r="95" fill="url(#light)"/>
      <rect x="-46" y="-18" width="92" height="36" fill="#211d22" stroke="var(--rim)" rx="4"/>
      <text class="code" text-anchor="middle" y="7" fill="#ffefae" font-size="21">&lt;body&gt;</text>
    </g>
  </g>`;
}

function stop(index: number, positions: number[][], small: boolean) {
  const [x, y] = positions[index];
  // Start in the final layout. The animation moves both successors back to their original bays.
  const [finalX, finalY] = positions[index > 1 ? index - 1 : index];
  const removed = index === 1;
  const width = small ? 144 : 204,
    height = small ? 56 : 78;
  const name = ['Orrery Room', 'Automata Hall', 'Map Room', 'Music Box Room'][index];
  const exhibit = [orrery, bird, () => plan(-94, -171, 1.5), box][index]();
  const scale = (small ? 0.48 : 1) * [0.78, 0.98, 0.88, 0.88][index];
  const base = y - height / 2 - 11;
  const remove = `<g transform="translate(0 ${y - base})">
    ${plate(-width / 2, -height / 2, width, height)}
    <g text-anchor="middle" class="inscription engraved" font-size="${small ? 15 : 21}">
      <text y="${small ? -4 : -6}">Remove</text>
      <text y="${small ? 14 : 20}">${name}</text>
    </g>
  </g>`;
  return `<g data-stop="${index}" transform="translate(${finalX - x} ${finalY - y})">
    <g data-base opacity="${removed ? 0 : 1}">${plinth(x, base, width + 6, height + 25)}
      ${stud(x, y + height / 2 + 29)}
    </g>
    <g ${removed ? 'data-exhibit opacity="0"' : ''} transform="translate(${x} ${base})">
      <g transform="scale(${scale})">${exhibit}</g>
      ${remove}
    </g>
    </g>`;
}

function emptyTour(x: number, y: number, small: boolean) {
  // The fourth bay is now clear. It holds a separate, opaque miniature of the empty hall.
  return `<g transform="translate(${x} ${y}) scale(${small ? 1 : 1.4})">
    <g data-empty text-anchor="middle">
      <rect x="-82" y="-101" width="164" height="202" rx="9" fill="#20181b" stroke="url(#gilt)" stroke-width="6"/>
      <rect x="-75" y="-94" width="150" height="188" rx="4" fill="#19313a" stroke="var(--rim)"/>
      <text y="-72" class="inscription" font-size="14" fill="var(--ivory)">Last stop gone</text>
      <path d="M-70-10L-46-27H46L70-10M-46-27V-60H46V-27M-22-27V-60M22-27V-60"
        fill="#15232d" stroke="#b5965d" stroke-width="2"/>
      ${[-32, 0, 32].map((offset) => `<ellipse cx="${offset}" cy="-18" rx="7" ry="3" fill="url(#metal)"/>`).join('')}
      <ellipse cy="26" rx="76" ry="34" fill="url(#light)"/>
      <rect x="-74" y="2" width="148" height="48" fill="none" rx="6" stroke="var(--halo)" stroke-width="3"/>
      ${plate(-70, 6, 140, 40, 'My tour is empty', 14)}
      <text y="77" class="code" fill="var(--ivory)" font-size="14">tabindex="-1"</text>
    </g>
  </g>`;
}

export function tourHall(small: boolean) {
  const width = small ? 370 : 1040;
  const positions = small
    ? [
        [89, 209],
        [271, 209],
        [89, 436],
        [271, 436],
      ]
    : [
        [139, 374],
        [392, 374],
        [645, 374],
        [898, 374],
      ];
  const [openerX, openerY] = positions[1],
    [mapX, mapY] = positions[2];
  const [centre, dialogY, scale] = small ? [185, 245, 1] : [520, 257, 1.26];
  const [entryX, entryY] = small ? [42, 43] : [83, 63];
  const [skipX, skipY] = small ? [159, 42] : [260, 63];
  const choiceY = dialogY + 25 * scale;
  const opener = `${openerX} ${openerY}`;
  const remove = `${centre + 57 * scale} ${choiceY}`;
  const [insetX, insetY] = small ? [271, 386] : [896, 219];
  const base = openerY - (small ? 39 : 50);
  const next = small ? 'Q314 265' : 'Q534 475';
  return drawing(
    small ? 'tour-p' : 'tour-l',
    `
    ${hall(width, 620, small ? 343 : 295, small ? 21 : 36)}
    ${positions.map((_, index) => stop(index, positions, small)).join('')}
    <rect width="100%" height="100%" fill="var(--ambient)" opacity=".26"/>
    <rect data-night width="100%" height="100%" fill="#01030b" opacity="0"/>
    ${entrance(entryX, entryY, small)}
    <g data-skip-link opacity="0">
      ${plate(skipX - (small ? 72 : 98), skipY - 21, small ? 144 : 196, 42, 'Skip to content', small ? 15 : 19)}
    </g>
    <path data-exit d="M${openerX} ${base}q${small ? '98 -112 -15 -273' : '-200 -190 35 -456'}" fill="none"/>
    <path data-cancel d="M${opener}L${centre - 57 * scale} ${choiceY}" fill="none"/>
    <path data-return d="M${remove}L${opener}" fill="none"/>
    <path data-next d="M${remove}${next} ${opener}" fill="none"/>
    <path data-skip d="M${entryX} ${entryY}L${skipX} ${skipY}" fill="none"/>
    <path data-map-slide d="M0 0l${(openerX - mapX) * 1.12} ${(openerY - mapY) * 1.12}" fill="none"/>
    <path data-music-slide d="M0 0h${(mapX - positions[3][0]) * 1.12}" fill="none"/>
    ${alcove(centre, dialogY, scale, small ? 382 : 414, small ? 0.5 : 1.09)}
    ${emptyTour(insetX, insetY, small)}
    ${beam(-14, 566, small ? 114 : 220, [openerX, openerY, small ? 154 : 214, small ? 66 : 88])}
    ${guide(small, 620, 'Remove Map Room, button')}
  `,
  );
}
