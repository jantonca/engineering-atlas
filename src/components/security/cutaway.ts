import { drawing, repeat } from './materials';
import { card, fan, hand, note, shadow } from './objects';
import { corridor, crate, lobby, office } from './rooms';

function city(w: number, h: number, small: boolean) {
  const moon = small ? 31 : 112;
  return `<rect width="${w}" height="${h}" fill="url(#sky)"/>
    <path d="${repeat(97, (i) => `M${(i * 173) % w} ${(i * i * 11) % h}h1.6`)}" stroke="#fffbc6" stroke-width="1.5" opacity=".79"/>
    <circle cx="${moon}" cy="${moon * 0.6 + 7}" r="${moon * 0.65}" fill="url(#light)" opacity=".45"/>
    <circle cx="${moon}" cy="${moon * 0.6 + 7}" r="${moon * 0.29}" fill="#fff1c1"/>
    ${repeat(10, (i) => {
      const x = w * 0.108 * i,
        y = h * (0.21 + 0.034 * ((i * 17) % 9));
      return `<g transform="translate(${x} ${y})" fill="var(--city)">
        <path d="M0 ${h}V0h10v-18h${w * 0.06}V0h16v${h}Z"/>
        <path d="${repeat(20, (j) => `M4 ${12 + j * 18}h${w * 0.08}`)}" stroke="var(--window)" opacity=".58" stroke-width="5" stroke-dasharray="5 9"/>
      </g>`;
    })}
    <path d="M0 ${h - 27}h${w}v27H0Z" fill="var(--outer)"/>
    ${shadow(w / 2, h - 16, w * 0.52, 25)}`;
}

function roof(small: boolean) {
  // Open neon tubing. Each bend remains visible even with the glow off.
  const letters = [
    'M0 0V48M29 0L0 25l30 23',
    'M28 0H0V48H28M0 24H20',
    'M28 0H8Q0 0 0 8V16Q0 24 8 24H20Q28 24 28 32V40Q28 48 20 48H0',
    'M0 0H32M16 0V48',
    'M0 48V0H20Q30 0 30 11T20 23H1M12 23L31 48',
    'M28 0H0V48H28M0 24H20',
    'M0 0V48H29',
  ];
  return `<g transform="translate(${small ? 164 : 410} ${small ? 65 : 109}) scale(${small ? 0.55 : 1})">
    <path fill="var(--outer)" d="M-266 0v-27h46v-23h30v-25H190v25h30v23h46V0Z"/>
    <path d="M-280-9h560M-253-19h506M-222-36h444" stroke="url(#gilt)" stroke-width="3"/>
    <path d="M-195-2v-66M195-2v-66M-206-2v-44M206-2v-44" stroke="url(#gold)" stroke-width="7"/>
    <rect x="-184" y="-82" width="368" height="80" fill="#251f33" stroke="url(#edge)" stroke-width="4"/>
    <ellipse cy="-43" rx="216" ry="80" fill="url(#neon)" opacity=".55"/>
    ${letters
      .map(
        (d, i) => `<g transform="translate(${46 * i - 153} -66)" ${i === 4 ? 'data-neon=""' : ''}
        fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="${d}" stroke="#ff363d" stroke-width="16" opacity=".19"/>
        <path d="${d}" stroke="#ff514b" stroke-width="8"/>
        <path d="${d}" stroke="#fff2c3" stroke-width="3.5"/>
      </g>`,
      )
      .join('')}
    ${fan(0, -83, 0.8)}
  </g>`;
}

// The same oblique projection carries through every floor slab and its fascia.
function shell(x: number, y: number, w: number, h: number, dx: number, dock: boolean) {
  const dy = Math.round(dx * 0.32),
    lip = dx > 50 ? 10 : 6;
  return `<g transform="translate(${x} ${y})">
    <path d="M0 0h${w}v${h}H0Z" fill="${dock ? 'var(--outer)' : 'url(#panel)'}"/>
    <path d="M0 0h${w}v${h}H0Z" fill="url(#depth)"/>
    <path d="M0 0l${dx * 0.42} ${dy}v${h - 2 * dy}L0 ${h}Z" fill="var(--shadow)"/>
    <path d="M0 ${h - lip}l${dx * 0.42} -${dy * 0.82}h${w - dx * 0.42}v${dy * 0.82}Z" fill="url(#chips)"/>
    <path d="M-5 0h${w + 10}v${lip}H-5Z" fill="url(#gilt)"/>
    <path d="M-5 0h${w + 10}l${dx} -${dy}v${lip}l-${dx} ${dy}v-${lip}" stroke="var(--rim)" fill="var(--outer)"/>
    <path d="M0 0v${h}M${w} 0v${h}" stroke="url(#edge)" stroke-width="${lip * 0.95}"/>
    <path d="M-4 ${h - lip}h${w + 8}v${lip}H-4Z" fill="var(--stucco)"/>
    <path d="M-4 ${h - lip}h${w + 8}" stroke="var(--rim)" stroke-width="2"/>
  </g>`;
}

function dock(small: boolean) {
  const [x, y, k] = small ? [13, 371, 0.54] : [66, 464, 1];
  return `<g transform="translate(${x} ${y}) scale(${k})">
    <rect x="8" y="12" width="210" height="123" fill="var(--glass)"/>
    <path fill="#b3ecff" opacity=".45" d="M8 18L260 156H12Z"/>
    <path d="${repeat(5, (i) => `M6 ${13 + i * 7}h212`)}" stroke="#213547" stroke-width="5"/>
    <path d="M20 122h166l69 37H0Z" fill="#6ecaff" opacity=".27"/>
    <path d="M8 118h210" stroke="#d4f7ff" stroke-width="3"/>
    <g transform="translate(${small ? 200 : 340} 0)">
      <path d="${repeat(9, (i) => `M${i * 20} ${137 - i * 14}h28v13h-28Z`)}" fill="var(--recess)" stroke="var(--stone)" stroke-width="2"/>
      <path d="M6 137V88L180-28V25M52 57v48M110 19v43" fill="none" stroke="url(#gold)" stroke-width="5"/>
    </g>
    <g transform="translate(${small ? 453 : 594} 144) scale(${small ? 1.24 : 1})">${crate(false)}</g>
    ${small ? '' : `<g transform="translate(112 145) scale(.9)">${crate(false)}</g>`}
    <g transform="translate(${small ? 96 : 253} 150) scale(${small ? 1.24 : 1.05})">${crate(true)}</g>
  </g>`;
}

function chute(small: boolean) {
  const [x, y, end, w] = small ? [319, 199, 419, 39] : [759, 317, 566, 62];
  return `<g transform="translate(${x} ${y})">
    <rect x="${-w / 2}" width="${w}" height="${end - y}" rx="5" fill="#0b2634" stroke="url(#gold)" stroke-width="7"/>
    <rect x="${-w / 2}" width="${w}" height="${end - y}" fill="url(#frost)" opacity=".33"/>
    ${[0, 0.27, 0.67, 1].map((p) => `<rect x="${-w * 0.62}" y="${p * (end - y)}" width="${w * 1.24}" height="12" fill="url(#gilt)"/>`).join('')}
    <path d="M${-w * 0.68} 0h${w * 1.36}l-5-21h${-w * 1.36}Z" fill="url(#edge)"/>
    <path d="M${-w * 0.52}-10h${w}" stroke="#16131e" stroke-width="5"/>
  </g>
  ${repeat(3, (i) => {
    const X = x - (i * 1.13 + 0.1) * w,
      Y = end + w * (0.87 + i * 0.09);
    return `<path data-post="" fill="none" d="M${x} ${y - 10}V${end}Q${x} ${end + 20} ${X} ${Y}"/>
      <g data-mail="" transform="translate(${X} ${Y})">
      <g transform="scale(${w / 60})">
        <rect x="-29" y="-16" width="60" height="39" rx="4" fill="#8c4628"/>
        <rect x="-30" y="-19" width="60" height="38" rx="4" fill="var(--cream)" stroke="#ab7846"/>
        <path d="M-29 17L0-6 29 17M-30-18L0 6 30-18" stroke="#8e4b25" fill="url(#bone)" stroke-width="2"/>
        <circle cy="3" r="5" fill="var(--personal)"/>
      </g></g>`;
  })}`;
}

export function cutaway(small: boolean) {
  const [w, h, x, r, d, y, base] = small ? [370, 480, 13, 317, 33, 65, 465] : [900, 660, 66, 754, 78, 109, 632];
  const dy = d * 0.32,
    lobbyY = small ? 162 : 258,
    dockY = small ? 371 : 464;
  const roomScale = small ? 0.59 : 1;
  const hookScale = small ? 1.09 : 0.83;
  const hook = `${x + (394 - 38 * hookScale) * roomScale} ${lobbyY + (78 + 4 * hookScale) * roomScale}`;
  const street = small ? '24 248' : '39 400';
  const slot = small ? '135 203' : '274 328';
  const thread = small ? 'M65 402L119 417 209 353V315' : 'M319 526L412 578 597 420V323';
  return drawing(
    small ? 'kp' : 'kl',
    `
    ${city(w, h, small)}
    <path d="M${x} ${y}l${d} -${dy}H${r + d}l-${d} ${dy}Z" fill="var(--stone)"/>
    <g transform="translate(${r} ${y}) skewY(-17)">
      <rect width="${d}" height="${base - y}" fill="var(--outer)"/>
      ${repeat(
        9,
        (i) => `<g transform="translate(${d * 0.22} ${((base - y) * (i + 0.17)) / 9})">
        <rect width="${d * 0.59}" height="${(base - y) / 15}" fill="var(--recess)"/>
        <path d="M4 4h${d * 0.42}v${(base - y) / 24}H4Z" fill="url(#window)" opacity="${i % 3 === 0 ? 1 : 0.19}" ${i === 0 ? 'data-window=""' : ''}/>
        <path d="M${d * 0.3} 0v${(base - y) / 15}" stroke="var(--outer)" stroke-width="3"/>
      </g>`,
      )}
    </g>
    ${roof(small)}
    ${shell(x, y, r - x, lobbyY - y, d, false)}
    <ellipse cx="${small ? 205 : 505}" cy="${small ? 113 : 185}" rx="${small ? 121 : 228}" ry="${small ? 53 : 97}" fill="url(#light)" opacity=".29"/>
    ${corridor(small)}
    ${shell(x, lobbyY, r - x, (small ? 279 : dockY) - lobbyY, d, false)}
    <ellipse cx="${small ? 120 : 271}" cy="${small ? 227 : 372}" rx="${small ? 112 : 237}" ry="${small ? 73 : 133}" fill="url(#light)" opacity=".44"/>
    ${lobby(x, lobbyY, roomScale, hookScale)}
    ${small ? shell(x, 279, r - x, 92, d, false) : ''}
    ${office(small)}
    ${shell(x, dockY, r - x, base - dockY, d, true)}
    ${dock(small)}
    <path data-thread="" d="${thread}" stroke="#ff6946" stroke-width="${small ? 2 : 3}" fill="none" stroke-linejoin="round"/>
    <g data-tip="" transform="translate(${small ? 209 : 597} ${small ? 315 : 323})">
      <circle r="21" fill="url(#neon)"/><circle r="5" fill="#ffcf61"/>
    </g>
    ${chute(small)}
    <path data-slide="" d="M${small ? '43 263' : '101 429'}Q${small ? '48 170' : '110 292'} ${slot}" fill="none"/>
    <path data-climb="" d="M${slot}Q${small ? '163 244' : '345 410'} ${hook}" fill="none"/>
    <path data-exit="" d="M${hook}q0 -${small ? 16 : 29} -${small ? 38 : 66} -${small ? 19 : 33}Q${small ? '114 172 49 229' : '202 268 115 366'}L${street}" fill="none"/>
    <g data-slip="" opacity="0">${note(small ? 62 : 106, small ? 36 : 63)}</g>
    <g data-scrap="" font-size="${small ? 16 : 24}" fill="var(--cream)" opacity="0">
      ${[...'arrival'].map((l) => `<text>${l}</text>`).join('')}
    </g>
    <g data-access="" transform="translate(${street}) rotate(-17)">
      <g transform="scale(${roomScale * hookScale})">${card()}</g>
    </g>
    <g data-thief="" transform="translate(${street})">
      <g transform="translate(${small ? 26 : 42} 0)">
      <ellipse rx="${small ? 50 : 92}" ry="${small ? 49 : 80}" fill="url(#light)" opacity=".67"/>
      <g transform="scale(${small ? -0.48 : -0.8} ${small ? 0.48 : 0.8})">${hand()}</g></g>
    </g>
    <g data-focus="" opacity="0"><ellipse rx="${small ? 89 : 175}" ry="${small ? 73 : 132}" fill="url(#light)"/></g>`,
  );
}
