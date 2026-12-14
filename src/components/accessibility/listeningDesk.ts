import { drawing } from './materials';
import { beam, hall, plate } from './objects';
import { wall } from './wall';
import { wand } from './audioGuide';

export const failure = 'Couldn’t save your tour. Try again.';

function scissors(scale: number) {
  return `<g data-scissors opacity="0">
    <g transform="scale(${scale})">
      ${[-1, 1]
        .map(
          (side) => `<g transform="scale(${side} 1)">
        <g data-blade>
          <path d="M-5 6L-12-63Q-10-96 0-103L7-5Z" fill="url(#stone)" stroke="#34434a" stroke-width="2"/>
          <path d="M0-100L6-8L1-7Z" fill="#fff"/>
          <path d="M-5-2L4-3L20 57L7 61Z" fill="url(#metal)" stroke="#7f461e" stroke-width="2"/>
          <ellipse cx="18" cy="80" rx="19" ry="26" stroke="#442211" stroke-width="13" fill="none"/>
          <ellipse cx="18" cy="79" rx="19" ry="26" stroke="url(#plate)" stroke-width="10" fill="none"/>
        </g>
      </g>`,
        )
        .join('')}
      <circle r="12" fill="url(#knob)" stroke="#55351d" stroke-width="2"/>
      <path d="M-5 5L5-5" stroke="#5f3420" stroke-width="3"/>
    </g>
  </g>`;
}

function paper(small: boolean) {
  const [x, y, end, origin, depth] = small ? [178, 316, 28, 323, 196] : [337, 422, 54, 763, -146];
  const half = small ? 29 : 47;
  const width = small ? 314 : 584;
  const size = small ? 16 : 28;
  const curl = small ? 'C109 157 188 59 151 0' : 'Q430 0 288 0';
  const path = `M${origin - x} ${depth}${curl}H${end - x}`;
  const reach = small ? 51 : 77;
  return `<g transform="translate(${x} ${y})" fill="#302118" font-weight="650" font-size="${size}">
    <path d="M${origin - x} ${depth}${curl}" fill="none" stroke="url(#paper)" stroke-width="${2 * half}"/>
    <g data-slip opacity="0">
      <rect x="${end - x}" y="${-half}" width="${width}" height="${half * 2}" fill="url(#paper)"/>
      <path d="M${end - x + 1} -${half}q-25-9-14 ${half * 2 + 4}l14-4" fill="url(#paper)"/>
      <text data-speech text-anchor="middle" dy=".35em" x="${small ? 7 : 8}"/>
      <g text-anchor="middle" font-size="${small ? 15 : 26}">
        ${[11, 4, 2]
          .map(
            (rooms) => `<g data-queue opacity="0">
          <text dy=".35em">${rooms} rooms</text>
          <path d="M${-width / 6} ${-half + 6}v${2 * half - 12}" stroke="#8f7351" stroke-dasharray="3 4"/>
        </g>`,
          )
          .join('')}
      </g>
    </g>
    <g data-split opacity="0">
      ${[-1, 1]
        .map(
          (side) => `<g data-piece>
        <path transform="scale(${side} 1)" d="M0 -${half}h${width / 2}v${2 * half}H0l4-${half}Z" fill="url(#paper)"/>
        <text text-anchor="${side === -1 ? 'end' : 'start'}" dy=".35em">${side === -1 ? '2 rooms ma' : 'tch clo'}</text>
      </g>`,
        )
        .join('')}
    </g>
    <path data-ribbon-path d="${path}" fill="none" stroke="url(#paper)" stroke-width="${2 * half}"/>
    <text data-alert font-size="${small ? 15 : 26}" text-anchor="middle" x="7" dy=".35em">${failure}</text>
    <path data-snip d="M${small ? -135 : -192} ${small ? 193 : 221}Q0 123 0 ${reach}" fill="none"/>
    ${scissors(small ? 0.72 : 1.16)}
  </g>`;
}

export function listeningDesk(small: boolean) {
  const [width, inputX, inputY, tagY] = small ? [370, 185, 115, 184] : [1040, 323, 65, 296];
  const scale = small ? 1 : 1.5;
  return drawing(
    small ? 'listen-p' : 'listen-l',
    `
    ${hall(width, 620, small ? 231 : 347, small ? 27 : 47)}
    <rect width="100%" height="100%" fill="var(--ambient)" opacity=".56"/>
    ${wall(small, true)}
    <g transform="translate(${inputX} ${inputY}) scale(${scale})">
      ${plate(-149, -23, 298, 46)}
      <text class="inscription engraved" font-size="16" x="-132" y="6">Search rooms</text>
      <rect x="-11" y="-17" width="75" height="34" rx="3" fill="#142437"/>
      <text data-typed x="26" y="6" text-anchor="middle" font-size="19" font-weight="700" fill="#fff">clo</text>
      <text data-count class="inscription engraved" font-size="15" x="102" y="5" text-anchor="middle">2 rooms</text>
    </g>
    ${beam(-12, 495, small ? 151 : 251, [inputX, inputY, 308 * scale, 56 * scale])}
    <g transform="translate(${inputX} ${tagY}) scale(${scale})">
      <g data-region>
        <path d="M-155-28H153L160-21V27H-155Z" fill="#071c2a" stroke="url(#gilt)" stroke-width="4"/>
        <text data-live class="code" fill="#ffe2a0" font-size="14" text-anchor="middle" y="-5">role="alert"</text>
        <text data-message fill="#fff7df" font-weight="650" font-size="15" text-anchor="middle" y="17"
          >${failure}</text>
      </g>
    </g>
    ${wand(small ? 332 : 848, small ? 539 : 269, small ? 0.38 : 1.58)}
    ${paper(small)}
  `,
  );
}
