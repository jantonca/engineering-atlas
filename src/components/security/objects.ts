import { repeat } from './materials';

export function shadow(cx: number, cy: number, rx: number, ry: number) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#pool)"/>`;
}

export function glass(x: number, y: number, w: number, h: number) {
  return `<g transform="translate(${x} ${y})">
    <rect width="${w}" height="${h}" fill="url(#window)" stroke="var(--recess)" stroke-width="7"/>
    <rect width="${w}" height="${h}" fill="url(#frost)" opacity=".6" stroke="url(#edge)" stroke-width="3"/>
    <path d="M${w / 2} 0v${h}M0 ${h * 0.3}h${w}" stroke="var(--burl)" stroke-width="4"/>
  </g>`;
}

// A rising fan, repeated in the hotel's joinery.
export function fan(x: number, y: number, s: number) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path fill="url(#gold)" stroke="var(--rim)" stroke-width=".65"
      d="${repeat(9, (i) => {
        const a = (i - 4) * 0.34,
          r = 32 - Math.abs(i - 4) * 3;
        const p = (d: number) => `${r * Math.sin(a + d)} ${-r * Math.cos(a + d)}`;
        return `M0 0L${p(-0.115)}L${p(0.115)}Z`;
      })}"/>
    <circle r="5" fill="url(#edge)"/>
  </g>`;
}

export function screw(x: number, y: number, r = 5) {
  return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="url(#edge)" stroke="#763d1e"/>
    <path d="M${-r * 0.6} ${r * 0.6}l${r * 1.2} ${-r * 1.2}" stroke="#512c1f" stroke-width="1.6"/></g>`;
}

export function felt(w: number, h: number, d: number) {
  return `<path d="M0 0l${d} -${d}h${w}l-${d} ${d}Z" fill="url(#gold)"/>
    <path d="M${w} 0l${d} -${d}v${h}l-${d} ${d}Z" fill="var(--burl)" stroke="var(--etch)"/>
    <rect width="${w}" height="${h}" rx="5" fill="url(#panel)" stroke="url(#edge)" stroke-width="5"/>
    <rect x="10" y="10" width="${w - 20}" height="${h - 20}" rx="3" fill="url(#felt)" stroke="url(#gold)" stroke-width="4"/>
    <path d="M13 ${h - 13}V13H${w - 13}" fill="none" stroke="#000" opacity=".55" stroke-width="5"/>
    ${[7, w - 7].map((x) => screw(x, 7, 3) + screw(x, h - 7, 3)).join('')}`;
}

export function note(w: number, h: number, label = '') {
  return `<g transform="translate(${-w / 2} ${-h / 2})">
    <rect x="3" y="4" width="${w}" height="${h}" rx="3" fill="var(--shadow)"/>
    <rect width="${w}" height="${h}" rx="3" fill="url(#amber)" stroke="#ffe4a6" stroke-width="1.6"/>
    <path d="M${w - 17} 0v16l17-16Z" fill="#aa5315"/><path d="M${w - 17} 0l17 16h-17Z" fill="#ffecac"/>
    ${
      label
        ? `<g font-size="${h * 0.42}"><text x="${w / 2}" y="${h * 0.64}" class="note-script" fill="var(--etch)">${label}</text></g>`
        : `<path transform="scale(${w / 100} ${h / 60})" d="M9 23q22-26 9 2l12-12q-10 15 7 5t8 5l27-6M9 36q18-10 16 0l15-6q-9 13 36 0M9 47h32"
      fill="none" stroke="var(--personal)" stroke-width="3"/>`
    }
  </g>`;
}

export function card(refresh = false) {
  return `<g transform="translate(-30 -21)">
    <rect x="2" y="4" width="60" height="42" rx="5" fill="#08363c"/>
    <rect width="60" height="42" rx="5" fill="${refresh ? '#852e23' : '#095057'}" stroke="${refresh ? '#ffd588' : 'var(--secret)'}" stroke-width="2"/>
    ${
      refresh
        ? `<path fill="#ffce73" d="M2 9h56v6H2Z"/><path d="M38 28a9 9 0 1 0-3 7M31 27l8 2 2-8" fill="none" stroke="#ffedb5" stroke-width="3"/>`
        : `
    <path fill="var(--secret)" d="M2 9h56v6H2zM24 27h25v3h-4v4h-4v-4H24z"/>
    <circle cx="19" cy="28" r="5" fill="none" stroke="var(--secret)" stroke-width="3"/>
    `
    }
    <circle cx="30" cy="4" r="2.5" fill="var(--etch)"/>
  </g>`;
}

// The first card can move independently in the cutaway.
export function hooks(moving = false, both = false) {
  return `<path d="M-88-49H88V45H-88Z" fill="url(#panel)" stroke="url(#edge)" stroke-width="5"/>
    <rect x="-80" y="-39" width="160" height="76" fill="url(#wood)" stroke="#30151a" stroke-width="3"/>
    ${[-38, 38]
      .map(
        (x, i) => `<g transform="translate(${x} 4)">
      <ellipse rx="56" ry="45" fill="url(#pulse)" opacity=".44"/>
      ${moving && (!i || both) ? '' : card(i === 1)}
      <path d="M0-32v15" stroke="url(#gold)" stroke-width="6"/>${screw(0, -18)}
    </g>`,
      )
      .join('')}`;
}

// Jointed ivory fingers, each hinged to a separate knuckle. The winding key
// rotates about its stem while the pinion turns in the palm.
export function hand() {
  return `<g stroke="#522717" stroke-width="1.6" stroke-linejoin="round">
    <path fill="url(#gold)" d="M-22-17v-24h6v24z"/>
    <g data-stem=""><g transform="translate(-19 -43)"><g data-winder="" fill="none" stroke="var(--brass)" stroke-width="5">
      <path d="M0 0C-22-32-30 18 0 0C22-32 30 18 0 0Z"/>
      <path stroke="#fff2a0" stroke-width="1.4" d="M-1 0C-22-32-30 18 0 0C22-32 30 18 0 0Z"/>
    </g></g></g>
    <path fill="url(#gilt)" d="M-51-17h20v38h-20z"/>
    <path fill="url(#bone)" d="M-40-15Q-22-29 4-24L18-15V18Q6 34-40 19Z"/>
    <circle cx="-16" r="17" fill="#3c2422" stroke="url(#edge)" stroke-width="4"/>
    <g transform="translate(-16 0)"><g data-gear="">
      <circle r="10" fill="url(#edge)" stroke="var(--brass)" stroke-width="5" stroke-dasharray="3 3.28"/>
      <path d="M-10 0h20M0-10v20" stroke="#733711" stroke-width="3"/>
    </g>${screw(0, 0, 4)}</g>
    ${[47, 38, 32, 26]
      .map(
        (w, i) => `<g transform="translate(11 ${i * 11 - 19})">
      <g data-finger="" transform="rotate(${i * 4})">
        <rect x="-4" y="-5" width="${w}" height="10" rx="5" fill="url(#bone)"/>
        <path d="M${w * 0.5}-5v10" stroke="#935328" stroke-width="3"/>
        ${screw(0, 0, 4)}
      </g>
    </g>`,
      )
      .join('')}
    <path data-thumb="" fill="url(#bone)" d="M-10 15q12-26 30-18Q35 0 21 8L5 20q-12 12-23 2Z"/>
    ${screw(-6, 16)}
  </g>`;
}
