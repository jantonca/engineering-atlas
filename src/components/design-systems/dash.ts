import { repeat } from './materials';
import { knob, models, pool } from './objects';
import { amber, blue, contrast, copied, graphite, paper } from './palette';

export function placement(small: boolean, wren: boolean) {
  const x = small ? 190 : wren ? 853 : 227;
  const y = small ? (wren ? 349 : 204) : 309;
  const screen = small ? -44 : wren ? -47 : 47;
  const ringWidth = small ? 204 : 238;
  return { x, y, screen, ringWidth };
}

function setting(wren: boolean, small: boolean) {
  // The Wren's local selector has three detents, even when its ring uses the shared role.
  const input = wren
    ? `<path d="M-31 0H31" stroke="currentColor" stroke-width="4"/>
    <path d="M-30-7V7M0-7V7M30-7V7" stroke="currentColor" stroke-width="3"/>
    <circle r="10" fill="url(#steel)" stroke="#121a26" stroke-width="2"/>`
    : `<rect x="-28" y="-13" width="56" height="26" rx="13" fill="#04716b" stroke="#65c3b3"/>
    <circle cx="14" r="10" fill="${paper}"/>
    <path d="M-20-1l4 4 7-8" fill="none" stroke="#fff" stroke-width="2.5"/>`;
  return `<text class="setting" textLength="${small ? 116 : 141}" lengthAdjust="spacingAndGlyphs" x="${small ? -29 : -31}" y="${small ? 5 : 6}" fill="currentColor" font-size="${small ? 14 : 18}">Lock when I walk away</text>
    <g transform="translate(${small ? 64 : 77} 0) scale(${small ? 0.8 : 1})">${input}</g>`;
}

export function dashboard(small: boolean, wren: boolean) {
  const { x, y, screen, ringWidth } = placement(small, wren);
  const w = small ? 166 : 199,
    h = small ? 61 : 129,
    knobX = small ? 118 : wren ? 145 : -145;
  const sw = small ? 226 : 270,
    sh = small ? 108 : 188;
  const base = small ? 0 : -12;
  const name = small ? 13.5 : 19,
    trim = wren ? 'var(--nivrelle)' : 'var(--vantry)';
  const ringH = small ? 34 : 48;
  const bottom = small ? 34 : 47;
  const source = wren
    ? `<g transform="translate(${small ? 57 : 66} ${small ? -36 : -63}) rotate(3)">
    <g data-new visibility="hidden" transform="translate(-111 6)">
      <rect x="-49" y="-21" width="98" height="43" fill="${blue}" stroke="#8facdb" stroke-width="2"/>
      <text y="5" class="code" font-size="${small ? 14 : 16}" fill="white">${blue}</text>
    </g>
    <g data-copy visibility="hidden">
      <rect x="-49" y="-21" width="98" height="43" fill="${copied}" stroke="#90b6ec" stroke-width="2"/>
      <text y="5" class="code" font-size="${small ? 14 : 16}" fill="white">${copied}</text>
      <path d="M-60-4l13-20 12 5-16 24M38 19l17-25 8 7-14 24Z" fill="#ffdd94" opacity=".84"/>
    </g></g>`
    : '';
  return `<g data-console transform="translate(${x} ${y})" data-x="${x}" data-y="${y}">
    ${pool(0, h + 9, w * 1.21, small ? 17 : 37)}
    <path d="M-${w} -${h - 10}l15-14H${w - 25}q20 0 31 19l6 ${h * 2 - 30} -16 35H-${w - 15}q-20-6-20-29Z"
      fill="url(#steel)" stroke="#10182a" stroke-width="3"/>
    <rect x="-${w}" y="-${h}" width="${2 * w}" height="${2 * h}" rx="${small ? 13 : 24}" fill="url(#rubber)" stroke="#172233" stroke-width="4"/>
    <path d="M-${w - 10} -${h - 7}Q0 -${h + 7} ${w - 12} -${h - 7}" fill="none" stroke="#def4fc" stroke-width="2"/>
    <path d="M-${w - 12} ${h - 2}H${w - 12}" stroke="${trim}" stroke-width="6"/>
    <g transform="translate(${screen} ${base})" data-face color="${paper}">
      <rect x="-${sw / 2 + 4}" y="-${sh / 2 + 4}" width="${sw + 8}" height="${sh + 8}" rx="12" fill="#060e1b" stroke="#818ea1" stroke-width="1.8"/>
      <rect data-surface x="-${sw / 2}" y="-${sh / 2}" width="${sw}" height="${sh}" rx="9" fill="${graphite}"/>
      <text data-model x="${small ? -54 : -58}" y="${small ? -30 : -56}" font-size="${name}" fill="currentColor">${models[wren ? 2 : 0]}</text>
      ${source}
      <path d="M-${sw / 2 - 8} -${sh / 2 - 2}h${sw - 12}l-6 7H-${sw / 2 - 7}Z" fill="#bce4ff" opacity=".18"/>
      <rect data-ring x="-${ringWidth / 2}" y="-${ringH / 2}" width="${ringWidth}" height="${ringH}" fill="none" rx="${small ? 5 : 9}" stroke="${amber}" stroke-width="${small ? 4 : 6}"/>
      ${setting(wren, small)}
      <g transform="translate(0 ${bottom})">
        <path d="M-26-6q-13 6 0 12h8v-12Z M-15-5h10m-10 5h10m-10 5h10M8 0h18" stroke="currentColor" stroke-width="2" fill="none"/>
      </g>
    </g>
    <g transform="translate(${knobX} ${small ? -12 : -11})">
      ${pool(0, 9, 50, 42)}
      <g transform="scale(${small ? 0.77 : 1.3})"><g data-knob>${knob()}</g></g>
      <g transform="translate(0 ${small ? 51 : 93})" color="#90ffb5" data-reading>
        <text data-ratio x="-9" font-size="${small ? 15 : 19}" fill="currentColor">${contrast(amber, graphite)}</text>
        <path data-verdict transform="translate(${small ? 24 : 30} -6)" d="M-5 0l4 4 7-9"
          fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </g>
    ${
      small
        ? ''
        : `<g transform="translate(${knobX} -82)">
      ${repeat(4, (i) => `<path d="M-32 ${i * 7}h64" stroke="#09111f" stroke-width="5"/><path d="M-32 ${i * 7}h64" stroke="url(#edge)" stroke-width="2"/>`)}
    </g>
    <path d="M${screen - 130} 103h260" stroke="url(#steel)" stroke-width="11"/>
    <path d="M${screen - 128} 103h256" stroke="#171e29" stroke-width="6" stroke-dasharray="3 4"/>
    <path d="M${screen - 134}-101l29-6h201l-3 8Z" fill="#fafdff" opacity=".19"/>`
    }
  </g>`;
}
