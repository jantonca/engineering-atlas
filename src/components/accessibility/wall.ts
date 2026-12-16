import { repeat } from './objects';

// Distribute search results across the two rows of paintings.
export const searchRank = (index: number) => (index * 7) % 24;

export function wall(small: boolean, search = false) {
  return repeat(24, (index) => {
    const row = Math.floor(index / 12),
      col = index % 12;
    const x = small ? 31 + 28 * col : search ? 76 + 45 * col : 125 + 68 * (col % 3) + row * 654;
    const y = small ? 20 + 31 * row : search ? 155 + 55 * row : 65 + 65 * Math.floor(col / 3);
    const paint = ['#ac402d', '#156263', '#364d71', '#8a3c52'][index % 4];
    const turns = search ? searchRank(index) >= 2 : (index + row) % 2 === 0;
    return `<g transform="translate(${x} ${y}) scale(${small ? 0.47 : search ? 0.78 : 1})">
      <rect x="-25" y="-29" width="50" height="60" rx="4" fill="var(--recess)" opacity=".72"/>
      <g ${search ? 'data-result' : turns ? 'data-card' : ''} ${turns ? 'transform="scale(0 1)"' : ''}>
        <rect x="-24" y="-29" width="48" height="58" rx="2" fill="url(#gilt)" stroke="#382114" stroke-width="2"/>
        <rect x="-20" y="-25" width="40" height="50" fill="var(--ivory)" stroke="#9e5928"/>
        <rect x="-16" y="-21" width="32" height="32" fill="${paint}"/>
        <circle cx="${(index % 3) * 7 - 7}" cy="-10" r="6" fill="#ffe58d"/>
        <path d="M-16 0l${(index % 4) * 3 + 5}-9L16 6V11H-16Z" fill="#67af9a"/>
        <path d="M-16 9L6-3L16 3V11H-16Z" fill="#102c38"/>
        <path d="M-12 16h24m-19 4H7" stroke="#88603f" stroke-width="2"/>
      </g>
    </g>`;
  });
}
