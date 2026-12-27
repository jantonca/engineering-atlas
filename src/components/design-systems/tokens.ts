import { dashboard, placement } from './dash';
import { drawing, gradient, repeat, down } from './materials';
import { pool, loom } from './objects';
import { amber, graphite } from './palette';
import { blueprint, book, press, destinations } from './trim';

function studio(small: boolean) {
  const w = small ? 380 : 1080,
    h = small ? 534 : 520;
  const sill = small ? 152 : 239;
  return `<defs>
    ${gradient('dusk', ['#13233e', '#212535cc', '#22243b55'], down)}
    <pattern id="perforated" width="12" height="12" patternUnits="userSpaceOnUse">
      <circle r="2" cx="6" cy="6" fill="#151927" opacity=".3"/>
    </pattern>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#floor)"/>
  <rect width="${w}" height="${sill}" fill="url(#brick)"/>
  <rect x="10" y="10" width="${w - 20}" height="${sill - 27}" fill="url(#sky)" stroke="#1e2838" stroke-width="7"/>
  <path d="M0 ${sill * 0.65}${repeat(10, () => `l${w * 0.1}-41v41`)}V${sill}H0Z" fill="var(--ridge)"/>
  <path d="M10 11L${w * 0.28} 10 60 ${sill}H0ZM${w * 0.68} 10h42L${w * 0.42} ${sill}h-45" fill="#fff1b0" opacity=".29"/>
  <path d="M0 ${sill * 0.4}H${w}${repeat(9, (i) => `M${(i * w) / 8} 0V${sill}`)}" stroke="#1c2b41" stroke-width="8"/>
  <path d="M0 ${sill * 0.4 + 3}H${w}${repeat(9, (i) => `M${(i * w) / 8 + 3} 0V${sill}`)}" stroke="var(--truss)" stroke-width="2"/>
  <rect y="${sill - 21}" width="${w}" height="43" fill="url(#edge)"/>
  <rect y="${sill - 21}" width="${w}" height="43" fill="url(#perforated)"/>
  <path d="M0 ${sill}H${w}" stroke="#172234" stroke-width="17"/>
  <rect width="${w}" height="${h}" fill="url(#grit)"/>
  <path d="M0 ${h - 50}H${w}M0 ${h - 33}H${w}" stroke="#192538" stroke-width="6"/>
  <path d="M0 ${h - 50}H${w}M0 ${h - 33}H${w}" stroke="#edc78d" stroke-width="2"/>
  <path d="M0 ${h - 14}H${w}" stroke="url(#hazard)" stroke-width="9"/>
  <path data-dusk d="M-90 0H${w + 170}L${w + 55} ${h}H-210Z" fill="url(#dusk)"/>
  ${loom(small ? 'M344 534V444Q344 422 313 422H61Q13 422 13 397V325' : 'M36 520V487Q36 460 74 460H998Q1045 460 1045 426V385')}
  ${[-1, 1]
    .map(
      (i) => `<g transform="translate(${w / 2 + (small ? 120 : 382) * i} ${small ? 60 : 102})">
    <g data-light>${pool(0, 0, small ? 71 : 182, small ? 54 : 95, 'shine')}
      <path d="M-25-4q-19 4 0 8L${small ? -83 : -151} 33V-33" fill="#fffed2" opacity=".18"/>
    </g>
    <g transform="scale(${small ? 0.73 : 1.18})">
      <path d="M-4-20Q28-19 28 0T-4 20Z" fill="#112039" stroke="#f6f6ee" stroke-width="4"/>
      <path data-headlight d="M-4-14Q22-14 22 0T-4 14ZM-41-11H-13M-41 0H-13M-41 11H-13" stroke="#fff2a7" stroke-width="4" fill="#fff6b4"/>
    </g>
  </g>`,
    )
    .join('')}`;
}

function badge(small: boolean) {
  const [x, y, s] = small ? [190, 61, 0.72] : [540, 211, 1];
  return `<g data-hook transform="translate(${x} ${y}) scale(${s})">
    <path d="M0-106V-72q0 20 13 10t0-26" fill="none" stroke="#142139" stroke-width="11"/>
    <path d="M0-106V-72q0 20 13 10t0-26" fill="none" stroke="url(#steel)" stroke-width="8"/>
    ${pool(0, 17, 103, 89)}
    <g data-flip>
      <circle cy="5" r="80" fill="#10292e" stroke="#111728" stroke-width="5"/>
      <circle r="80" fill="url(#steel)" stroke="#142337" stroke-width="2"/>
      <circle r="74" fill="url(#enamel)" stroke="#d2ffff" stroke-width="2"/>
      <circle r="65" fill="#064342" stroke="#8cd7cc" stroke-width="2" stroke-dasharray="1 5"/>
      <circle cy="9" r="47" data-face-colour fill="${amber}" stroke="url(#edge)" stroke-width="5"/>
      <path d="M-69-7A70 70 0 0 1 52-47A80 80 0 0 0-69-7M-39 6A41 41 0 0 1 23-23Q-20-27-39 6" fill="#fff" opacity=".68"/>
      <text y="-41" font-size="21" fill="white">focus</text>
      <g data-mode fill="${graphite}">
        <path data-emblem d="M0-19a11 11 0 1 0 10 17Q-3-3 0-19"/>
        <text y="23" font-size="18" data-mode-name>Night</text>
      </g>
      <circle cy="-68" r="5" fill="#132331" stroke="#b4efe7" stroke-width="2"/>
    </g>
  </g>`;
}

function thread(d: string, name: string, visible = true) {
  return `<g data-thread="${name}" fill="none" visibility="${visible ? 'visible' : 'hidden'}">
    <path d="${d}" pathLength="1" stroke-dasharray="1" stroke="#0d2634" stroke-width="6"/>
    <path d="${d}" pathLength="1" stroke-dasharray="1" stroke="#61ffee" stroke-width="2.7"/>
  </g>`;
}

function chain(small: boolean) {
  const [x, y] = small ? [305, 62] : [540, 393];
  const d = small ? 'M229 40Q258 5 289 36' : 'M540 279Q544 310 540 344';
  return `<g data-chain visibility="hidden">
    <path d="${d}" stroke="#152337" stroke-width="12" fill="none"/>
    <path d="${d}" stroke="#dbeaf6" stroke-width="7" stroke-dasharray="11 3" fill="none"/>
    <g transform="translate(${x} ${y})">
      <circle cy="4" r="${small ? 56 : 74}" fill="#152437"/>
      <circle r="${small ? 55 : 73}" fill="url(#enamel)" stroke="url(#edge)" stroke-width="4"/>
      <circle r="${small ? 49 : 64}" fill="#044240"/>
      <text y="-6" font-size="${small ? 13 : 17}" fill="white">switch.focus</text>
      <text y="16" font-size="${small ? 13 : 17}" fill="#a3f6e9">16 screens</text>
    </g>
  </g>`;
}

export function tokens(small: boolean) {
  const ringPoint = (wren: boolean) => {
    const { x, y, screen, ringWidth } = placement(small, wren);
    return `${x + screen + ((small || wren ? -1 : 1) * ringWidth) / 2} ${y + (small ? 0 : -12)}`;
  };
  return drawing(
    small ? 'trim-p' : 'trim-w',
    `
    ${studio(small)}
    ${dashboard(small, false)}${dashboard(small, true)}
    ${press()}
    ${destinations(small)}
    <g data-fleet visibility="hidden">
      ${loom(small ? 'M12 130H368' : 'M85 484H993')}
      ${repeat(
        16,
        (
          i,
        ) => `<g transform="translate(${small ? 18 + 23 * i : 90 + 60 * i} ${small ? 130 : 484}) scale(${small ? 0.55 : 1.3})">
        <rect x="-20" y="-14" width="40" height="29" rx="4" fill="#101c2a" stroke="url(#steel)" stroke-width="2"/>
        <rect data-mini x="-14" y="-8" width="28" height="17" rx="2" fill="#fff" stroke-width="5"/>
        <path d="M-7 1H7" stroke="#007571" stroke-width="4"/>
      </g>`,
      )}
    </g>
    ${book(small)}
    ${blueprint(small)}
    ${thread(small ? 'M45 477Q6 472 6 419V120Q6 2 146 32' : 'M422 104Q425 172 483 184', 'day', false)}
    ${thread(small ? 'M337 477Q374 493 374 419V69Q374 4 227 38' : 'M658 104Q656 171 599 184', 'night', false)}
    ${thread((small ? 'M141 83Q18 80 13 163V195Q13 204 ' : 'M475 250Q457 297 ') + (small ? '22 204 ' : '419 297 ') + 'L' + ringPoint(false), 'mile')}
    ${thread(small ? 'M239 78Q372 71 372 150V484Q363 519 26 517Q7 515 9 480Q9 457 86 482' : 'M479 162Q299 196 399 88', 'design')}
    ${thread((small ? 'M157 100Q10 89 10 195V339Q10 349 27 349' : 'M605 250Q626 297 672 297') + 'L' + ringPoint(true), 'wren')}
    ${chain(small)}
    ${badge(small)}`,
  );
}
