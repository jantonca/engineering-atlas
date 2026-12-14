type Stop = [number, string, number?];

function finish(id: string, stops: Stop[], axis = '') {
  const tag = axis === 'radial' ? 'radialGradient' : 'linearGradient';
  return `<${tag} id="${id}" ${tag === 'linearGradient' ? axis : ''}>
    ${stops
      .map(
        ([at, colour, opacity = 1]) => `<stop offset="${at}" stop-color="${colour}"
      stop-opacity="${opacity}"/>`,
      )
      .join('')}
  </${tag}>`;
}

const down = 'x2="0" y2="1"';
const diagonal = 'x2=".94" y2=".38"';
const brass = 'var(--gold)',
  edge = 'var(--rim)',
  dark = 'var(--bronze)';
const finishes = [
  finish('metal', [
    [0, dark],
    [0.13, brass],
    [0.29, edge],
    [0.45, brass],
    [0.76, '#914315'],
    [0.93, '#efb54d'],
    [1, dark],
  ]),
  finish(
    'gilt',
    [
      [0, edge],
      [0.53, brass],
      [1, dark],
    ],
    diagonal,
  ),
  finish(
    'plate',
    [
      [0, '#ca8635'],
      [0.29, '#ffdd87'],
      [0.47, '#ffedac'],
      [0.74, '#dd9a40'],
      [1, '#efc16b'],
    ],
    diagonal,
  ),
  finish(
    'knob',
    [
      [0, '#fffeda'],
      [0.16, edge],
      [0.36, brass],
      [0.63, dark],
      [0.84, '#4e1e0d'],
      [1, brass],
    ],
    'radial',
  ).replace('Gradient id', 'Gradient fx=".27" fy=".18" id'),
  finish(
    'stone',
    [
      [0, 'var(--stone)'],
      [0.4, 'var(--ivory)', 0.75],
      [1, 'var(--stone)'],
    ],
    diagonal,
  ),
  finish('velvet', [
    [0, '#470d24'],
    [0.11, '#c84755'],
    [0.23, 'var(--velvet)'],
    [0.37, '#510c28'],
    [0.58, '#ac2940'],
    [0.76, '#640e29'],
    [0.88, '#360a20'],
    [1, '#ae3049'],
  ]),
  finish(
    'walnut',
    [
      [0, '#321422'],
      [0.18, '#773722'],
      [0.49, '#a45229'],
      [0.82, '#592422'],
      [1, '#260e16'],
    ],
    diagonal,
  ),
  finish('paper', [
    [0, '#c49b61'],
    [0.08, '#fff7cf'],
    [0.27, '#fffdf2'],
    [0.86, '#faebc4'],
    [0.96, '#be965c'],
    [1, '#fff9df'],
  ]),
  finish(
    'wall',
    [
      [0, 'var(--recess)'],
      [0.32, 'var(--plaster)'],
      [1, 'var(--jamb)'],
    ],
    down,
  ),
  finish(
    'skylight',
    [
      [0, 'var(--sky)'],
      [1, 'var(--sky)', 0],
    ],
    'radial',
  ),
  finish('pane', [
    [0, 'var(--glass)', 0.45],
    [0.18, '#fff', 0.12],
    [0.38, 'var(--glass)', 0.02],
    [0.86, 'var(--glass)', 0.05],
    [1, 'var(--glass)', 0.38],
  ]),
  finish(
    'depth',
    [
      [0, '#dbfeff', 0.32],
      [0.26, '#fff', 0],
      [0.81, 'var(--glass)', 0.03],
      [1, 'var(--glass)', 0.28],
    ],
    down,
  ),
  finish(
    'shadow',
    [
      [0, 'var(--shade)'],
      [0.46, 'var(--shade)', 0.84],
      [1, 'var(--shade)', 0],
    ],
    'radial',
  ),
  finish(
    'light',
    [
      [0, 'var(--halo)', 0.64],
      [0.27, 'var(--torch)', 0.39],
      [0.63, 'var(--torch)', 0.14],
      [1, 'var(--torch)', 0],
    ],
    'radial',
  ),
  finish('beam', [
    [0, 'var(--halo)', 0.66],
    [0.72, 'var(--torch)', 0.23],
    [1, 'var(--torch)', 0],
  ]),
  finish(
    'jade',
    [
      [0, '#edffb4'],
      [0.23, '#50ffc4'],
      [0.65, '#00ae84'],
      [1, '#073e47'],
    ],
    'radial',
  ),
  finish(
    'green',
    [
      [0, '#d6ffb4'],
      [0.2, '#16ffb9', 0.62],
      [1, '#16ffb9', 0],
    ],
    'radial',
  ),
  `<filter id="plaster" x="0" y="0" width="1" height="1">
    <feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="2" seed="11"/>
    <feColorMatrix values="0 0 0 0 .85  0 0 0 0 .81  0 0 0 0 .74  0 0 0 .22 0"/>
  </filter>
  <pattern id="grain" width="90" height="60" patternUnits="userSpaceOnUse">
    <rect width="90" height="60" filter="url(#plaster)"/>
  </pattern>
  <pattern id="veins" width="148" height="93" patternUnits="userSpaceOnUse">
    <path d="M0 15l14 3 32-6 6 3 26-6 10-9M78 9l-4 6-24 11-4 7-13 6-33 27
      M148 66l-21 6-19 16-20 5M148 15l-12 8-6 1-24 22-21 9-9 8" stroke="var(--vein)" fill="none" opacity=".39"/>
    <path d="M0 61l29-22 14-9m15-9 10-5m44 68 8-5 11-13 17-5" stroke="#fff" stroke-width="3" fill="none" opacity=".26"/>
  </pattern>`,
].join('');

// Only authored SVG fragments enter here. Give both compositions their own paint servers.
export function drawing(prefix: string, art: string) {
  return (`<defs>${finishes}</defs>` + art)
    .replaceAll('id="', `id="${prefix}-`)
    .replaceAll('url(#', `url(#${prefix}-`);
}

// Project alternating 4:1 oak blocks through a single vanishing point. Batch by tone.
export function parquet(width: number, y: number, height: number) {
  const unit = width / 33;
  const paths = ['', '', '', '', '', ''];
  const point = (x: number, z: number) => {
    const scale = 1 / (1 - z / 39);
    return `${(width / 2 + unit * x * scale).toFixed(1)} ${(y + (height * z) / (39 - z)).toFixed(1)}`;
  };
  for (let row = -4; row < 20; row++) {
    for (let x = -20 + ((row + 24) % 8); x < 18; x += 8) {
      const plank = (startX: number, startZ: number, width: number, depth: number, tone: number) => {
        paths[tone] +=
          `M${point(startX, startZ)}L${point(startX + width, startZ)} ` +
          `${point(startX + width, startZ + depth)} ${point(startX, startZ + depth)}Z`;
      };
      const tint = Math.abs(x * 3 + row * 7) % 3;
      plank(x, row, 4, 1, tint);
      plank(x + 4, row - 3, 1, 4, tint + 3);
    }
  }
  return `<svg y="${y}" width="${width}" height="${height}" overflow="hidden">
    <g transform="translate(0 ${-y})">
      <rect y="${y}" width="${width}" height="${height}" fill="var(--oak)"/>
      ${paths
        .map(
          (path, index) => `<path d="${path}" fill="${index < 3 ? '#ffd490' : '#220d1a'}"
        fill-opacity="${0.03 + (index % 3) * 0.085}" stroke="var(--oak-edge)" stroke-width=".75"/>`,
        )
        .join('')}
      <rect y="${y}" width="${width}" height="${height}" fill="url(#grain)" opacity=".6"/>
      <rect y="${y}" width="${width}" height="${height}" fill="url(#depth)" opacity=".23"/>
    </g>
  </svg>`;
}
