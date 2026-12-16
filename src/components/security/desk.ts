import { drawing } from './materials';
import { felt, glass, hand, hooks, note, shadow } from './objects';
import { bell, clock, picture, press, slot } from './deskObjects';

export function plan(small: boolean) {
  return small
    ? {
        w: 370,
        h: 596,
        floor: 402,
        center: 181,
        top: 201,
        bw: 320,
        bh: 188,
        hookX: 242,
        hookY: 87,
        hookScale: 0.87,
        slotX: 181,
        slotY: 161,
        slotScale: 0.78,
        pressX: 89,
        pressY: 474,
        pressScale: 0.65,
        bellX: 68,
        bellY: 108,
        bellScale: 0.63,
        rawX: 254,
        rawY: 477,
        font: 20.4,
        face: 340,
        scale: 0.79,
      }
    : {
        w: 1020,
        h: 550,
        floor: 355,
        center: 499,
        top: 174,
        bw: 510,
        bh: 271,
        hookX: 865,
        hookY: 145,
        hookScale: 1.35,
        slotX: 499,
        slotY: 117,
        slotScale: 1.13,
        pressX: 125,
        pressY: 279,
        pressScale: 1,
        bellX: 888,
        bellY: 483,
        bellScale: 1.12,
        rawX: 510,
        rawY: 492,
        font: 29,
        face: 376,
        scale: 1.24,
      };
}

function room(small: boolean) {
  const { w, h, floor, hookX, hookY, hookScale, bellX, bellY, bellScale } = plan(small);
  return `<rect width="${w}" height="${h}" fill="url(#panel)"/>
    <path d="M0 15H${w}M0 ${floor - 30}H${w}" stroke="url(#gilt)" stroke-width="9"/>
    ${small ? glass(18, 18, 96, 133) : glass(27, 32, 164, 287) + glass(223, 32, 120, 277) + glass(650, 32, 95, 283)}
    <rect width="${w}" height="${floor}" fill="url(#depth)"/>
    <ellipse cx="${w * 0.51}" cy="${floor * 0.57}" rx="${w * 0.57}" ry="${floor * 0.81}" fill="url(#light)" opacity=".55"/>
    <rect y="${floor}" width="${w}" height="${h - floor}" fill="url(#chips)"/>
    <rect y="${floor}" width="${w}" height="${h - floor}" fill="url(#depth)"/>
    <path d="M0 ${floor}H${w}" stroke="url(#gilt)" stroke-width="8"/>
    <ellipse cx="${small ? 261 : 487}" cy="${floor}" rx="${small ? 100 : 277}" ry="160" fill="url(#light)" opacity=".28"/>
    <path d="M0 ${h - 15}H${w}" stroke="url(#gilt)" stroke-width="24"/>
    <g transform="translate(${hookX} ${hookY}) scale(${hookScale})">
      ${shadow(0, 22, 128, 70)}
      <rect x="-88" y="-92" width="176" height="50" rx="4" fill="url(#emerald)" stroke="url(#edge)" stroke-width="4"/>
      <g font-size="18" fill="var(--cream)"><text class="code" y="-65">localStorage</text></g>
      ${hooks()}
      <g data-read="" opacity="0">
        <circle cx="-38" cy="4" r="70" fill="url(#pulse)" opacity=".62"/>
        <rect x="-74" y="-25" width="72" height="57" rx="10" stroke="var(--secret)" stroke-width="3" fill="none"/>
        <path data-scan="" d="M-71 0H-4" stroke="white" stroke-width="3"/>
      </g>
    </g>
    <g transform="translate(${bellX} ${bellY}) scale(${bellScale})">${bell()}</g>`;
}

export function desk(small: boolean) {
  const {
    center,
    top,
    bw,
    bh,
    hookX,
    hookY,
    hookScale,
    slotX,
    slotY,
    slotScale,
    pressX,
    pressY,
    pressScale,
    rawX,
    rawY,
    font,
    face,
    scale,
  } = plan(small);
  const pinY = top + (small ? 47 : 55);
  const pressAt = `${pressX} ${pressY + 21 * pressScale}`;
  const end = `${slotX} ${slotY - 26 * slotScale}`;
  const read = `${hookX - 77 * hookScale} ${hookY + (small ? 24 : 28)}`;
  const textY = top + bh * 0.52;
  const frame = center - 65 * scale,
    palm = center + 52 * scale;
  const literal = '<img src=x onerror="…">';
  const feed = small ? 'M181 248C20 253 36 119 181 135' : 'M499 229C225 256 202 47 499 81';
  const clockAt = small ? 'translate(260 481) scale(.88)' : 'translate(891 297) scale(1.03)';
  return drawing(
    small ? 'dp' : 'dl',
    `
    ${room(small)}
    ${shadow(center, top + bh, bw * 0.65, bh * 0.18)}
    <g transform="translate(${center - bw / 2} ${top})">${felt(bw, bh, small ? 9 : 17)}</g>
    <g transform="translate(${slotX} ${slotY}) scale(${slotScale})">${slot()}</g>
    <g data-clean="" opacity="0">
      <rect x="-59" y="-21" width="118" height="42" rx="4" fill="var(--cream)" stroke="url(#gold)" stroke-width="3"/>
      <path fill="none" stroke="#302218" stroke-width="4" d="M-47-6h53M-47 6h41"/>
      <g data-stamp=""><circle cx="33" r="17" fill="url(#gold)"/>
      <path d="M24 0l7 6 10-14" fill="none" stroke="#123923" stroke-width="4"/></g>
    </g>
    <g transform="translate(${pressX} ${pressY}) scale(${pressScale})">${press()}</g>
    <g data-token="" opacity="0" transform="${clockAt}">${clock()}</g>
    <g transform="translate(${center} ${pinY}) scale(${scale})" fill="var(--rim)" font-size="23">
      <path d="M-143-5h64M79-5h64" stroke="var(--brass)" stroke-width="3"/>
      <text data-current="" y="6">Front desk</text>
      <text data-legacy="" opacity="0" y="6">Old view</text>
    </g>
    <g fill="#fff9e4">
      <g data-plain="" opacity="0" font-size="${font}"><text class="code" x="${center}" y="${textY + font * 0.4}">&lt;b&gt;Late arrival&lt;/b&gt;</text></g>
      <text data-bold="" x="${center}" y="${textY - font * 0.67}" font-size="${font * 1.32}" style="font-weight:900">Late arrival</text>
      <g data-letters="" font-size="${font}" opacity="0">
        ${[...literal].map((c, i) => `<text class="code" x="${center + (i - (literal.length - 1) / 2) * font * 0.61}" y="${face + font * 0.4}">${c === '<' ? '&lt;' : c}</text>`).join('')}
      </g>
    </g>
    <g data-frame="" opacity="0" transform="translate(${frame} ${face}) scale(${scale * 0.79})">${picture()}</g>
    <g data-hand="" opacity="0"><g transform="scale(${scale * 0.9})">${hand()}</g></g>
    <g data-block="" opacity="0" transform="translate(${palm + 34 * scale} ${face + 4}) scale(${scale})">
      <circle r="21" fill="#b72234" stroke="#fff2cc" stroke-width="3"/>
      <path d="M-9-9L9 9M-9 9L9-9" stroke="white" stroke-width="6"/>
    </g>
    <path data-walk="" d="M${palm} ${face}${small ? 'C334 366 318 333 318 201S301 110 260 110L' : 'C908 449 706 248'} ${read}" fill="none"/>
    <path data-entry="" d="M${rawX} ${rawY}Q${small ? '317 269' : '726 275'} ${center} ${pinY}" fill="none"/>
    <path data-raw="" d="${feed}" fill="none"/>
    <path data-inlet="" d="M${rawX} ${rawY}Q${small ? '160 530' : '132 508'} ${pressAt}" fill="none"/>
    <path data-outlet="" d="M${pressAt}C${small ? '80 363 33 325 51 211Q57 129' : '361 304 204 172 301 111Q356 56'} ${end}" fill="none"/>
    <clipPath id="feed"><rect data-mask="" x="-86" y="-34" width="172" height="68"/></clipPath>
    <g data-note="" transform="translate(${rawX} ${rawY})">
      <g transform="scale(${slotScale})" clip-path="url(#feed)"><g data-written="">${note(158, 60, 'Late arrival')}</g>
        <g data-folded="" opacity="0">${note(158, 60)}</g>
        <g data-pin="" opacity="0"><circle cy="-26" r="8" fill="url(#edge)"/><circle cy="-27" r="4" fill="white"/></g>
      </g>
    </g>
    <g data-inside="" opacity="0">${note(small ? 95 : 143, small ? 42 : 62)}</g>
    <g data-error="" transform="translate(${small ? rawX : 707} ${rawY + (small ? 52 : 0)}) scale(${small ? 0.85 : 1.05})">
      <rect x="-86" y="-29" width="172" height="58" rx="4" fill="#951d2b" stroke="#ffe9bd" stroke-width="2"/>
      <path d="M-67-7l14 14m0-14-14 14" stroke="white" stroke-width="4"/>
      <g font-size="20"><text class="code" x="13" y="7" fill="white">TypeError</text></g>
    </g>
    <g data-retry="" opacity="0" transform="translate(${pressAt})">${note(small ? 68 : 110, small ? 22 : 32)}</g>
`,
  );
}
