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

function card(chosen = false) {
  return `<rect x="-109" y="-27" width="221" height="65" rx="6" fill="#1d0f15" opacity=".58"/>
    <path d="M-110 30V-27Q-110-32-104-32H104Q110-32 110-26V32H-108Z"
      stroke="#a9723e" fill="url(#paper)"/>
    <path d="M-108-29H107M-109-28V29" stroke="#fffee7" stroke-width="2" fill="none"/>
    <path d="M-98-21H98M-98 9H98M-98 26H98" stroke="#849192" stroke-width=".75" opacity=".75"/>
    <path d="M-87-31V31" stroke="#b22b27" opacity=".54"/>
    ${[-1, 1].map((side) => `<circle cx="${side * 97}" cy="-5" r="4" fill="#3e3027" stroke="#ffd889"/>`).join('')}
    <g data-copy text-anchor="middle" fill="#29171e">
      <text data-title font-size="16" y="1" font-weight="700">Mantel clock, 1790</text>
      <text data-number font-size="13" y="23" font-weight="650">${chosen ? 'Added to tour' : '1 of 38'}</text>
    </g>`;
}

// The six cards behind the front one expose just their punched, ruled edges.
// Keep type on the front layer so Chrome doesn't reshape text on every turn.
function cardBack() {
  return `<rect x="-110" y="-32" width="220" height="64" rx="5" fill="url(#paper)" stroke="#a9723e"/>
    <path d="M-98-21H98M-98 9H98M-98 26H98M-87-31V31" stroke="#91665e" opacity=".58"/>
    <path d="M-97-5h.1M97-5h.1" stroke="#3e3027" stroke-linecap="round" stroke-width="8"/>`;
}

function wheel(side: number) {
  return `<g transform="translate(${side * 128} 0) scale(${side} 1)">
    <ellipse cx="9" rx="26" ry="112" fill="url(#metal)" stroke="#481d17" stroke-width="3"/>
    <ellipse rx="24" ry="112" fill="url(#walnut)" stroke="url(#plate)" stroke-width="4"/>
    <ellipse rx="17" ry="99" fill="#253239" stroke="url(#gilt)" stroke-width="4"/>
    <g stroke="url(#plate)" stroke-width="3">
      ${repeat(13, (index) => `<path d="M13 ${(index - 6) * 15}l14 -2"/>`)}
    </g>
    <path d="M9-19H37V19H9Q-1 0 9-19" fill="url(#metal)" stroke="#67421e"/>
    <ellipse cx="37" rx="6" ry="19" fill="url(#plate)"/>
    <path d="M-31 119L-7-4Q10-32 23-3L37 119Z" fill="url(#metal)" stroke="#592516"/>
    <path d="M-20 112L2 23H14L24 112Z" fill="url(#walnut)"/>
    <circle cx="8" r="15" fill="url(#knob)" stroke="#382018" stroke-width="4"/>
  </g>`;
}

function drum() {
  return `<ellipse cy="140" rx="208" ry="56" fill="url(#shadow)"/>
    <rect x="-133" y="-102" width="266" height="208" fill="url(#walnut)" stroke="#2c111b" stroke-width="6"/>
    <path d="M-125-70H125M-125-63H125M-125 72H125M-125 78H125" stroke="url(#plate)" stroke-width="2"/>
    ${wheel(-1)}${wheel(1)}
    <g data-closed text-anchor="middle" opacity="0">
      <path d="M-126-47H126V45H-126Z" fill="url(#walnut)" stroke="url(#metal)" stroke-width="3"/>
      ${plate(-85, -23, 170, 46, 'List closed', 18)}
    </g>
    <g data-drum>${repeat(7, (index) => `<g data-slot="${index}">${index === 6 ? card() : cardBack()}</g>`)}</g>
    <g transform="translate(146 -6)">
      <g data-pointer>
        <path d="M10-11H-16L-51 0L-16 11H10Z" fill="url(#plate)" stroke="#512316" stroke-width="2"/>
        <path d="M-47 0L-18-7V7Z" fill="#ad273b"/>
        <path d="M-29-5L-14-9H4" stroke="var(--ivory)" stroke-width="2"/>
      </g>
      <circle r="12" fill="url(#knob)" stroke="#492a1a" stroke-width="2"/>
      <path d="M-4 4L4 -4" stroke="#4c2418" stroke-width="3"/>
    </g>
    <path d="M-165 106H162L174 130V146H-175V130Z" fill="url(#walnut)" stroke="#45211a" stroke-width="3"/>
    <path d="M-171 112H170M-172 144H172" stroke="url(#plate)" stroke-width="3"/>
    <text data-total y="131" class="inscription" font-size="17" fill="var(--ivory)" text-anchor="middle"/>
    <g data-tag>
      <path d="M143 8L151 109" stroke="url(#metal)" stroke-width="4"/>
      ${plate(-145, 107, 290, 37)}
      <text data-reference class="code engraved" y="130" font-size="13" text-anchor="middle"/>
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
  const [width, x, y, scale] = small ? [370, 185, 126, 1] : [1040, 312, 164, 1.3];
  const [clipX, clipY, clipScale] = small ? [149, 482, 1] : [794, 260, 1.52];
  const knobY = y + 184 * scale;
  const arc = small ? 'Q282 224' : 'Q633 42';
  return drawing(
    small ? 'drum-p' : 'drum-l',
    `
    ${hall(width, 620, small ? 196 : 274, small ? 20 : 45)}
    <rect width="100%" height="100%" fill="var(--ambient)" opacity=".55"/>
    <g transform="translate(${x} ${y}) scale(${scale})">${drum()}</g>
    <g data-input transform="translate(${x} ${knobY}) scale(${scale})">${input()}</g>
    ${beam(-18, 613, small ? 113 : 190)}
    <g transform="translate(${clipX} ${clipY}) scale(${clipScale})">
      <ellipse cy="48" rx="169" ry="42" fill="url(#shadow)"/>
      <path d="M-125-80H130V52H-125Z" fill="#30121b"/>
      <rect x="-130" y="-85" width="256" height="132" rx="9" fill="url(#walnut)" stroke="url(#plate)" stroke-width="3"/>
      <rect x="-116" y="-38" width="232" height="76" rx="4" fill="#201c24" stroke="#f4c879" stroke-dasharray="4 3"/>
      <text y="-57" class="inscription" font-size="17" text-anchor="middle" fill="var(--ivory)">Your tour</text>
      <text data-vacant y="5" font-size="15" text-anchor="middle" fill="var(--ivory)">Empty</text>
    </g>
    <path data-flight d="M${x} ${y - scale * 6}${arc} ${clipX} ${clipY}" fill="none"/>
    <g data-chosen transform="translate(${clipX} ${clipY}) scale(${clipScale})">${card(true)}</g>
    <g transform="translate(${clipX} ${clipY}) scale(${clipScale})">
      <path d="M-31-47H31V-27H-31Z" stroke="#5b311c" stroke-width="2" fill="url(#metal)"/>
      <path d="M-34-27H34" stroke="url(#plate)" stroke-width="6"/>
      <circle cy="-39" r="5" fill="url(#knob)"/>
    </g>
    ${guide(small, 620, 'Tower clock, 1862, 10 of 38')}
  `,
  );
}
