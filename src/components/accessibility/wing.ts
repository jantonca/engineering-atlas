import { drawing } from './materials';
import { hall, beam, stud, plate } from './objects';
import { guide } from './audioGuide';

const defects = [
  ['Map', 'No alt'],
  ['Gilt text', '3.2 to 1'],
  ['Switch', 'Skipped'],
  ['Focus', 'Lost'],
  ['Book', 'Hidden'],
  ['Results', 'Silent'],
  ['Timer', 'Expired'],
];

function symbol(index: number) {
  return [
    '<path d="M-24-14l16-6 16 6 16-6v34L8 20l-16-6-16 6ZM-8-20V14M8-14V20M-19 5L0-8 17 8"/>',
    '<text font-size="35" font-weight="800" y="12" stroke="none" fill="#ffe8ab">Aa</text>',
    '<path d="M-22 15h44v6h-44ZM-8 13a9 9 0 1 1 16 0M3 1L17-15"/><circle cx="18" cy="-16" r="6"/>',
    '<path d="M-21-19h16M-21-19v16M21-19H5M21-19v16M-21 18h10M-21 18V5M21 18V5M21 18H10M-6-6l12 12M-6 6L6-6"/>',
    '<rect x="-18" y="-3" width="36" height="21" rx="5"/><path d="M-25-18h50V4h-50Z" fill="#b85934"/>',
    '<path d="M-20-13h41v25H0L-12 21V12H-20ZM-24-22L24 22"/>',
    '<path d="M-18-21H18M-18 21H18M-13-20C-13 0 13 0 13 20H-13C-13 0 13 0 13-20ZM-6 16L0 9 6 16Z"/>',
  ][index];
}

function tag(index: number, x: number, y: number, small: boolean) {
  const outline = 'M-58-60L-34-84H34L58-60V84H-58Z';
  const size = small ? 0.656 : 1.06;
  const [label, problem] = defects[index];
  return `<g transform="translate(${x} ${y}) scale(${size})">
    <path d="M0-72Q-18-109 0-114Q25-110 0-72Z" stroke="#f0c987" stroke-width="3" fill="none"/>
    <circle cy="-112" r="6" fill="url(#knob)"/>
    <path d="${outline}" transform="translate(5 6)" fill="#130f1c"/>
    <path d="${outline}" fill="url(#leather)" stroke="#c2915e" stroke-width="2"/>
    <path d="${outline}" fill="url(#grain)" opacity=".53"/>
    <path data-unseen d="${outline}" fill="#0c0814" opacity=".61"/>
    <g data-found>
      <path d="${outline}" fill="url(#verified)" stroke="#89ffde" stroke-width="4"/>
      <path d="M26-56l7 7 14-16" stroke="#97ffe1" stroke-width="6" fill="none"/>
    </g>
    <g data-flare opacity="0">
      <ellipse rx="110" ry="140" fill="url(#aura)"/>
      <path d="${outline}" fill="#521493" stroke="#f5ceff" stroke-width="5"/>
      <path d="${outline}" transform="scale(.91 .93)" stroke="#db9aff" stroke-width="3" fill="none"/>
    </g>
    <path d="${outline}" transform="scale(.92 .94)" stroke="#fff0bd" stroke-opacity=".46"
      stroke-dasharray="4 5" fill="none"/>
    <circle cy="-69" r="7" fill="#140e1a" stroke="url(#plate)" stroke-width="4"/>
    <g text-anchor="middle" data-legend>
      <g transform="translate(0 -13)" fill="none" stroke="#ffda92" stroke-width="3.5"
        stroke-linejoin="round">${symbol(index)}</g>
      <g class="inscription" fill="#fff4da" font-size="21">
        <text y="-42">D${index + 1}</text>
        <text y="32">${label}</text>
        <text y="60">${problem}</text>
      </g>
    </g>
  </g>`;
}

function lamp(small: boolean) {
  const height = small ? 326 : 304;
  return `<g data-lamp opacity="0">
    <path d="M-38 34L-94 ${height}H94L38 34Z" fill="url(#violet)"/>
    <path d="M-7 32L-12 ${height}H12L7 32Z" fill="url(#violet)" opacity=".75"/>
    <ellipse cy="${height}" rx="123" ry="23" fill="url(#aura)"/>
    <g transform="scale(${small ? 0.76 : 1})">
      <rect x="-12" y="-16" width="24" height="38" fill="url(#metal)"/>
      <path d="M-68 25L-46-1H46L68 25V46H-68Z" stroke="#1c1427" stroke-width="4" fill="url(#metal)"/>
      <rect x="-67" y="19" width="134" height="27" rx="8" fill="#15152b" stroke="#966b44" stroke-width="3"/>
      <rect x="-55" y="25" width="110" height="14" rx="5" fill="#b040ff"/>
      <path d="M-50 31H50" stroke="#ffe5ff" stroke-width="5" stroke-linecap="round"/>
      ${[-60, 60].map((x) => `<circle cx="${x}" cy="32" r="4" fill="url(#knob)"/>`).join('')}
      <ellipse cy="38" rx="100" ry="53" fill="url(#aura)" opacity=".6"/>
    </g>
  </g>`;
}

function blueprint() {
  return `<g data-plan opacity="0">
    <path d="M-156-37H144L156 35H-144Z" fill="#103d60" stroke="#afecff" stroke-width="2"/>
    <path d="M-139-25H129L137 25H-131Z" fill="none" stroke="#95e3ff" stroke-dasharray="4 3"/>
    <text class="code" font-size="17" fill="#fff" text-anchor="middle" y="6">&lt;img src="map.svg"&gt;</text>
  </g>`;
}

function pen() {
  return `<g data-pen opacity="0">
    <path d="M0 0L7-31L104-128L124-110L25-11Z" fill="url(#metal)" stroke="#41141d" stroke-width="3"/>
    <path d="M20-48L83-111L106-88L42-25Z" fill="url(#velvet)" stroke="url(#plate)" stroke-width="3"/>
    <path d="M0 0L13-22" stroke="#ff7d55" stroke-width="5"/>
  </g>`;
}

function processStrip(small: boolean) {
  const labels = [
    'Design notes',
    'Lint',
    'Component stories',
    'CI · axe in each state',
    'Keys + screen reader',
    'Disabled visitors',
  ];
  if (small) {
    // Read across each pair. The brass pins sit on the frames, clear of the lettering.
    const plates = labels.map((label, index) => {
      const second = index % 2 === 1;
      const width = second ? 140 : 144;
      return `<g transform="translate(${second ? 152 : 0} ${Math.floor(index / 2) * 54})">
        ${second ? '' : '<path d="M140 0h18" stroke="url(#plate)" stroke-width="5"/>'}
        <rect y="-22" width="${width}" height="44" rx="6" fill="#0e202b" stroke="#deb975"/>
        <circle cx="12" cy="-20" r="6" fill="url(#knob)" stroke="#ffed9d"/>
        <circle data-checkpoint cx="12" cy="-20" r="4.5" fill="#89ffde" stroke="#083327"/>
        <text x="${width / 2}" y="5" text-anchor="middle" fill="#fff6db">${label}</text>
      </g>`;
    });
    return `<g data-process transform="translate(39 375)" font-size="14" font-weight="650"
      style="font-family:var(--font-display); font-variation-settings:'wdth' 80">${plates.join('')}</g>`;
  }
  return `<g data-process opacity="1" transform="translate(84 405)">
    <path d="M0 0H717.5" stroke="url(#plate)" stroke-width="4"/>
    ${labels
      .map(
        (label, index) => `<g transform="translate(${143.5 * index} 0)">
      <circle r="8" fill="url(#knob)" stroke="#ffed9d"/>
      <circle data-checkpoint r="6" fill="#89ffde" stroke="#083327"/>
      <rect x="-69" y="15" width="138" height="54" fill="#0e202b" rx="5" stroke="#deb975"/>
      <text y="48" text-anchor="middle" font-size="15" font-weight="650" fill="#fff6db">${
        index < 2
          ? label
          : `<tspan x="0" y="38">${label.slice(0, label.lastIndexOf(' '))}</tspan>
           <tspan x="0" y="57">${label.slice(label.lastIndexOf(' ') + 1)}</tspan>`
      }</text>
    </g>`,
      )
      .join('')}
  </g>`;
}

export function wing(small: boolean) {
  const width = small ? 370 : 1040;
  const positions = defects.map((_, index) =>
    small
      ? [53 + (index % 4) * 88 + (index > 3 ? 40 : 0), 114 + Math.floor(index / 4) * 153]
      : [88 + index * 144, 191],
  );
  const [firstX, firstY] = positions[0];
  const [deskX, deskY] = small ? [185, 374] : [465, 408];
  const [radiusX, radiusY] = small ? [41, 59] : [69, 101];
  const rail = small ? 8 : 26;
  return drawing(
    small ? 'wing-p' : 'wing-l',
    `
    <defs>
      <linearGradient id="verified" x2=".45" y2="1">
        <stop stop-color="#276257"/><stop offset=".45" stop-color="#15463e"/><stop offset="1" stop-color="#092633"/>
      </linearGradient>
      <linearGradient id="leather" x2=".35" y2="1">
        <stop stop-color="#854128"/><stop offset=".49" stop-color="#52281e"/><stop offset="1" stop-color="#361f22"/>
      </linearGradient>
      <linearGradient id="violet">
        <stop stop-color="#9e32ff" stop-opacity="0"/><stop offset=".34" stop-color="#b060ff" stop-opacity=".29"/>
        <stop offset=".5" stop-color="#efd6ff" stop-opacity=".65"/>
        <stop offset=".66" stop-color="#b060ff" stop-opacity=".29"/>
        <stop offset="1" stop-color="#9e32ff" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="aura">
        <stop stop-color="#ead1ff"/><stop offset=".6" stop-color="#ae47ff" stop-opacity=".72"/>
        <stop offset="1" stop-color="#9424ff" stop-opacity="0"/>
      </radialGradient>
    </defs>
    ${hall(width, 620, small ? 323 : 300, rail)}
    <rect data-shade width="100%" height="100%" fill="#040519" opacity=".5"/>
    <path d="M0 ${rail}H${width}" stroke="url(#metal)" stroke-width="7"/>
    ${positions.map(([x, y], index) => tag(index, x, y, small)).join('')}
    ${positions.map(([x, y]) => stud(x, y + (small ? 67 : 126))).join('')}
    <path data-scan d="M-65 ${rail}h${width + 130}" fill="none"/>
    ${lamp(small)}
    <g transform="translate(${deskX} ${deskY}) scale(${small ? 0.84 : 1.5})">
      <g data-counter opacity="0">
        ${plate(-145, -37, 290, 74)}
        <text data-scope class="inscription engraved" font-size="18" text-anchor="middle" y="-9"/>
        <rect x="-124" y="1" width="248" height="28" rx="5" fill="#1e122c"/>
        <text data-reading fill="#efdbff" text-anchor="middle" font-size="18" y="21" font-weight="700"/>
      </g>
      <g data-comment opacity="0" transform="rotate(-4)">
        <rect x="-148" y="-32" width="296" height="91" rx="6" fill="url(#paper)" transform="rotate(9)"/>
        <rect x="-148" y="-47" width="296" height="94" rx="6" fill="url(#paper)"/>
        <text fill="#231c23" text-anchor="middle" font-weight="650" font-size="17">
          <tspan y="-14">“Time ran out while I was</tspan><tspan x="0" y="11">listening to the tour.”</tspan>
        </text>
        <path d="M-113 25H113" stroke="#9f7353"/>
      </g>
    </g>
    <g transform="translate(${deskX} ${deskY}) scale(${small ? 0.84 : 1.5})">
      ${blueprint()}
    </g>
    <path data-circle opacity="0" d="M${firstX + radiusX} ${firstY}a${radiusX} ${radiusY} 0 1 1 -${2 * radiusX} 0
      a${radiusX} ${radiusY} 0 1 1 ${2 * radiusX} 0" fill="none" stroke="#ff936e" stroke-width="4"/>
    <path data-check d="M${deskX - 85} ${deskY + 19}h170L${firstX + radiusX} ${firstY}" fill="none"/>
    ${pen()}
    <path data-walk d="M${positions[2]}L${positions[3]}L${positions[4]}" fill="none"/>
    ${beam(-25, 589, small ? 89 : 166)}
    ${processStrip(small)}
    ${guide(small, 620, 'Time ran out.')}
  `,
  );
}
