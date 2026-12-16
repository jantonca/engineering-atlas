import { drawing, repeat } from './materials';
import { crystalEdge, pin, shadow, pots } from './objects';
import { sapling } from './sapling';

function stake(x: number, y: number, w: number, lines: string[], small: boolean, key: string, angle: number) {
  const r = w / 2,
    h = small ? 75 : 133,
    tip = small ? 27 : 46;
  const shape = `M${-r} ${-h + 5}l5-6H${r - 4}l4 5V${-tip}L2 4L${-r} ${-tip}Z`;
  return `<g transform="translate(${x} ${y})">
    <g data-${key}>
      ${shadow(2, 2, r * 0.85, 7)}
      <g transform="rotate(${angle})">
       <path d="${shape}" fill="#552a1c" transform="translate(5 2)" stroke="#311b18" stroke-width="3"/>
       <path d="${shape}" fill="url(#stock)" stroke="#713b1f" stroke-width="2"/>
       <path d="${shape}" fill="url(#fibres)"/>
       <path d="M${-r + 3} ${-h + 5}H${r - 3}" stroke="${key === 'trial' ? '#a34427' : '#125247'}" stroke-width="8"/>
       <path d="M${-r + 5} ${-h + 12}V${-tip}L0 2" stroke="#fff1b8" stroke-width="2" fill="none"/>
       ${lines.map((line, i) => `<text y="${-(h + tip) / 2 + (i - (lines.length - 1) / 2) * (small ? 16 : 25) + (small ? 8 : 11)}" fill="#332111" font-size="${small ? 14 : 21}">${line}</text>`).join('')}
      </g>
      <path d="M-17 3l10-7 9 3 4-4 13 9" fill="#523024"/>
    </g>
 </g>`;
}

function benchPot(small: boolean) {
  return `<g transform="${small ? 'translate(239 100)' : 'translate(677 141) scale(1.47)'}">
  <path d="M-57 43H53V55H-57Z" fill="url(#plank)" stroke="#471f13" stroke-width="3"/>
  <path d="M-57 42L-45 32H57L53 42Z" fill="url(#zinc)"/>
  <path d="M-41 56V78M39 56V78" stroke="#482317" stroke-width="9"/>
  <path d="M-36 0L-29 40H26L36 0" fill="url(#pot)" stroke="#672c19" stroke-width="3"/>
  <ellipse rx="40" ry="9" stroke="#ea9662" stroke-width="4" fill="#43291d"/>
  ${stake(0, 2, 77, ['Close', 'exception'], true, 'dispatch', 5)}
  <path d="M-39 1Q0 13 39 1V14Q0 24-39 14Z" fill="url(#pot)" stroke="#77321f" stroke-width="2"/>
  <text y="32" font-size="13" fill="#fff6dc" stroke="#61291a" paint-order="stroke" stroke-width="4">Dispatch</text>
 </g>`;
}

function fieldNotes(small: boolean) {
  return `<g transform="${small ? 'translate(99 80) scale(.71)' : 'translate(210 116)'}">
   <g data-plan>
     <path d="M-124-91H129V96H-124Z" transform="rotate(2)" fill="#734321"/>
     <path d="M-125-94H126V92H-125Z" fill="url(#stock)" stroke="#733719" stroke-width="3"/>
     <path d="M-125-94H126V92H-125Z" fill="url(#fibres)"/>
     <text y="-52" font-size="24" fill="#341e16">Heated van trial</text>
     <path d="M-113-43H113M-113-1H113M-113 38H113" stroke="#905735" fill="none" stroke-width="1.4"/>
     <clipPath id="rub"><rect data-rub x="-120" y="-39" height="77" width="0"/></clipPath>
     <g clip-path="url(#rub)" fill="#8c271b" font-size="20">
       <text y="-15">No midnight orders</text><text y="24">No way back</text>
       <path d="M-101-9Q-74-14 83-8L-52-6M-71 31L72 29" stroke="#923a27" fill="none" stroke-width="2"/>
     </g>
     <g data-revision fill="#124135" font-size="20">
       <text y="-15">Test midnight orders ✓</text><text y="24">Fall back to local ✓</text>
     </g>
     <g data-credit>
       <path d="M-114 44H114V84H-114Z" fill="#164439"/>
       <text y="72" font-size="22" fill="#fff3ce">Author · Mira</text>
     </g>
     <g data-nib visibility="hidden">
       <path d="M0 0L-7-24V-98H7V-24Z" fill="#ffe7ac" stroke="#2b1913" stroke-width="2"/>
       <path d="M-8-98H8V-25H-8Z" fill="#db7524"/>
       <path d="M0 0L-4-12H4Z" fill="#2b1817"/>
       <path d="M-8-95H8V-113H-8Z" fill="#ee917b" stroke="#41251a" stroke-width="2"/>
     </g>
     <g data-eraser visibility="hidden"><rect x="-19" y="-62" width="38" height="78" fill="#eeae90" stroke="#573021" stroke-width="3" rx="7"/><path d="M-19-50H19V-11H-19Z" fill="#206254"/></g>
     <g data-peg>${pin(-7, -87)}</g>
   </g>
 </g>`;
}

function border(small: boolean) {
  const right = small ? 265 : 815,
    top = small ? 202 : 270,
    front = small ? 479 : 435;
  const soil = `M9 ${front}L40 ${top}H${right + 28}L${right} ${front}Z`;
  return `<path d="M9 ${front}H${right}L${right + 28} ${top}v56L${right} ${front + 51}H9Z" fill="#422119" stroke="#311a15" stroke-width="5"/>
  <path d="M9 ${front}H${right}v53H9Z" fill="url(#plank)" stroke="#401b16" stroke-width="4"/>
  <path d="${soil}" stroke="#cd8450" stroke-width="14" fill="#332120" stroke-linejoin="round"/>
  <path d="${soil}" fill="url(#fleck)" opacity=".6"/>
  <path d="M9 ${front + 7}H${right}L${right + 28} ${top}" stroke="#ffb57b" stroke-width="4" fill="none"/>
  ${[30, right - 30].map((x) => `<g transform="translate(${x} ${front + 30})"><path d="M-11-25H11V23H-11Z" fill="url(#zinc)"/><circle r="6" fill="url(#cast)" stroke="#733419" stroke-width="2"/></g>`).join('')}
  ${repeat(small ? 4 : 13, (i) => `<use href="#sprig" transform="translate(${48 + 55 * i} ${front - 10}) scale(.7 ${0.48 + (i % 4) * 0.11})"/>`)}
  <g data-boundary>
    <path data-cord stroke="#4a2413" stroke-width="9" fill="none" d="${small ? 'M21 299H267' : 'M643 240L612 431'}"/>
    <path data-cord stroke="#ffe485" stroke-width="5" fill="none" d="${small ? 'M21 299H267' : 'M643 240L612 431'}"/>
    ${(small
      ? [
          [21, 299],
          [267, 299],
        ]
      : [
          [643, 240],
          [612, 431],
        ]
    )
      .map(
        ([x, y]) =>
          `<g transform="translate(${x} ${y})"><path d="M0-11V31" stroke="#a66d39" stroke-width="14"/><path d="M-8-4H8M-8 2H8" stroke="#ffdf75" stroke-width="4"/><ellipse cy="-11" rx="8" ry="4" fill="#ffdc95"/></g>`,
      )
      .join('')}
  </g>`;
}

export function bed(small: boolean) {
  const w = small ? 380 : 1080;
  return drawing(
    small ? 'bed-p' : 'bed-w',
    `
  <rect width="100%" height="100%" fill="url(#pane)"/>
  <ellipse cx="${w * 0.42}" cy="185" rx="${w * 0.68}" ry="180" fill="url(#glow)"/>
  ${repeat(
    small ? 5 : 9,
    (i) => `<g transform="translate(${i * (small ? 89 : 137)} 0)">
    <path d="M12 195V50L39 0M12 50L-38 0" stroke="var(--iron)" stroke-width="6" fill="none"/>
    <path d="M23 83l49-54H55L23 62ZM50 92l20-28v9Z" fill="#fff" opacity=".27"/>
    <path d="M30 3l-9 19M70 73l-4 11M53 37l-6 5" stroke="var(--ice)" stroke-width="3" stroke-linecap="round"/>
   </g>`,
  )}
  <path d="M0 55H1080M0 155H1080" stroke="var(--iron)" stroke-width="6"/>
  <path d="M0 157H1080V353H0Z" fill="url(#wash)"/>
  <path d="M0 352H1080V534H0Z" fill="var(--gravel)"/>
  <path d="M0 352H1080V534H0Z" fill="url(#fleck)"/>
  ${crystalEdge(0, 156, w, small ? 12 : 36)}
  ${small ? '' : pots(382, 193, 4, 1.14)}
  ${benchPot(small)}
  ${border(small)}
  <g font-size="${small ? 17 : 24}" fill="#fff4bc" stroke="#472215" paint-order="stroke" stroke-width="5">
    <text x="${small ? 134 : 214}" y="${small ? 516 : 473}">Mira decides</text>
    ${small ? '<path d="M40 178H295V209H40Z" fill="url(#plank)" stroke="#542a1a"/>' : ''}
    <text x="${small ? 155 : 690}" y="${small ? 200 : 473}">Lead decides</text>
  </g>
  ${
    small
      ? `
    ${stake(58, 463, 61, ['Trial', 'plan'], true, 'trial', -7)}
    ${stake(141, 464, 66, ['Which', 'orders'], true, 'orders', 4)}
    ${stake(215, 456, 63, ['Which', 'nights'], true, 'nights', 9)}
    ${stake(202, 292, 68, ['Who', 'reviews'], true, 'reviewer', 6)}
    ${stake(101, 382, 63, ['Kiosk', 'switch'], true, 'handover', -6)}
  `
      : `
    ${stake(98, 401, 94, ['Trial', 'plan'], false, 'trial', -8)}
    ${stake(220, 384, 107, ['Which', 'orders'], false, 'orders', -3)}
    ${stake(341, 403, 94, ['Which', 'nights'], false, 'nights', 7)}
    ${stake(712, 402, 112, ['Who', 'reviews'], false, 'reviewer', 6)}
    ${stake(499, 386, 105, ['Kiosk', 'switch'], false, 'handover', -5)}
  `
  }
  ${sapling(small)}
  ${fieldNotes(small)}`,
  );
}
