import { balance, copiesRange, feedRange } from './balance';
import { repeat } from './materials';
import { shadow } from './objects';

function boss(r: number) {
  return `<circle cy="3" r="${r + 1}" fill="#33190d"/>
    <circle r="${r}" fill="url(#cast)" stroke="#ffc861" stroke-width="2"/>
    <circle r="${r * 0.77}" fill="url(#bar)" stroke="#713e19" stroke-width="2"/>
    <circle r="${r * 0.5}" fill="url(#cast)" stroke="#ffe5a0" stroke-width="1.6"/>
    <path d="M-${r * 0.3} 3L${r * 0.3}-3" stroke="#683716" stroke-width="3"/>`;
}

export function pedestal(small: boolean) {
  const { cx, cy } = balance(small);
  return `<g transform="translate(${cx} ${cy}) scale(${small ? 0.49 : 1})">
    ${shadow(0, 107, 201, 25)}
    <path d="M-154 77L-120 61H120L154 77V99H-154Z" fill="url(#lip)" stroke="#381e14" stroke-width="4"/>
    <path d="M-151 78H151V95H-151Z" fill="#0e4345"/>
    <path d="M-142 83H142M-130 98v6H-92v-6M92 98v6H130v-6" stroke="url(#cast)" fill="none" stroke-width="4"/>
    <path d="M-116 67Q-35 40-29-4H29Q35 40 116 67Z" fill="url(#bar)" stroke="#763c14" stroke-width="4"/>
    <path d="M-111 63Q-40 42-29 6M111 63Q40 42 29 6" stroke="var(--glint)" fill="none" stroke-width="3"/>
    <path d="M-90 53H90V66H-90Z" fill="url(#lip)"/>
    <path d="M-26 47V-131H26V47" fill="url(#bar)"/>
    <path d="M-33-92H33V-76H-33ZM-36 30H36V46H-36Z" fill="url(#lip)"/>
    <g transform="scale(${small ? 0.72 : 1})"><path d="M-75-130A150 150 0 0 1 75-130L42-72Q0-90-42-72Z" fill="url(#cast)" stroke="#411c0e" stroke-width="4"/>
    <path d="M-66-128A144 144 0 0 1 66-128L46-87Q0-106-46-87Z" fill="url(#stock)" stroke="#fff9bf" stroke-width="2"/>

    ${repeat(21, (i) => `<path d="M0-139v${i % 5 ? 8 : 16}" transform="rotate(${(i - 10) * 2.5})" stroke="#58321f" stroke-width="${i % 5 ? 1.5 : 3}"/>`)}
    <g data-pointer>
        <path d="M-5 0L-2-113 0-133 4-112 5 0Z" fill="#992c1b" stroke="#4a170f" stroke-width="2"/>
        <path d="M-3-6V-109" stroke="#ffc777" stroke-width="2"/>
    </g></g>
  </g>`;
}

export function beam(small: boolean) {
  const { cx, cy, arm } = balance(small);
  const r = small ? 16 : 24;
  return `<g transform="translate(${cx} ${cy})">
    <g data-beam>
      ${[-1, 1]
        .map(
          (dir) => `<g transform="scale(${dir} 1)">
        <path d="M0 -${r}L${arm} -${r * 0.56}V${r * 0.6}L0 ${r}Z" fill="url(#lip)" stroke="#6e3411" stroke-width="3"/>
        <path d="M4 -${r - 3}L${arm} -${r * 0.56 - 2}" stroke="var(--glint)" stroke-width="2"/>
        <path d="M13 0L${arm} 0" stroke="#673416" stroke-width="${r * 0.65}"/>
        <path d="M13-2L${arm}-2" stroke="#ce8435" stroke-width="${r * 0.29}"/>
        <path d="M36 2H${arm - 12}" stroke="#fff3ab" stroke-dasharray="1 8" stroke-width="2"/>
        <g transform="translate(${arm} 0)">${boss(r)}</g>
      </g>`,
        )
        .join('')}
    </g>
    ${boss(small ? 23 : 35)}
  </g>`;
}

export function pan(small: boolean, left: boolean) {
  const { pan, rod, depth } = balance(small);
  const x = pan / 2;
  const face = `M-${x} 0H${x}L${x - 16} ${depth - 13}Q${x - 20} ${depth} 0 ${depth}T-${x - 16} ${depth - 13}Z`;
  return `<path d="M-19 ${depth - 9}H19V${rod}H-19Z" fill="url(#bar)" stroke="#4f2617" stroke-width="3"/>
    <path d="M-25 ${depth}h50v11h-50Z" fill="url(#lip)"/>
    <path d="${face}" fill="url(#bar)" stroke="#743319" stroke-width="4"/>
    <path d="${face}" fill="url(#fibres)" opacity=".45"/>
    <path d="M-${x - 18} 9H${x - 18}L${x - 29} ${depth - 15}Q0 ${depth + 1}-${x - 29} ${depth - 15}Z"
      fill="url(#verdigris)" stroke="var(--glint)" stroke-width="2"/>
    <ellipse rx="${x + 2}" ry="11" fill="url(#cast)" stroke="#5d3015" stroke-width="2"/>
    <ellipse cy="-3" rx="${x + 2}" ry="11" fill="url(#bar)" stroke="#ffdf8e" stroke-width="3"/>
    <ellipse cy="-2" rx="${x - 8}" ry="8" fill="#744820"/>
    ${shadow(0, 0, x, 13)}
    <path d="M-${small ? 57 : 94} 14h${small ? 114 : 188}v${small ? 42 : 57}h-${small ? 114 : 188}Z" fill="#0b383c" rx="7"/>
    <text data-pan-name y="${small ? 29 : 35}" font-size="${small ? 16 : 22}" fill="#fff8d8">${left ? 'Three copies' : 'One feed'}</text>
    <text data-days y="${small ? 51 : 65}" font-size="${small ? 23 : 32}" fill="#ffe495">${left ? copiesRange : feedRange}</text>
    ${[-1, 1].map((d) => `<circle cx="${d * (x - 32)}" cy="${depth * 0.43}" r="${small ? 2.6 : 4}" fill="url(#cast)" stroke="#9b631d"/>`).join('')}`;
}
