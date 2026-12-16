/* Oblique box: front face, top face going up-right, right side face. */
const OB = { dx: .55, dy: -.4 };
export function box(x: number, y: number, w: number, h: number, d: number, c: { top: string; side: string; front: string; edge?: string; stroke?: string }) {
  const dx = d * OB.dx, dy = d * OB.dy, s = c.stroke || 'var(--outline)';
  return `<g>
    <path d="M${x} ${y}h${w}l${dx} ${dy}h${-w}Z" fill="${c.top}" stroke="${s}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M${x + w} ${y}l${dx} ${dy}v${h}l${-dx} ${-dy}Z" fill="${c.side}" stroke="${s}" stroke-width="2" stroke-linejoin="round"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c.front}" stroke="${s}" stroke-width="2"/>
    ${c.edge ? `<path d="M${x + 2} ${y + 2}h${w - 4}" stroke="${c.edge}" stroke-width="2"/>` : ''}
  </g>`;
}

/* Shared defs: materials. Each SVG gets its own prefix so ids never collide. */
export function defs(k: string) {
  return `<defs>
    <pattern id="${k}-tile" width="44" height="22" patternUnits="userSpaceOnUse">
      <rect width="44" height="22" fill="var(--tile)"/>
      <path d="M0 2h44M0 13h44M2 2v10M24 13v9" stroke="var(--tile-light)" stroke-width=".9" opacity=".75"/>
      <path d="M0 .5h44M0 11.5h44M.5 0v11M22.5 11v11" stroke="var(--grout)" stroke-width="1.5"/>
    </pattern>
    <filter id="${k}-brush" x="0" y="0" width="1" height="1">
      <feTurbulence type="fractalNoise" baseFrequency=".035 .78" numOctaves="1" seed="7" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .13 0"/>
      <feComposite in2="SourceGraphic" operator="in"/>
    </filter>
    <linearGradient id="${k}-steel" x2="0%" y2="100%"><stop stop-color="var(--steel-top)"/><stop offset="1" stop-color="var(--steel)"/></linearGradient>
    <linearGradient id="${k}-copper" x2="100%"><stop stop-color="var(--copper-dark)"/><stop offset=".45" stop-color="var(--copper-light)"/><stop offset="1" stop-color="var(--copper)"/></linearGradient>
    <radialGradient id="${k}-lamp" cx=".5" cy="0" r="1"><stop stop-color="var(--lamp-glow)" stop-opacity=".75"/><stop offset="1" stop-color="var(--lamp-glow)" stop-opacity="0"/></radialGradient>
    <linearGradient id="${k}-glass" x1="0" x2="100%"><stop stop-color="var(--glass)" stop-opacity=".34"/><stop offset=".35" stop-color="var(--glass)" stop-opacity=".08"/><stop offset=".8" stop-color="var(--glass)" stop-opacity=".16"/><stop offset="1" stop-color="var(--glass)" stop-opacity=".38"/></linearGradient>
    <linearGradient id="${k}-glass-depth" x2="0%" y2="100%"><stop stop-color="#fff" stop-opacity=".28"/><stop offset=".22" stop-color="var(--glass)" stop-opacity=".03"/><stop offset=".86" stop-color="var(--glass)" stop-opacity="0"/><stop offset="1" stop-color="var(--glass)" stop-opacity=".37"/></linearGradient>
    <linearGradient id="${k}-paper" x2="96%" y2="15%"><stop stop-color="#e9dcc0"/><stop offset=".14" stop-color="var(--ticket)"/><stop offset=".84" stop-color="var(--ticket)"/><stop offset="1" stop-color="#ebe1cb"/></linearGradient>
    <linearGradient id="${k}-plastic" x2="0%" y2="100%"><stop stop-color="#ff8aa6"/><stop offset="1" stop-color="var(--plastic)"/></linearGradient>
  </defs>`;
}

/* ---------- reusable objects ---------- */
export function ticket(x: number, y: number, w: number, h: number, opts: { lines?: number; attr?: string; label?: string; size?: number; band?: string; code?: boolean } = {}) {
  const teeth = []; const n = Math.round(w / 8);
  for (let i = 0; i <= n; i++) teeth.push(`${x + (w * i) / n} ${y + h - (i % 2 ? 4 : 0)}`);
  const lines = (opts.lines ?? 3);
  let l = '';
  for (let i = 0; i < lines; i++) l += `<path d="M${x + 7} ${y + 20 + i * 9}h${w * (i % 2 ? .5 : .72)}" stroke="var(--carbon)" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>`;
  return `<g ${opts.attr || ''}>
    <path d="M${x} ${y}h${w}V${y + h - 4}L${teeth.reverse().join('L')}Z" fill="var(--ticket)" stroke="var(--ticket-edge)" stroke-width="1.5"/>
    <rect x="${x}" y="${y}" width="${w}" height="9" fill="${opts.band || 'var(--carbon)'}" opacity=".85"/>
    <path d="M${x + 4} ${y + 13}v${h - 23}m${w - 8} ${-(h - 25)}v${h - 26}" fill="none" stroke="#b3936a" stroke-width=".8" opacity=".37"/>
    ${opts.label ? `<text x="${x + w / 2}" y="${y + h * .62}" text-anchor="middle" class="${opts.code ? 'mono' : 'disp'}" font-size="${opts.size || 13}" fill="var(--carbon)">${opts.label}</text>` : l}
  </g>`;
}
export function plate(cx: number, cy: number, r: number, opts: { k: string; plastic?: boolean; attr?: string }) {
  const plastic = opts.plastic;
  return `<g ${opts.attr || ''}>
    <ellipse cx="${cx}" cy="${cy + r * .14}" rx="${r * 1.04}" ry="${r * .36}" fill="var(--shadow)"/>
    <ellipse cx="${cx}" cy="${cy + 3}" rx="${r}" ry="${r * .38}" fill="#afbbc0" stroke="var(--outline)" stroke-width="1.5"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * .38}" fill="#fbfbf7" stroke="var(--outline)" stroke-width="2"/>
    <ellipse cx="${cx}" cy="${cy - r * .02}" rx="${r * .64}" ry="${r * .23}" fill="#eceae2"/>
    ${plastic
      ? `<path d="M${cx - r * .45} ${cy - r * .02}q${r * .2} ${-r * .42} ${r * .45} ${-r * .3}q${r * .3} ${-r * .14} ${r * .45} ${r * .26}q${-r * .45} ${r * .2} ${-r * .9} ${r * .04}Z" fill="url(#${opts.k}-plastic)" stroke="#b8264c" stroke-width="2"/>
         <path d="M${cx - r * .2} ${cy - r * .22}q${r * .14} ${-r * .1} ${r * .3} ${-r * .04}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>
         <circle cx="${cx + r * .05}" cy="${cy - r * .28}" r="${r * .08}" fill="#3ccf6a" stroke="#1d7a3c" stroke-width="1.5"/>`
      : `<path d="M${cx - r * .45} ${cy - r * .02}q${r * .15} ${-r * .36} ${r * .42} ${-r * .3}q${r * .34} ${-r * .12} ${r * .48} ${r * .24}q${-r * .44} ${r * .22} ${-r * .9} ${r * .06}Z" fill="#d9672f" stroke="#7b3416" stroke-width="2"/>
         <path d="M${cx - r * .3} ${cy - r * .12}q${r * .12} ${-r * .16} ${r * .26} ${-r * .05}m${r * .02} ${-r * .06}q${r * .12} ${-r * .1} ${r * .22} ${r * .02}" stroke="#f2b38a" stroke-width="2" fill="none"/>
         <ellipse cx="${cx + r * .08}" cy="${cy - r * .26}" rx="${r * .1}" ry="${r * .05}" fill="#3f8f3f" transform="rotate(-24 ${cx + r * .08} ${cy - r * .26})"/>`}
    <path d="M${cx - r * .87} ${cy - r * .08}q${r * .35} ${-r * .26} ${r * .98} ${-r * .23}" stroke="white" stroke-width="2" stroke-linecap="round" fill="none"/>
    ${plastic ? `<g transform="translate(${cx + r * .7} ${cy - r * .2}) rotate(14)"><rect width="${r * .55}" height="${r * .28}" rx="3" fill="#fff" stroke="var(--outline)" stroke-width="1.5"/><circle cx="${r * .08}" cy="${r * .14}" r="2.2" fill="var(--outline)"/><path d="M${r * .19} ${r * .10}h${r * .24}m${-r * .24} ${r * .08}h${r * .16}" stroke="#78534b" stroke-width="1"/></g>` : ''}
  </g>`;
}
/* Glass dome over [x0, x1] standing on a counter at y = base. */
export function clochePath(x0: number, x1: number, base: number, h: number) {
  // A bell jar: straight sides, then a dome. Tall enough to cover the phone.
  const w = x1 - x0, sh = base - h * .5, c = base - h * 1.15;
  return { d: `M${x0} ${base}V${sh}C${x0} ${c} ${x1} ${c} ${x1} ${sh}V${base}`, h, w, top: base - h * .99 };
}
export function glove(x: number, y: number, s: number, fill: string, dark: string, flip = false) {
  // A gloved hand reaching up from below the frame, palm towards the viewer.
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    <path d="M-34 140C-36 96 -40 70 -34 40C-30 18 -26 6 -22 -18C-20 -30 -8 -30 -8 -18L-6 8 -4 -40C-3 -54 11 -54 12 -40L13 6 16 -44C17 -58 31 -57 31 -43L30 8 36 -30C38 -43 51 -41 50 -28L44 36C52 22 60 10 70 12C80 15 76 26 70 36C58 58 52 76 40 96C34 108 34 124 34 140Z" fill="${fill}" stroke="${dark}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-2 0q2 -20 0 -34M17 2q2 -22 0 -36M35 10q3 -16 2 -30" stroke="#fff" stroke-opacity=".38" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M-30 28q10 -8 20 -5m7 -12q6 -5 14 -4m7 2q6 -5 13 -4m6 10q6 -4 9 -1M-26 48q22 -10 36 -3m39 -8q-15 12 -17 27M-24 100q13 6 22 -3" stroke="${dark}" stroke-width="2.2" fill="none" opacity=".8"/>
    <path d="M-34 112Q0 121 34 112l1 10q-35 10 -70 0Z" fill="${dark}" stroke="${dark}" stroke-width="2"/>
    <path d="M-30 128h60" stroke="#fff" stroke-opacity=".3" stroke-width="3"/>
  </g>`;
}
export function phone(x: number, y: number, w: number, h: number, screen: string) {
  // Phone propped at an angle: a thick side shows its depth.
  return `<g transform="translate(${x} ${y})">
    <path d="M14 ${h + 8}l${w - 6} 0 14 -10" fill="var(--shadow)"/>
    <rect x="9" y="-7" width="${w}" height="${h}" rx="22" fill="#1b1f24" stroke="var(--outline)" stroke-width="2"/>
    <rect width="${w}" height="${h}" rx="22" fill="#2a3037" stroke="var(--outline)" stroke-width="2.5"/>
    <rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="20.5" fill="none" stroke="#ffffff38" stroke-width="2"/>
    <rect x="8" y="10" width="${w - 16}" height="${h - 20}" rx="14" fill="#fdfcf8"/>
    <rect x="${w / 2 - 18}" y="15" width="36" height="9" rx="4.5" fill="#1b1f24"/>
    <g transform="translate(8 10)">${screen}</g>
    <path d="M${w - 30} 20l14 0" stroke="#fff" stroke-opacity=".2"/>
  </g>`;
}
export function stove(x: number, y: number, k: string) {
  return `<g>${box(x, y, 120, 70, 50, { top: `url(#${k}-steel)`, front: 'var(--steel)', side: 'var(--steel-dark)', edge: 'var(--steel-edge)' })}
    ${[0, 1, 2].map(i => `<circle cx="${x + 26 + i * 34}" cy="${y + 22}" r="8" fill="var(--steel-dark)" stroke="var(--outline)" stroke-width="2"/><path d="M${x + 26 + i * 34} ${y + 15}v7" stroke="var(--steel-edge)" stroke-width="2.5"/>`).join('')}
    <path d="M${x + 4} ${y + 30}h112M${x + 108} ${y + 5}h4" fill="none" stroke="var(--steel-edge)" stroke-width="1.2" opacity=".5"/>
    <rect x="${x + 14}" y="${y + 38}" width="92" height="24" rx="3" fill="var(--steel-dark)" stroke="var(--outline)" stroke-width="2"/>
    <path d="M${x + 22} ${y + 43}h76m-74 14 58 -11" stroke="var(--steel-edge)" opacity=".4" fill="none" stroke-linecap="round" stroke-width="1.5"/>
    <g transform="translate(${x + 36} ${y - 18})">
      <path d="M0 0h52l-4 26q-22 8 -44 0Z" fill="url(#${k}-copper)" stroke="var(--copper-dark)" stroke-width="2"/>
      <ellipse cx="26" cy="0" rx="26" ry="6" fill="#784222" stroke="var(--copper-light)" stroke-width="1.7"/>
      <path d="M6 7l3 16M10 27q18 4 29 1" fill="none" stroke="var(--copper-light)" stroke-width="1.5" opacity=".75"/>
      <path d="M52 6h16" stroke="var(--copper-dark)" stroke-width="5" stroke-linecap="round"/>
      <g class="steam" fill="none" stroke="var(--ink-2)" stroke-opacity=".5" stroke-width="2.5" stroke-linecap="round">
        <path d="M14 -8q-6 -10 0 -20"/><path d="M27 -10q6 -10 0 -22"/><path d="M40 -8q-6 -10 0 -18"/>
      </g>
    </g></g>`;
}
export function ledger(x: number, y: number) {
  return `<g transform="translate(${x} ${y})">
    <path d="M0 0l58 -6 30 20 -58 8Z" fill="#7a2f2a" stroke="var(--outline)" stroke-width="2"/>
    <path d="M0 0l30 22v10l-30 -22Z" fill="#5a201c" stroke="var(--outline)" stroke-width="2"/>
    <path d="M30 22l58 -8v10l-58 8Z" fill="#efe4c8" stroke="var(--outline)" stroke-width="2"/>
    <path d="M33 26l52 -7M33 29l52 -7" stroke="#b9a983" stroke-width="1"/>
    <path d="M8 2l48 -5M19 7l40 -4 13 8 -39 5Z" fill="none" stroke="#d9b66b" stroke-width="1.6"/>
    <path d="M36 7l15 -1m-10 4 15 -1" stroke="#e3bd7a" stroke-width="1.3"/>
  </g>`;
}

export function counter(x: number, y: number, w: number, h: number, d: number, k: string, brushed = false) {
  return box(x, y, w, h, d, { top: `url(#${k}-steel)`, front: 'var(--steel)', side: 'var(--steel-dark)', edge: 'var(--steel-edge)' }) +
    (brushed ? `<path d="M${x + 2} ${y - 1}h${w - 4}l${d * OB.dx} ${d * OB.dy}h${4 - w}Z" fill="var(--steel-top)" filter="url(#${k}-brush)"/>` : '') +
    `<path d="M${x + 8} ${y + h - 5}h${w - 16}" stroke="var(--steel-dark)" stroke-width="1" opacity=".55"/>`;
}

export function rail(d: string) {
  return `<path d="${d}" fill="none" stroke="var(--outline)" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${d}" fill="none" stroke="var(--steel-dark)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${d}" transform="translate(0 -2)" fill="none" stroke="var(--steel-edge)" stroke-width="1.8" stroke-linecap="round"/>`;
}

export function hatch(x: number, y: number, w: number, h: number, k: string, inside = '') {
  return `<g transform="translate(${x} ${y})">
    <path d="M-5 -3h${w + 13}v${h + 7}H-5Z" fill="var(--shadow)"/>
    <path d="M0 0h${w}v${h}H0Z" fill="#1e282f" stroke="var(--outline)" stroke-width="3"/>
    <path d="M12 12h${w - 24}v${h - 12}H12Z" fill="url(#${k}-tile)" opacity=".24"/>
    ${inside}
    <path d="M0 0h${w}l-11 11H11v${h - 11}H0Z" fill="url(#${k}-steel)" stroke="var(--outline)" stroke-width="1.7"/>
    <path d="M${w} 0v${h}h-11V11Z" fill="var(--steel-dark)" stroke="var(--outline)" stroke-width="1.3"/>
    <path d="M3 3h${w - 7}M3 4v${h - 7}" fill="none" stroke="var(--steel-edge)" stroke-width="1.7"/>
  </g>`;
}

export function lamp(x: number, y: number, depth: number, k: string) {
  return `<g transform="translate(${x} ${y})">
    <path class="lamp-glow" d="M-30 0L${-depth} ${depth}H${depth}L30 0Z" fill="url(#${k}-lamp)" opacity=".58"/>
    <path d="M0 -79v39" stroke="var(--outline)" stroke-width="5"/><path d="M-1 -77v35" stroke="var(--steel-edge)" opacity=".6"/>
    <path d="M-30 0l12 -40h36L30 0Z" fill="url(#${k}-steel)" stroke="var(--outline)" stroke-width="2.5"/>
    <path d="M13 -38h5L30 0h-12Z" fill="var(--steel-dark)"/>
    <path d="M-24 -4l10 -32h25" stroke="var(--steel-edge)" stroke-width="2" fill="none" stroke-linecap="round"/>
    <ellipse rx="30" ry="6" fill="var(--copper-dark)" stroke="var(--outline)" stroke-width="1.5"/>
    <ellipse rx="25" ry="3.8" fill="var(--lamp)"/><path d="M-10 0h20" stroke="#fff1b3" stroke-width="2.5" stroke-linecap="round"/>
  </g>`;
}
