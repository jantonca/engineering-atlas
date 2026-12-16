import { repeat, gradient, down } from './materials';
import { pool } from './objects';

function skyline(w: number, h: number) {
  return `<rect width="${w}" height="${h}" fill="url(#sky)"/>
    <g transform="scale(${w / 1000} ${h / 250})">
      ${pool(173, 90, 300, 218, 'warm')}
      <circle cx="173" cy="90" r="49" fill="var(--sun)"/>
      <path d="M0 88h71l90-5-45 8 150 3-266 8ZM495 51l177-7 33-9 221 6-122 8ZM310 27l143-8 55 4-37 4Z" fill="#ffe9bf" opacity=".5"/>
      <path d="M0 151L127 115L273 137L511 85L706 119L925 61L1000 80V250H0Z" fill="var(--ridge)" opacity=".6"/>
      <path d="M0 242V134${repeat(26, (i) => `H${i * 40}V${105 + ((i * 37) % 56)}h27v20h13`)}V250H0Z" fill="var(--ridge)"/>
      ${[42, 71, 821, 953]
        .map(
          (x, i) => `<g transform="translate(${x} ${i % 2 ? 33 : 54})">
        <path d="M-9 151L-4 0H5L10 151" fill="var(--soot)"/>
        <path d="M-5 7H5M-5 19H5" stroke="#fed6a9" stroke-width="5"/>
        <circle r="3" fill="#ff5337"/></g>`,
        )
        .join('')}
      <path d="M0 111Q48 155 91 108M880 102Q954 157 1000 98" fill="none" stroke="#202a44" stroke-width="2"/>
    </g>`;
}

function track(small: boolean) {
  const d = small
    ? 'M115 29H282C397 29 384 70 265 70H91C-22 70 12 29 115 29Z'
    : 'M355 65H740C1031 65 996 151 704 151H224C-42 151 34 65 355 65Z';
  const width = small ? 17 : 38;
  return `<g fill="none">
    <path d="${d}" stroke="#161d32" stroke-width="${width + 8}" transform="translate(0 ${width * 0.36})"/>
    <path d="${d}" stroke="var(--alloy)" stroke-width="${width + 5}"/>
    <path d="${d}" stroke="url(#bank)" stroke-width="${width}"/>
    <path data-road d="${d}" stroke="#fff2bf" stroke-width="${small ? 1.5 : 2.3}" stroke-dasharray="${small ? '7 5' : '18 12'}"/>
    <path d="${d}" stroke="#fc8656" stroke-width="${small ? 2 : 4}" stroke-dasharray="11 18" transform="translate(0 ${width * 0.41})"/>
  </g>
  <g data-racer transform="translate(${small ? '241 70' : '618 151'}) rotate(180)">
    <g transform="scale(${small ? 0.69 : 1.18})">
      <g data-beams><path d="M21-4l85-14v18L21-1M21 5l85 14V0L21 1" fill="url(#beam)"/>${pool(35, 0, 35, 15, 'shine')}</g>
      <path d="M-26-8Q0-12 22-7L26-1 23 7Q-4 12-26 7Z" fill="#ffb734" stroke="#3f2022" stroke-width="2"/>
      <path d="M-16-5H10L16 0 9 6H-16L-19 0Z" fill="#182539"/>
      <path d="M-10-6H4V6H-10Z" fill="#ffdb7b"/>
      <path d="M22-6v4m0 4v4" stroke="#fff" stroke-width="4"/>
      <path d="M-25-7V7" stroke="#f35440" stroke-width="3"/>
    </g>
  </g>`;
}

function roof(small: boolean, x: number, y: number, w: number) {
  const n = small ? 5 : 7;
  const s = w / n;
  return `<g transform="translate(${x} ${y})">
    ${repeat(
      n,
      (i) => `<g transform="translate(${i * s} 0) scale(${s / 124} ${small ? 0.49 : 1})">
      <path d="M0 0V-63L43-86 172-26 124 0Z" fill="#273649" stroke="#0a1b37" stroke-width="3"/>
      <path d="M0-63L43-86 42-28 0 0Z" fill="url(#window)" stroke="var(--truss)" stroke-width="4"/>
      <path d="M0 0V-64L124 0Z" fill="url(#window)"/>
      <path d="M0-58L21-51 4 0H0M39-40L26 0H42L52-37" fill="#fff" opacity=".29"/>
      <path d="M0-64V0H124ZM25-50V0L51-36V0L82-20V0M0-28H69M0-66L43-88 165-30M8-68l126 63" fill="none" stroke="var(--truss)" stroke-width="4"/>
      <path d="M0-62L119 0M0-64L43-87" fill="none" stroke="#fffbd1" stroke-width="2"/>
      ${pool(23, 0, 69, 39, 'warm')}
    </g>`,
    )}
    <path d="M-6 0H${w + 5}l${small ? 29 : 106} -33v14l-${small ? 29 : 106} 34H-6Z" fill="var(--black)"/>
    <path d="M-5 0H${w + 5}l${small ? 29 : 106}-33" fill="none" stroke="var(--truss)" stroke-width="4"/>
  </g>`;
}

export function hall(small: boolean) {
  const [w, h, x, y, right, floor] = small ? [380, 570, 8, 101, 347, 419] : [1000, 700, 30, 232, 881, 504];
  const depth = small ? 29 : 106;
  return `<defs>
    ${gradient('bank', ['#1a2a44', '#687a8f', '#35455b'], down)}
    ${gradient('beam', ['#fffbce', '#fffbc500'])}
  </defs>
  <rect width="${w}" height="${h}" fill="url(#floor)"/>
  ${skyline(w, y + 36)}
  <rect width="${w}" y="${y}" height="${h - y}" fill="url(#grit)"/>
  <path d="M${right} ${y}l${depth}-33v${floor - y}l-${depth} 37Z" fill="url(#brick)"/>
  <path d="M${right} ${y}l${depth}-33v${floor - y}l-${depth} 37Z" fill="#090e21" opacity=".71"/>
  <g transform="translate(${right} ${y}) skewY(${small ? -45 : -18})">
    ${repeat(
      small ? 1 : 3,
      (
        i,
      ) => `<rect x="${6 + i * 31}" y="28" width="${small ? 15 : 26}" height="${floor - y - 84}" fill="#182431" stroke="#63556a" stroke-width="3"/>
    <path d="M${10 + i * 31} 38v62" stroke="var(--glass)" stroke-width="7"/>`,
    )}
    <path d="M0 16H${depth}M0 ${floor - y - 30}h${depth}" stroke="#291f2c" stroke-width="8"/>
  </g>
  <path d="M${right + depth - 4} ${y - 20}v${floor - y - 19}" stroke="var(--concrete)" stroke-width="5"/>
  <rect x="${x}" y="${y}" width="${right - x}" height="${floor - y}" fill="url(#brick)"/>
  <path d="M${x} ${floor}H${right}l${depth}-36v23l-${depth} 36H${x}Z" fill="var(--black)"/>
  <path d="M${x} ${floor}H${right}l${depth}-36" fill="none" stroke="var(--alloy)" stroke-width="5"/>
  <path d="M${x} ${floor + 20}H${w}L${w} ${h}H${w * 0.69}Z" fill="var(--shade)" opacity=".42"/>
  <path d="M0 ${floor + 32}H${w}M0 ${h - 14}H${w}${repeat(5, (i) => `M${(w * (i + 0.7)) / 4} ${floor + 32}l-${w * 0.08} ${h - floor - 46}`)}" fill="none" stroke="#fff1c2" stroke-width="${small ? 2 : 4}" opacity=".55"/>
  <path d="M${w * 0.2} ${y}v-${small ? 50 : 110}M${w * 0.76} ${y}v-${small ? 50 : 110}" stroke="var(--soot)" stroke-width="${small ? 10 : 27}"/>
  ${track(small)}
  ${roof(small, x, y, right - x)}`;
}
