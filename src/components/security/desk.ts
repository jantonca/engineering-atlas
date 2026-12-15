import { drawing } from './materials';
import { felt, glass, hand, hooks, note, shadow } from './objects';
import { bell, coin, picture, press, slot } from './deskObjects';

export function plan(small: boolean) {
  return small
    ? {
        w: 370,
        h: 596,
        floor: 359,
        center: 181,
        top: 172,
        bw: 320,
        bh: 177,
        hookX: 242,
        hookY: 110,
        hookScale: 1.05,
        slotX: 268,
        slotY: 416,
        slotScale: 0.78,
        pressX: 89,
        pressY: 461,
        pressScale: 0.74,
        bellX: 68,
        bellY: 131,
        bellScale: 0.63,
        rawX: 268,
        rawY: 511,
        font: 18,
        face: 294,
        scale: 0.79,
      }
    : {
        w: 1020,
        h: 550,
        floor: 355,
        center: 499,
        top: 174,
        bw: 510,
        bh: 263,
        hookX: 865,
        hookY: 145,
        hookScale: 1.35,
        slotX: 499,
        slotY: 106,
        slotScale: 1.13,
        pressX: 125,
        pressY: 300,
        pressScale: 1,
        bellX: 888,
        bellY: 419,
        bellScale: 1.12,
        rawX: 510,
        rawY: 492,
        font: 29,
        face: 359,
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
  const start = `${rawX} ${rawY}`,
    pressAt = `${pressX} ${pressY + 20 * pressScale}`;
  const end = `${slotX} ${slotY - 6}`;
  const read = `${hookX - 77 * hookScale} ${hookY + 9}`;
  const textY = top + bh * 0.424;
  const frame = center - 65 * scale,
    palm = center + 52 * scale;
  const literal = '<img src=x onerror="…">';
  const token = small ? '70 68' : '888 274';
  return drawing(
    small ? 'dp' : 'dl',
    `
    ${room(small)}
    ${shadow(center, top + bh, bw * 0.65, bh * 0.18)}
    <g transform="translate(${center - bw / 2} ${top})">
      ${felt(bw, bh, small ? 9 : 17)}
      <g transform="translate(${bw / 2} ${small ? 37 : 50}) scale(${scale})">
        <path d="M-144-6h60m168 0h60M-131 0h42m178 0h42" stroke="var(--brass)" stroke-width="2"/>
        <text data-current="" fill="var(--rim)" font-size="21">Front desk</text>
        <text data-legacy="" opacity="0" fill="var(--rim)" font-size="21">Old view</text>
      </g>
    </g>
    <g transform="translate(${pressX} ${pressY}) scale(${pressScale})">
      ${press()}
    </g>
    <g transform="translate(${slotX} ${slotY}) scale(${slotScale})">
      ${slot()}
    </g>
    <g fill="#fff9e4">
      <text data-plain="" opacity="0" x="${center}" y="${textY}" font-size="${font * 1.54}" style="font-weight:440">Late arrival</text>
      <text data-bold="" x="${center}" y="${textY}" font-size="${font * 1.65}" style="font-weight:900">Late arrival</text>
      <g data-letters="" font-size="${font}" opacity="0">
        ${[...literal].map((c, i) => `<text class="code" x="${center + (i - (literal.length - 1) / 2) * font * 0.61}" y="${face + font * 0.4}">${c === '<' ? '&lt;' : c}</text>`).join('')}
      </g>
    </g>
    <g data-seal="" transform="translate(${center} ${face + 5}) scale(${scale})">
      <rect x="-126" y="-32" width="252" height="64" rx="5" fill="#0c433b" stroke="url(#gold)" stroke-width="3"/>
      <path d="M-105 0l9 10 16-23" fill="none" stroke="#9affc1" stroke-width="6"/>
      <g font-size="23"><text class="code" x="18" y="8" fill="#fff7dd">TrustedHTML</text></g>
    </g>
    <g data-frame="" opacity="0" transform="translate(${frame} ${face}) scale(${scale * 0.79})">${picture()}</g>
    <g data-hand="" opacity="0"><g transform="scale(${scale})">${hand()}</g></g>
    <g data-block="" opacity="0" transform="translate(${palm + 34 * scale} ${face + 4}) scale(${scale})">
      <circle r="21" fill="#b72234" stroke="#fff2cc" stroke-width="3"/>
      <path d="M-9-9L9 9M-9 9L9-9" stroke="white" stroke-width="6"/>
    </g>
    <g data-token="" opacity="0" transform="translate(${token})"><g transform="scale(${small ? 0.74 : 0.97})">${coin()}</g></g>
    <path data-walk="" d="M${palm} ${face}Q${small ? '329 253' : '689 356'} ${read}" fill="none"/>
    <path data-entry="" d="M${start}Q${small ? '41 455' : '289 402'} ${center} ${textY}" fill="none"/>
    <path data-raw="" d="M${start}C${small ? '324 402 259 300' : '908 349 494 -72'} ${end}" fill="none"/>
    <path data-refuse="" d="M${start}C${small ? '324 402 259 300' : '908 349 494 -72'} ${slotX} ${slotY - (small ? 32 : 44)}" fill="none"/>
    <path data-inlet="" d="M${start}Q${small ? '128 515' : '195 509'} ${pressAt}" fill="none"/>
    <path data-outlet="" d="M${pressAt}C${small ? '135 452' : '246 256'} ${small ? '267 283' : '350 -44'} ${end}" fill="none"/>
    <clipPath id="feed"><rect data-mask="" x="-86" y="-34" width="172" height="68"/></clipPath>
    <g data-note="" transform="translate(${start})">
      <g transform="scale(${small ? 0.8 : 1.17})" clip-path="url(#feed)">${note(158, 64, 'Late arrival')}</g>
    </g>
    <g data-retry="" opacity="0" transform="translate(${pressAt})">
      ${note(small ? 86 : 122, small ? 31 : 41)}
    </g>
    <g data-error="" transform="translate(${small ? rawX : 707} ${rawY + (small ? 50 : 0)}) scale(${small ? 0.85 : 1.05})">
      <rect x="-86" y="-29" width="172" height="58" rx="4" fill="#951d2b" stroke="#ffe9bd" stroke-width="2"/>
      <path d="M-67-7l14 14m0-14-14 14" stroke="white" stroke-width="4"/>
      <g font-size="20"><text class="code" x="13" y="7" fill="white">TypeError</text></g>
    </g>
    <g data-clean="" opacity="0">
      <rect x="-59" y="-21" width="118" height="42" rx="4" fill="var(--cream)" stroke="url(#gold)" stroke-width="3"/>
      <path fill="none" stroke="#302218" stroke-width="4" d="M-47-6h53M-47 6h41"/>
      <g data-stamp=""><circle cx="33" r="17" fill="url(#gold)"/>
      <path d="M24 0l7 6 10-14" fill="none" stroke="#123923" stroke-width="4"/></g>
    </g>`,
  );
}
