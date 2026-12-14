import { alcove } from './alcove';
import { drawing } from './materials';
import { hall, beam, plate, plinth, post, stud, lever, repeat } from './objects';
import { bird, box, orrery } from './exhibits';
import { ribbon, wand } from './audioGuide';

export function plan(x: number, y: number, scale: number) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <rect x="5" y="6" width="125" height="103" fill="var(--shade)"/>
    <rect width="125" height="103" fill="url(#gilt)" stroke="#4b291b" stroke-width="3"/>
    <rect x="8" y="8" width="109" height="87" fill="#302d2c" stroke="var(--rim)" stroke-width="2"/>
    <rect x="13" y="13" width="99" height="77" fill="#ead4a0"/>
    <path d="M23 26H60V20H80V47H100V79H55V69H23ZM23 48H55V26M55 48H80M64 48V79M36 48V70M81 60H100" fill="#528b89"
      fill-opacity=".55" stroke="#574f3d" stroke-width="3"/>
    <path d="M32 35H67V56H74V69H88" fill="none" stroke="#981e21" stroke-width="3" stroke-dasharray="4 3"/>
    <path d="M97 16l3 10 9 3-9 2-3 10-3-10-9-2 9-3Z" fill="#474032"/>
  </g>`;
}

export function portal(x: number, y: number, scale: number) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M-139 100V-153A139 139 0 0 1 139-153V100" fill="var(--recess)" stroke="url(#gilt)" stroke-width="11"/>
    <path d="M-127 100V-153A127 127 0 0 1 127-153V100" fill="var(--panel)" stroke="var(--sky)" stroke-width="2"/>
    <ellipse cy="-125" rx="134" ry="167" fill="url(#skylight)" opacity=".5"/>
    ${repeat(
      17,
      (index) => `<path transform="rotate(${index * 10 - 80} 0 -153)" d="M0-297v10" stroke="#522e22"
      stroke-width="2"/>`,
    )}
  </g>`;
}

function lectern(x: number, y: number, width: number, height: number, labelSize: number) {
  return `<g transform="translate(${x} ${y})">
    <ellipse cy="48" rx="56" ry="10" fill="url(#shadow)"/>
    <path d="M-5 0H5V36L33 42V46H-33V42L-5 36Z" fill="url(#metal)" stroke="#57341e"/>
    ${plate(-width / 2, -height / 2, width, height, 'Search rooms', labelSize)}
  </g>`;
}

export function gallery(small: boolean) {
  const [width, height, floor] = small ? [370, 420, 190] : [840, 720, 363];
  const [orreryX, orreryY] = small ? [65, 188] : [148, 329];
  const [birdX, birdY] = small ? [185, 110] : [422, 322];
  const [musicX, musicY] = small ? [299, 223] : [704, 362];
  const [signX, signY] = small ? [69, 277] : [131, 534];
  const [leverX, leverY] = small ? [201, 289] : [327, 546];
  const [wandX, wandY] = small ? [324, 339] : [740, 514];
  const [dialogY, dialogScale] = small ? [185, 0.94] : [297, 1.38];
  const birdScale = small ? 0.35 : 0.96;
  const labelSize = small ? 13 : 19,
    labelHeight = small ? 42 : 50;
  const signWidth = small ? 120 : 182,
    removeWidth = small ? 176 : 245,
    switchWidth = small ? 124 : signWidth,
    musicWidth = small ? 130 : signWidth;
  const removeY = birdY + (small ? 32 : 54);
  const studs = small
    ? [
        [51, 326],
        [140, 342],
        [224, 245],
        [185, 211],
      ]
    : [
        [63, 603],
        [226, 580],
        [396, 533],
        [426, 461],
      ];
  const search = 'M' + studs[0].join(' ') + `L${signX} ${signY}`;
  const skip = studs
    .slice(1)
    .map(([x, y]) => `L${x} ${y}`)
    .join('');
  const exit = small ? 'Q99 78 234 -100' : 'Q178 197 476 -170';
  const cancelX = birdX - 57 * dialogScale,
    choiceY = dialogY + 25 * dialogScale;
  return drawing(
    small ? 'hall-p' : 'hall-l',
    `
    ${hall(width, height, floor, small ? 24 : 49)}
    ${portal(birdX, birdY, birdScale)}
    ${plan(small ? 57 : 96, small ? 27 : 48, small ? 0.35 : 0.54)}
    <g transform="translate(${small ? 324 : 797} ${small ? 96 : 230}) scale(${small ? 0.52 : 1.18})">
      ${post(-52, 0, 136)}${post(-11, 0, 140)}
      ${repeat(
        4,
        (index) => `<path d="M-54 0q${index * 12} ${49 + index * 31} 46 0" fill="none"
          stroke="url(#velvet)" stroke-width="9"/>`,
      )}
    </g>
    ${plinth(birdX, birdY, removeWidth + 10, small ? 65 : 114)}
    <path data-exit d="M${birdX} ${birdY}${exit}" fill="none"/>
    <g data-exhibit transform="translate(${birdX} -170)">
      <g transform="scale(${birdScale})">${bird()}</g>
      ${plate(
        -removeWidth / 2,
        removeY - birdY - labelHeight / 2,
        removeWidth,
        labelHeight,
        'Remove Automata Hall',
        labelSize,
      )}
    </g>
    ${plinth(orreryX, orreryY, signWidth + 8, small ? 58 : 116)}
    <g transform="translate(${small ? 56 : orreryX} ${orreryY}) scale(${small ? 0.26 : 0.91})">${orrery()}</g>
    ${plate(orreryX - signWidth / 2, orreryY + (small ? 10 : 27), signWidth, labelHeight, 'Orrery Room', labelSize)}
    ${plinth(musicX, musicY, musicWidth + 4, small ? 65 : 114)}
    <g transform="translate(${musicX} ${musicY}) scale(${small ? 0.28 : 0.85})">${box()}</g>
    ${plate(
      musicX - musicWidth / 2,
      musicY + (small ? 13 : 22),
      musicWidth,
      labelHeight,
      'Music Box Room',
      labelSize,
    )}
    ${studs.map(([x, y]) => stud(x, y)).join('')}
    ${lectern(signX, signY, signWidth, labelHeight, labelSize)}
    <g transform="translate(${leverX} ${leverY})">
      <g transform="scale(${small ? 0.31 : 0.55})">${lever(false)}</g>
      ${plate(-switchWidth / 2, 2, switchWidth, labelHeight, 'Step-free only', labelSize)}
    </g>
    <path data-search d="${search}" fill="none"/>
    <path data-skip d="M${signX} ${signY}${skip}L${birdX} ${removeY}" fill="none"/>
    <path data-cancel d="M${birdX} ${removeY}L${cancelX} ${choiceY}" fill="none"/>
    <path data-lost d="M${birdX + 57 * dialogScale} ${choiceY}Q${birdX} ${removeY} ${birdX} ${birdY}
      q-36-38-15-50t32 18t-14-13"
      fill="none"/>
    ${alcove(birdX, dialogY, dialogScale, small ? 293 : 493, small ? 0.49 : 1)}
    ${beam(-10, height - 32, small ? 88 : 171)}
    <g data-dust transform="translate(${birdX} ${birdY - 55})" fill="#fff5c5">
      ${repeat(
        21,
        (index) => `<circle cx="${((index * 37) % 127) - 64}" cy="${((index * 29) % 98) - 49}"
        r="${0.65 + (index % 3) * 0.35}"/>`,
      )}
    </g>
    ${wand(wandX, wandY, small ? 0.4 : 1)}
    ${ribbon(wandX - (small ? 9 : 19), wandY, small ? 276 : 545, small)}
  `,
  );
}
