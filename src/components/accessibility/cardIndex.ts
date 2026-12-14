import { guide } from './audioGuide';
import { drawing } from './materials';
import { beam, hall, plate, repeat } from './objects';

// IDs belong to catalogue objects. A brass spindle can hold any seven adjacent matches.
export const catalogue = [
  ['0412', 'Mantel clock, 1790'],
  ['0073', 'Clockwork mouse'],
  ['0518', 'Carriage clock'],
  ['1109', 'Clock key'],
  ['0031', 'Lantern clock'],
  ['0284', 'Travel clock'],
  ['0916', 'Skeleton clock'],
  ['0195', 'Clockwork train'],
  ['0663', 'Pocket clock'],
  ['1049', 'Tower clock, 1862'],
  ['0018', 'Kitchen clock'],
  ['0167', 'Clock dial'],
  ['0786', 'Alarm clock'],
];

// The last beat follows nine arrow presses from the first result.
export const lastMatch = 9;

export function projectCards(rotation: number, lift = 1, open = 1, discard = 1, removed = false) {
  const count = 7;
  const front = Math.round(rotation);
  // SVG paints in DOM order. Project onto seven permanent layers, back to front.
  return Array.from({ length: count }, (_, slot) => {
    // Slots turn edge-on at the back. Rebind only the slot crossing that seam.
    const relative = ((slot - (front % count) + count + 3) % count) - 3;
    const absolute = front + relative;
    const index = absolute < 0 ? ((absolute % count) + count) % count : absolute;
    // Seven positions wrap just beyond the visible half-cylinder.
    // The sign change in cos(angle) flips the outer leaf past the tangent.
    const angle = ((relative + front - rotation) * Math.PI) / 6.8;
    const depth = Math.cos(angle);
    const centre = relative === 0;
    const raised = centre ? lift : 0;
    const size = 0.59 + 0.39 * depth + raised * 0.07;
    const falling = centre && discard < 1;
    const y = Math.sin(angle) * 103 - 6 * raised + (falling ? discard ** 2 * 110 : 0);
    const stretch = depth * size * (centre ? 1 : 0.83);
    const opacity = centre && removed ? 0 : (0.58 + 0.42 * depth) * open;
    const tilt = Math.sin(angle) * 10;
    return {
      index,
      opacity: opacity * (falling ? 1 - discard : 1),
      transform: `translate(0 ${y * open}) skewX(${tilt}) scale(${size} ${stretch * open})`,
      depth,
      tilt,
      readable: centre && depth > 0.98 && open > 0.92,
    };
  }).sort((left, right) => left.depth - right.depth);
}

// The far edge recedes toward the axle. Exchange it with the near edge over the top.
export function cardOutline(tilt: number) {
  const top = 110 + tilt * 1.35,
    bottom = 110 - tilt * 1.35;
  return `M-${top} -32H${top}L${bottom} 32H-${bottom}Z`;
}

export function cardNumber(index: number) {
  return `obj-${catalogue[index][0]}   ·   ${index + 1} of 38`;
}

function card(index: number, chosen = false) {
  return `<rect x="-109" y="-27" width="221" height="65" rx="6" fill="#1d0f15" opacity=".58"/>
    <path d="M-110 30V-27Q-110-32-104-32H104Q110-32 110-26V32H-108Z"
      stroke="#a9723e" fill="url(#paper)"/>
    <path d="M-108-29H107M-109-28V29" stroke="#fffee7" stroke-width="2" fill="none"/>
    <path d="M-98-21H98M-98 9H98M-98 26H98" stroke="#849192" stroke-width=".75" opacity=".75"/>
    <path d="M-87-31V31" stroke="#b22b27" opacity=".54"/>
    ${[-1, 1].map((side) => `<circle cx="${side * 97}" cy="-5" r="4" fill="#3e3027" stroke="#ffd889"/>`).join('')}
    <g data-copy text-anchor="middle" fill="#29171e">
      <text data-title font-size="16" y="1" font-weight="700">${catalogue[index][1]}</text>
      <text data-number font-size="13" y="23" font-weight="650">${chosen ? 'Added to tour' : cardNumber(index)}</text>
    </g>`;
}

// The six cards behind the front one expose just their punched, ruled edges.
// Keep type on the front layer so Chrome doesn't reshape text on every turn.
function cardBack(tilt: number) {
  return `<path d="M-151 0H151" stroke="#482818" stroke-width="10"/>
    <path d="M-151-2H151" stroke="url(#metal)" stroke-width="6"/>
    <path data-leaf d="${cardOutline(tilt)}" fill="url(#paper)" stroke="#9f6528" stroke-width="2"/>
    <path d="M-91-20H91M-94 8H94M-91 24H91M-76-31V31" stroke="#845840" opacity=".66"/>
    <path d="M-92-5h.1M92-5h.1" stroke="#3e3027" stroke-linecap="round" stroke-width="9"/>`;
}

function wheel(side: number) {
  return `<g transform="translate(${side * 128} 0) scale(${side} 1)">
    <ellipse cx="9" rx="26" ry="112" fill="url(#metal)" stroke="#481d17" stroke-width="3"/>
    <ellipse rx="24" ry="112" fill="url(#walnut)" stroke="url(#plate)" stroke-width="4"/>
    <ellipse rx="17" ry="99" fill="#253239" stroke="url(#gilt)" stroke-width="4"/>
    <g stroke="url(#plate)" stroke-width="3">
      ${repeat(13, (index) => `<path d="M13 ${(index - 6) * 15}l14 -2"/>`)}
    </g>
    <g transform="scale(.19 1)">
      <g data-spokes stroke="url(#metal)" stroke-width="11">
        ${repeat(5, (index) => `<path transform="rotate(${index * 36})" d="M0-95V95"/>`)}
      </g>
    </g>
    <path d="M9-19H37V19H9Q-1 0 9-19" fill="url(#metal)" stroke="#67421e"/>
    <ellipse cx="37" rx="6" ry="19" fill="url(#plate)"/>
    <path d="M-31 119L-7-4Q10-32 23-3L37 119Z" fill="url(#metal)" stroke="#592516"/>
    <path d="M-20 112L2 23H14L24 112Z" fill="url(#walnut)"/>
    <circle cx="8" r="15" fill="url(#knob)" stroke="#382018" stroke-width="4"/>
  </g>`;
}

function mountWindow(small: boolean) {
  const ghostX = small ? 113 : 341;
  const ghostY = small ? -134 : -115;
  return `<g data-window opacity="1">
    <path d="M-108-112H-122V102H-107M108-112H122V102H107" fill="none" stroke="#3a1508" stroke-width="10"/>
    <path d="M-108-112H-122V102H-107M108-112H122V102H107" fill="none" stroke="url(#plate)" stroke-width="6"/>
    ${plate(-95, -154, 132, 37, '7 mounted', 16)}
    <path d="M-29-118V-111H-122" fill="none" stroke="var(--rim)" stroke-width="3"/>
    <g transform="translate(${ghostX} ${ghostY})">
      <g fill="#121927" stroke="#ddd8c8" stroke-width="1.8" stroke-dasharray="5 4">
        <rect x="-61" y="-25" width="108" height="35" rx="4" opacity=".4"/>
        <rect x="-56" y="-19" width="108" height="35" rx="4" opacity=".68"/>
        <rect x="-51" y="-13" width="108" height="35" rx="4"/>
      </g>
      <text data-ghost class="code" font-size="15" fill="#ffebc7" text-anchor="middle" y="10">obj-${catalogue[0][0]}</text>
    </g>
    <path data-thread fill="none" stroke="#ffcd77" stroke-dasharray="3 2" stroke-linecap="round"
      stroke-width="3" data-x="${ghostX}" data-y="${ghostY + 22}"/>
  </g>`;
}

function arm() {
  return `<g transform="translate(149 46)">
    <g data-pointer transform="rotate(41)">
      <path d="M0-14L-52-11L-80 0L-52 14H0Z" fill="#422014" stroke="#25151a" stroke-width="3"/>
      <path d="M0-16L-53-12L-80 0L-53 10L0 13Z" fill="url(#metal)" stroke="var(--rim)" stroke-width="2"/>
      <path d="M-79 0L-54-10V8Z" fill="#bf2430"/>
      <path d="M-50-3H-21" stroke="#412119" stroke-width="7"/>
      <path d="M-47-2H-20" stroke="#ffec98" stroke-width="2"/>
      <circle cx="-53" cy="-2" r="5" fill="url(#knob)"/>
    </g>
    <circle cy="3" r="25" fill="#281314" stroke="#461b14" stroke-width="3"/>
    <circle r="24" fill="url(#metal)" stroke="var(--rim)" stroke-width="2"/>
    <circle r="18" fill="url(#knob)" stroke="#492a1a" stroke-width="3"/>
    <path d="M-6 6L6 -6" stroke="#4c2418" stroke-width="4"/>
  </g>`;
}

function drum(small: boolean) {
  const layers = projectCards(lastMatch);
  const cards = layers.map(({ index, opacity, transform, tilt }, layer) =>
    `<g data-slot="${layer}" data-object="obj-${catalogue[index][0]}" opacity="${opacity}" transform="${transform}">
      ${layer === layers.length - 1 ? card(index) : cardBack(tilt)}
    </g>`,
  );
  return `<ellipse cy="140" rx="208" ry="56" fill="url(#shadow)"/>
    <rect x="-133" y="-102" width="266" height="208" fill="url(#walnut)" stroke="#2c111b" stroke-width="6"/>
    <path d="M-125-70H125M-125-63H125M-125 72H125M-125 78H125" stroke="url(#plate)" stroke-width="2"/>
    ${wheel(-1)}${wheel(1)}
    <g data-closed text-anchor="middle" opacity="0">
      <path d="M-126-47H126V45H-126Z" fill="url(#walnut)" stroke="url(#metal)" stroke-width="3"/>
      ${plate(-85, -23, 170, 46, 'List closed', 18)}
    </g>
    <g data-drum>${cards.join('')}</g>
    <path d="M-165 106H162L174 130V146H-175V130Z" fill="url(#walnut)" stroke="#45211a" stroke-width="3"/>
    <path d="M-171 112H170M-172 144H172" stroke="url(#plate)" stroke-width="3"/>
    ${mountWindow(small)}
    ${arm()}
    <text data-total y="131" class="inscription" font-size="17" fill="var(--ivory)" text-anchor="middle"/>
    <g data-tag>
      <path d="M143 8L151 109" stroke="url(#metal)" stroke-width="4"/>
      ${plate(-145, 107, 290, 37)}
      <text data-reference class="code engraved" y="130" font-size="13" text-anchor="middle"
        >✓ aria-activedescendant="obj-${catalogue[lastMatch][0]}"</text>
    </g>`;
}

function input() {
  return `<g text-anchor="middle">
    <path d="M-175-39H175V54L165 70H-166L-175 54Z" fill="url(#walnut)" stroke="#472314" stroke-width="3"/>
    <path d="M-174 54H174M-168 64H168" stroke="url(#metal)" stroke-width="4"/>
    <rect x="-139" y="-25" width="278" height="50" rx="24" fill="#122732" stroke="url(#plate)" stroke-width="3"/>
    <g transform="translate(-113 0)">
      <circle r="23" fill="url(#metal)" stroke="#3f2212" stroke-width="3"/>
      <circle r="17" fill="url(#knob)" stroke="#63391e"/>
      <path data-dial d="M0-16V-6" stroke="#4a2716" stroke-width="4" stroke-linecap="round"/>
    </g>
    <text class="inscription" font-size="16" x="-14" y="6" fill="var(--ivory)">Add an object</text>
    <rect x="62" y="-18" width="59" height="36" rx="6" fill="#07101b" stroke="#908576"/>
    <text data-query font-size="20" x="92" y="7" font-weight="650" fill="#ffe19b">clo</text>
    <text data-expanded class="code" font-size="14" y="46" fill="#ffefbd">aria-expanded="true"</text>
  </g>`;
}

export function cardIndex(small: boolean) {
  const [width, x, y, scale] = small ? [370, 185, 157, 0.96] : [1040, 312, 209, 1.2];
  const [clipX, clipY, clipScale] = small ? [148, 492, 1] : [794, 260, 1.52];
  const knobY = y + 184 * scale;
  const arc = small ? 'Q282 224' : 'Q633 42';
  return drawing(
    small ? 'drum-p' : 'drum-l',
    `
    ${hall(width, 620, small ? 196 : 274, small ? 20 : 45)}
    <rect width="100%" height="100%" fill="var(--ambient)" opacity=".55"/>
    <g transform="translate(${x} ${y}) scale(${scale})">${drum(small)}</g>
    <g data-input transform="translate(${x} ${knobY}) scale(${scale})">${input()}</g>
    ${beam(-18, 613, small ? 113 : 190, [x, knobY, 290 * scale, 61 * scale])}
    <g transform="translate(${clipX} ${clipY}) scale(${clipScale})">
      <ellipse cy="48" rx="169" ry="42" fill="url(#shadow)"/>
      <path d="M-125-80H130V52H-125Z" fill="#30121b"/>
      <rect x="-130" y="-85" width="256" height="132" rx="9" fill="url(#walnut)" stroke="url(#plate)" stroke-width="3"/>
      <rect x="-116" y="-38" width="232" height="76" rx="4" fill="#201c24" stroke="#f4c879" stroke-dasharray="4 3"/>
      <text y="-57" class="inscription" font-size="17" text-anchor="middle" fill="var(--ivory)">Your tour</text>
      <text data-vacant opacity="0" y="5" font-size="15" text-anchor="middle" fill="var(--ivory)">Empty</text>
    </g>
    <path data-flight d="M${x} ${y - scale * 6}${arc} ${clipX} ${clipY}" fill="none"/>
    <g data-chosen transform="translate(${clipX} ${clipY}) scale(${clipScale})">${card(0, true)}</g>
    <g transform="translate(${clipX} ${clipY}) scale(${clipScale})">
      <path d="M-31-47H31V-27H-31Z" stroke="#5b311c" stroke-width="2" fill="url(#metal)"/>
      <path d="M-34-27H34" stroke="url(#plate)" stroke-width="6"/>
      <circle cy="-39" r="5" fill="url(#knob)"/>
    </g>
    ${guide(small, 620, `${catalogue[lastMatch][1]}, ${lastMatch + 1} of 38`)}
  `,
  );
}
