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

function stop(index: number, x: number, y: number, small: boolean) {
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
  return `${plinth(x, base, width + 6, height + 25)}
    <g ${index === 1 ? 'data-exhibit' : ''} transform="translate(${x} ${base})">
      <g transform="scale(${scale})">${exhibit}</g>
      ${remove}
    </g>
    ${stud(x, y + height / 2 + 29)}`;
}

function emptyTour(x: number, y: number, scale: number) {
  return `<g data-empty>
    <rect width="100%" height="100%" fill="#020817" fill-opacity=".76"/>
    <g transform="translate(${x} ${y}) scale(${scale})" text-anchor="middle">
      <rect x="-166" y="-125" width="332" height="250" rx="14" fill="url(#walnut)" stroke="url(#gilt)"
        stroke-width="6"/>
      <rect x="-151" y="-110" width="302" height="220" rx="6" fill="url(#paper)" stroke="#402411"/>
      <path d="M-126-51H126M-126 49H126" stroke="#753813" stroke-width="2"/>
      <text class="inscription engraved" font-size="15" y="-72">After the last stop</text>
      ${plate(-127, -28, 254, 56, 'My tour is empty', 24)}
      <text class="code engraved" font-size="17" y="84">tabindex="-1"</text>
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
  const insetY = small ? 269 : 251;
  const base = openerY - (small ? 39 : 50);
  const next = small ? 'Q310 339 89 436' : 'Q534 497 645 374';
  return drawing(
    small ? 'tour-p' : 'tour-l',
    `
    ${hall(width, 620, small ? 343 : 295, small ? 21 : 36)}
    ${positions.map(([x, y], index) => stop(index, x, y, small)).join('')}
    <rect width="100%" height="100%" fill="var(--ambient)" opacity=".26"/>
    ${entrance(entryX, entryY, small)}
    <g data-skip-link opacity="0">
      ${plate(skipX - (small ? 72 : 98), skipY - 21, small ? 144 : 196, 42, 'Skip to content', small ? 15 : 19)}
    </g>
    <path data-exit d="M${openerX} ${base}q${small ? '98 -112 -15 -273' : '-200 -190 35 -456'}" fill="none"/>
    <path data-cancel d="M${opener}L${centre - 57 * scale} ${choiceY}" fill="none"/>
    <path data-return d="M${remove}L${opener}" fill="none"/>
    <path data-next d="M${remove}${next}" fill="none"/>
    <path data-skip d="M${entryX} ${entryY}L${skipX} ${skipY}" fill="none"/>
    <path data-heading d="M${mapX} ${mapY}L${centre} ${insetY}" fill="none"/>
    ${alcove(centre, dialogY, scale, small ? 382 : 414, small ? 0.5 : 1.09)}
    ${emptyTour(centre, insetY, small ? 1 : 1.5)}
    ${beam(-14, 566, small ? 114 : 220)}
    ${guide(small, 620, 'My tour is empty, heading level 2')}
  `,
  );
}
