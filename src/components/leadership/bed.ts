import { drawing, repeat } from './materials';
import { crystalEdge, pin, shadow, pots } from './objects';
import { sapling } from './sapling';

function stake(x: number, y: number, w: number, lines: string[], small: boolean, key = '', paint = '#12493c') {
  const r = w / 2,
    h = small ? 10 : 15,
    b = lines.length * h + 4,
    foot = b + (small ? 14 : 25);
  return `<g transform="translate(${x} ${y})">
  ${shadow(3, foot, 24, 6)}
  <g ${key ? `data-${key}` : ''}>
    <path d="M-9 0H9V${foot - 9}L0 ${foot}L-9 ${foot - 8}Z" fill="url(#stock)" stroke="#703720" stroke-width="3"/>
    <path d="M${-r} ${-b}H${r}V${b}H${-r}Z" transform="translate(4 4)" fill="#391c16"/>
    <rect x="${-r}" y="${-b}" width="${w}" height="${b * 2}" rx="4" fill="${paint}" stroke="#ffdf93" stroke-width="3"/>
    <rect x="${-r}" y="${-b}" width="${w}" height="${b * 2}" fill="url(#fibres)"/>
    ${lines.map((line, i) => `<text y="${(i * 2 + 1 - lines.length) * h + h * 0.56}" fill="#fff7d1" font-size="${small ? 15 : 22}">${line}</text>`).join('')}
  </g>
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
    <path data-cord stroke="#4a2413" stroke-width="9" fill="none" d="${small ? 'M21 258H267' : 'M643 240L612 431'}"/>
    <path data-cord stroke="#ffe485" stroke-width="5" fill="none" d="${small ? 'M21 258H267' : 'M643 240L612 431'}"/>
    ${(small
      ? [
          [21, 258],
          [267, 258],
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
  ${small ? stake(236, 82, 87, ['Head of', 'dispatch', 'closes it'], true, 'dispatch', '#74301f') : stake(692, 119, 236, ['Head of dispatch', 'closes exception'], false, 'dispatch', '#74301f')}
  ${border(small)}
  ${
    small
      ? `
   ${stake(141, 436, 146, ['Mira decides'], true)}
   ${stake(141, 391, 163, ['Trial plan · Mira'], true, 'trial', '#7c361f')}
   ${stake(83, 333, 106, ['Which orders', 'to test'], true, 'orders')}
   ${stake(202, 333, 96, ['Which', 'nights'], true, 'nights')}
   ${stake(146, 287, 183, ['Kiosk switch-over plan'], true, 'kiosk')}
   ${stake(141, 213, 144, ['Lead decides'], true, '', '#4f3524')}
  `
      : `
   ${stake(220, 258, 209, ['Mira decides'], false)}
   ${stake(220, 321, 232, ['Trial plan · Mira'], false, 'trial', '#7c361f')}
   ${stake(126, 390, 162, ['Which orders', 'to test'], false, 'orders')}
   ${stake(309, 390, 139, ['Which', 'nights'], false, 'nights')}
   ${stake(511, 350, 175, ['Kiosk switch', 'plan'], false, 'kiosk')}
   ${stake(732, 281, 172, ['Lead decides'], false, '', '#4f3524')}
  `
  }
  ${sapling(small)}
  ${fieldNotes(small)}`,
  );
}
