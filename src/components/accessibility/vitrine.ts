import { guide } from './audioGuide';
import { drawing } from './materials';
import { beam, hall, lever, plate, plinth, repeat, stud } from './objects';

// Twelve miniature paintings stay on the wall. The other twelve turn edge-on.
function wall(small: boolean) {
  return repeat(24, (index) => {
    const row = Math.floor(index / 12),
      col = index % 12;
    const x = small ? 31 + 28 * col : 125 + 68 * (col % 3) + row * 654;
    const y = small ? 20 + 31 * row : 65 + 65 * Math.floor(col / 3);
    const paint = ['#ac402d', '#156263', '#364d71', '#8a3c52'][index % 4];
    const turns = (index + row) % 2 === 0;
    return `<g transform="translate(${x} ${y}) scale(${small ? 0.47 : 1})">
      <rect x="-25" y="-29" width="50" height="60" rx="4" fill="var(--recess)" opacity=".72"/>
      <g ${turns ? 'data-card transform="scale(0 1)"' : ''}>
        <rect x="-24" y="-29" width="48" height="58" rx="2" fill="url(#gilt)" stroke="#382114" stroke-width="2"/>
        <rect x="-20" y="-25" width="40" height="50" fill="var(--ivory)" stroke="#9e5928"/>
        <rect x="-16" y="-21" width="32" height="32" fill="${paint}"/>
        <circle cx="${(index % 3) * 7 - 7}" cy="-10" r="6" fill="#ffe58d"/>
        <path d="M-16 0l${(index % 4) * 3 + 5}-9L16 6V11H-16Z" fill="#67af9a"/>
        <path d="M-16 9L6-3L16 3V11H-16Z" fill="#102c38"/>
        <path d="M-12 16h24m-19 4H7" stroke="#88603f" stroke-width="2"/>
      </g>
    </g>`;
  });
}

function glass(width: number, height: number) {
  return `<g transform="translate(${-width / 2} ${-height})">
    <path d="M0 0L23-11H${width + 23}V${height - 11}l-23 11V0Z" fill="url(#pane)" stroke="#c8fbff"
      stroke-opacity=".75"/>
    <rect width="${width}" height="${height}" fill="url(#pane)"/>
    <rect width="${width}" height="${height}" fill="url(#depth)" stroke="#c8fbff" stroke-width="2"/>
    <path d="M3 ${height * 0.47}L${width * 0.31} 3H${width * 0.45}L3 ${height * 0.67}ZM3
      ${height * 0.73}L${width * 0.5} 3H${width * 0.54}L3 ${height * 0.79}Z" fill="#edffff" opacity=".2"/>
    <path d="M${width - 5} ${height * 0.28}L${width * 0.56} ${height - 3}H${width * 0.79}L${width - 5}
      ${height * 0.62}Z" fill="#f4ffff" opacity=".1"/>
    ${[0, width]
      .map(
        (x) => `<rect x="${x - 4}" y="-3" width="8" height="${height + 4}" fill="url(#metal)"/>
      <circle cx="${x}" cy="-4" r="8" fill="url(#knob)"/>`,
      )
      .join('')}
    <path d="M0 0H${width}l23-11" stroke="url(#plate)" stroke-width="5" fill="none"/>
    <path d="M6 4H${width - 7}M9 9v${height * 0.46}" fill="none" stroke="#fff" stroke-width="2"/>
  </g>`;
}

function inscription(width: number, height: number, small: boolean) {
  const left = -width / 2 + 21,
    x = left + (small ? 65 : 93),
    line = height / 3;
  const rows = (values: string[], attrs: string) =>
    `<g ${attrs} class="inscription engraved" font-size="${small ? 16 : 24}">
    ${values
      .map(
        (value, index) => `<text x="${x}" y="${line * (index + 0.5)}" dy=".35em"
      ${index === 2 && attrs === 'data-native' ? 'data-state' : ''}>${value}</text>`,
      )
      .join('')}</g>`;
  return `${plate(-width / 2, 0, width, height)}
    <path d="M${left} ${line}h${width - 42}M${left} ${line * 2}h${width - 42}" stroke="#60330c" opacity=".48"/>
    <defs><clipPath id="letters"><rect data-letters x="${-width / 2}" width="${width}"
      height="${height}"/></clipPath></defs>
    <g clip-path="url(#letters)">
      <g data-fields class="inscription engraved" font-size="${small ? 14 : 18}" opacity=".8">
        ${['Name', 'Role', 'State']
          .map(
            (value, index) => `<text x="${left}" y="${line * (index + 0.5)}"
          dy=".35em">${value}</text>`,
          )
          .join('')}
      </g>
      ${rows(['—', 'generic', '—'], 'data-plain opacity="0"')}
      ${rows(['Step-free only', '<tspan data-role>Toggle button</tspan>', 'Pressed'], 'data-native')}
      <path data-sweep d="M-20 0H9L-9 ${height}H-38Z" fill="#fff" opacity="0"/>
    </g>
    <g data-cloth opacity="0">
      <path d="M${-width / 2 - 7} -9h${width + 14}v${height + 19}Q${width * 0.32} ${height + 5} ${width * 0.16}
        ${height + 15}T0 ${height + 13}Q${-width * 0.23} ${height} ${-width / 2 - 7} ${height + 14}Z"
        fill="url(#velvet)" stroke="#480d24" stroke-width="2"/>
      <path d="M${-width / 2 - 7} ${height + 6}Q${-width * 0.23} ${height - 8} 0 ${height + 5}T${width * 0.16}
        ${height + 7}Q${width * 0.32} ${height - 3} ${width / 2 + 7} ${height + 2}" stroke="url(#plate)"
        stroke-width="3" fill="none"/>
      <path d="M${-width / 2 - 6} -6h${width + 12}" stroke="#ffc1ac" stroke-width="3" opacity=".48"/>
    </g>`;
}

function key(x: number, y: number, label: string, scale: number) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <ellipse cy="31" rx="75" ry="15" fill="url(#shadow)"/>
    <rect x="-58" y="-15" width="116" height="51" rx="9" fill="#181321"/>
    <g data-key="${label}">
      <path d="M-55 23V-7L-48-23H48L55-7V23Q55 30 48 30H-48Q-55 30-55 23" fill="url(#metal)"/>
      <rect x="-49" y="-25" width="98" height="44" rx="7" fill="#162636" stroke="url(#plate)" stroke-width="3"/>
      <rect x="-43" y="-20" width="86" height="33" rx="5" fill="url(#pane)"/>
      <text class="inscription" text-anchor="middle" font-size="21" y="4" fill="#fff9e2">${label}</text>
    </g>
  </g>`;
}

function tag(small: boolean) {
  return `<g data-aria opacity="0" transform="translate(${small ? '136 441' : '73 308'})">
    <path d="${small ? 'M12 4Q40-26 135-17L144 5' : 'M12 6Q106-52 281-54Q246 10 219 3'}"
      fill="none" stroke="url(#metal)" stroke-width="4"/>
    ${plate(0, 0, small ? 168 : 230, small ? 74 : 105)}
    <g class="code engraved" font-size="${small ? 13 : 18}" text-anchor="middle">
      ${['role="button"', 'tabindex="0"', 'aria-pressed="true"']
        .map(
          (attr, index) =>
            `<text x="${small ? 84 : 115}" y="${small ? 23 + index * 19 : 31 + index * 28}">${attr}</text>`,
        )
        .join('')}
    </g>
  </g>`;
}

export function cabinet(small: boolean) {
  const [width, height, centre, base] = small ? [370, 620, 201, 292] : [1040, 620, 520, 272];
  const [face, tall] = small ? [226, 98] : [330, 129];
  const [firstX, firstY, lastX, lastY] = small ? [70, 97, 70, 457] : [180, 459, 783, 459];
  const [start, middle, end] = small
    ? [
        [29, 146],
        [29, 286],
        [29, 414],
      ]
    : [
        [180, 501],
        [520, 501],
        [783, 501],
      ];
  const glassHeight = small ? 144 : 234;
  const path = `M${firstX} ${firstY}L${start}L${middle}L${end}L${lastX} ${lastY}`;
  const [targetX, targetY] = small ? [212, 215] : [531, 154];
  const [signWidth, signHeight] = small ? [116, 36] : [172, 44];
  return drawing(
    small ? 'case-p' : 'case-l',
    `
    ${hall(width, height, small ? 391 : 358, small ? 10 : 38)}
    ${wall(small)}
    <path data-walk d="${path}" stroke="var(--rim)" stroke-opacity=".68" stroke-width="2"
      stroke-dasharray="3 6" fill="none"/>
    <path data-land d="M${lastX} ${lastY}L${targetX} ${targetY}" fill="none"/>
    ${[start, middle, end].map(([x, y]) => stud(x, y)).join('')}
    <rect data-ambient width="100%" height="100%" fill="var(--ambient)"/>
    <g transform="translate(${centre} ${base})">
      <ellipse cy="-92" rx="${face * 0.64}" ry="160" fill="url(#shadow)"/>
      ${plinth(0, 0, face + 20, tall + 43)}
      <ellipse data-warm cy="-93" rx="${face * 0.83}" ry="${glassHeight}" fill="url(#light)"/>
      <g transform="translate(0 -${small ? 38 : 49}) scale(${small ? 0.66 : 1.1})">${lever()}</g>
      ${glass(face - 28, glassHeight)}
      ${plate(-face * 0.44, small ? -43 : -54, face * 0.88, small ? 36 : 47)}
      <text class="inscription engraved" font-size="${small ? 16 : 22}" text-anchor="middle" y="${small ? -19 : -23}">
        Step-free only · <tspan data-on>On</tspan>
      </text>
      <g transform="translate(0 21)">${inscription(face, tall, small)}</g>
      <path data-shade opacity="0" fill="var(--ambient)"
        d="M${-face / 2 - 10} 0l16 -10v-${glassHeight + 4}h${face + 28}V${tall + 31}l-29 12h-${face + 20}Z"/>
      <path data-rim d="M${-face / 2 + 14} -3v-${glassHeight - 3}h${face - 28}v${glassHeight - 3}"
        stroke="var(--halo)" fill="none" stroke-width="3"/>
    </g>
    ${plate(firstX - signWidth / 2, firstY - signHeight / 2, signWidth, signHeight, 'Search rooms', small ? 13 : 18)}
    ${plate(lastX - signWidth / 2, lastY - signHeight / 2, signWidth, signHeight, 'Orrery Room', small ? 13 : 18)}
    ${beam(small ? -20 : 20, height + 20, small ? 115 : 195)}
    ${tag(small)}
    <g data-tab opacity="0">${key(small ? 44 : 220, small ? 212 : 359, 'Tab', small ? 0.68 : 1)}</g>
    <g data-keys>
      ${key(small ? 44 : 793, small ? 212 : 349, 'Space', small ? 0.68 : 1)}
      <g data-enter>${key(small ? 43 : 924, small ? 326 : 349, 'Enter', small ? 0.68 : 1)}</g>
    </g>
    <path data-pulse d="${small ? 'M81 212H100' : 'M755 335Q706 309 681 233'}"
      stroke="var(--halo)" stroke-width="4" fill="none" stroke-linecap="round" pathLength="1" opacity="0"/>
    <g data-impact transform="translate(${small ? '99 212' : '681 233'})" fill="none"
       stroke="var(--halo)" stroke-width="3" opacity="0">
      <path transform="scale(${small ? 1 : -1} 1)" d="M0-16V16M-5-6l-8-9M-5 6l-8 9M-6 0h-11"/>
    </g>
    ${guide(small, height, 'Step-free only, toggle button, pressed')}
  `,
  );
}
