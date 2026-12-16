import { gradient, down, repeat } from './materials';
import { crystalEdge, pots, shadow } from './objects';
import { balance } from './balance';

function windowLight() {
  return `<g>
    <path d="M-145 100V-72A145 145 0 0 1 145-72V100Z" fill="url(#vault)" stroke="#261d23" stroke-width="20"/>
    <path d="M-145 100V23Q-84-10-14 22T145-10V100Z" fill="var(--hill)"/>
    <path d="M-140 90l25-59-16 3 29-46-14 5 28-59 25 59-11-3 20 39-7-3 16 33 27-48-14 3 27-38 23 43-13-5 20 40 14-25-10 6 28-65-10 6 21-44 21 44-11-3 22 52-7-1 34 61Z" fill="var(--fir)"/>
    <path d="M-145 100V-72A145 145 0 0 1 145-72V100ZM-145-72H145M0 95V-217M-145 13H145M-74-72V99M74-72V99M-102-174L0-72 102-174" fill="none" stroke="var(--iron)" stroke-width="7"/>
    <path d="M-143-66L-11-198M69-202L-139 12M6 90L143-55" stroke="var(--ice)" stroke-width="22" opacity=".15"/>
    <path d="${repeat(55, (i) => `M${-141 + ((i * 47) % 280)} ${((i * i * 31) % 160) - 71}v${(i % 5) + 1}`)}" stroke="#c1efff" stroke-width="2" opacity=".7"/>
    <path d="M-165 95H165v17H-165Z" fill="url(#plank)" stroke="var(--knot)" stroke-width="3"/>
    ${crystalEdge(-143, 94, 290, 21)}
    ${crystalEdge(-143, -74, 290, 16)}
    ${pots(-106, 94, 3, 0.79)}
  </g>`;
}

function tools() {
  return `<g transform="translate(28 -2)">
    <path d="M0 0v108" stroke="url(#bar)" stroke-width="12"/>
    <path d="M-25 100Q0 85 25 100Q30 164 0 187Q-30 160-25 100Z" fill="url(#zinc)" stroke="#253746" stroke-width="4"/>
    <path d="M0 87V166" stroke="var(--iron)" stroke-width="4"/>
    <path d="M84 0v148" stroke="url(#bar)" stroke-width="16"/>
    <path d="M56 190V125H112V190M84 125V190" stroke="var(--steel)" stroke-width="9" fill="none"/>
    <path d="M50 0v34M131 0v23" stroke="#a99d6e" stroke-width="3"/>
    <path d="M-16 0v59M74 0v59" stroke="#d49764" stroke-width="17"/>
  </g>`;
}

export function shed(small: boolean) {
  const w = small ? 380 : 1080,
    h = small ? 534 : 520,
    floor = small ? 415 : 408;
  return `<defs>
      ${gradient('boards', ['#221a20', 'var(--timber)', 'var(--knot)'], down)}
      <g id="arch">${windowLight()}</g>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#wash)"/>
    <use href="#arch" transform="${small ? 'translate(18 65) scale(.87)' : 'translate(172 94)'}"/>
    <use href="#arch" transform="${small ? 'translate(365 65) scale(-.87 .87)' : 'translate(888 94) scale(-1 1)'}"/>
    <path d="M0 ${floor - 107}H${w}v107H0Z" fill="var(--knot)"/>
    <path d="M0 ${floor - 107}H${w}M0 ${floor - 83}H${w}" stroke="url(#plank)" stroke-width="19"/>
    ${small ? '' : tools()}
    <path d="M0 0H${w}V${floor}H0Z" fill="var(--shade)" opacity=".5"/>
    <ellipse cx="${w / 2}" cy="42" rx="${w * 0.32}" ry="290" fill="url(#glow)" opacity=".47"/>
    <path d="M0 ${floor}H${w}V${h}H0Z" fill="url(#boards)"/>
    <path d="${repeat(13, (i) => `M${(i * w) / 12} ${floor}l${(i - 6) * 17} 134`)}" stroke="#180e11" stroke-width="2" opacity=".6"/>
    <path d="M0 ${floor}H${w}V${h}H0Z" fill="url(#fibres)" opacity=".4"/>
    ${pots(small ? 312 : 948, h - 31, small ? 2 : 3, small ? 0.9 : 1.05)}
    ${shadow(w / 2, floor + 40, w * 0.58, 63)}`;
}

export function calendar(small: boolean) {
  const { cx, calendarY } = balance(small);
  return `<g transform="translate(${cx} ${calendarY}) scale(${small ? 0.65 : 1})">
    <path d="M-107-68H108V84H-107Z" fill="#2e1e19" stroke="url(#cast)" stroke-width="4"/>
    <path d="M-98-60H98V77H-98Z" fill="#a67643"/>
    <path d="M-99 69H98M-98 73H98" stroke="#ffecbd" stroke-width="2"/>
    <rect x="-100" y="-64" width="200" height="131" fill="url(#stock)"/>
    <rect x="-100" y="-64" width="200" height="131" fill="url(#fibres)"/>
    <text data-period y="-31" font-size="22" fill="var(--pencil)">Forecast</text>
    <path d="M-100-21H100" stroke="#583323" stroke-width="2" stroke-dasharray="6 4"/>
    <g data-sheet fill="#472316">
      <text data-date y="21" font-size="47">6–20</text>
      <text data-unit y="48" font-size="22">Changes</text>
    </g>
    <g data-tear opacity="0">
      <path d="M-100-21${repeat(20, () => 'l5 3 5-3')}V67H-100Z" fill="url(#stock)" stroke="#7f552b"/>
      <text data-previous y="20" font-size="46" fill="#693b25"></text>
    </g>
    ${repeat(5, (i) => `<path d="M${-80 + i * 40} -75v19" stroke="url(#bar)" stroke-width="9" stroke-linecap="round"/>`)}
  </g>`;
}
