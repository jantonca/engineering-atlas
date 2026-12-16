import { fan, screw, shadow } from './objects';
import { repeat } from './materials';

export function signal(allowed: boolean) {
  return `<circle r="51" fill="url(#${allowed ? 'pulse' : 'neon'})"/>
    <circle r="19" fill="${allowed ? '#027353' : '#ad1938'}" stroke="#fff2ca" stroke-width="2"/>
    <path d="${allowed ? 'M-10 0l7 8 13-16' : 'M-8-8L8 8M-8 8L8-8'}" fill="none" stroke="white" stroke-width="5"/>`;
}

export function lock() {
  return `${shadow(6, 10, 79, 142)}
    <path d="M-51-76L-31-99H34L57-75V100L36 121H-30L-51 101Z" fill="#472210" stroke="var(--etch)" stroke-width="4"/>
    <path d="M-54-80L-34-102H30L50-80V96L30 116H-34L-54 96Z" fill="url(#gold)" stroke="var(--rim)" stroke-width="3"/>
    <rect x="-47" y="-76" width="90" height="174" rx="8" fill="url(#brush)" stroke="var(--bronze)" stroke-width="2"/>
    ${fan(-2, -63, 0.91)}
    <rect x="-38" y="-59" width="72" height="97" rx="22" stroke="url(#edge)" stroke-width="5" fill="#10202a"/>
    <circle cy="-30" r="20" fill="var(--recess)" stroke="url(#edge)" stroke-width="3"/>
    <circle cy="-30" r="8" fill="#ffbc67"/>
    <path d="${repeat(3, (i) => `M${-9 + i * 7} ${-i * 4}q${8 + i * 3} ${10 + 4 * i} 0 ${19 + 8 * i}`)}" fill="none" stroke="#ffdf97" stroke-width="3"/>
    <circle cy="70" r="24" fill="url(#gilt)" stroke="#7a4120" stroke-width="2"/>
    <path d="M-65 58H0a12 12 0 1 1 0 24h-65Z" fill="url(#gilt)" stroke="#73431b" stroke-width="2"/>
    ${screw(-35, 95)}${screw(31, 95)}`;
}

export function panel(w: number, h: number) {
  return `<rect width="${w}" height="${h}" fill="url(#panel)" stroke="#311518" stroke-width="6"/>
    <rect x="9" y="10" width="${w - 18}" height="${h - 20}" stroke="url(#edge)" stroke-width="3" fill="url(#wood)"/>
    <rect x="17" y="18" width="${w - 34}" height="${h - 36}" stroke="var(--brass)" stroke-width="2" fill="none"/>
    <g transform="translate(${w / 2} ${h * 0.85}) scale(${Math.min(1.45, w / 95)})">${fan(0, 0, 1)}</g>
    <path d="M17 ${h * 0.57}h${w - 34}m0 6h-${w - 34}" stroke="url(#gilt)" stroke-width="3"/>
    <path d="M${w} 0h6v${h}h-6Z" fill="var(--bronze)"/>`;
}

export function band() {
  return `<ellipse rx="54" ry="29" stroke="#072329" stroke-width="20" fill="none"/>
    <ellipse rx="54" ry="29" stroke="var(--secret)" stroke-width="12" fill="none"/>
    <path d="M-58-4Q-56 40 40 20" stroke="url(#emerald)" stroke-width="23" fill="none"/>
    <g transform="translate(11 21)">
      <rect x="-25" y="-16" width="50" height="32" fill="url(#gold)" rx="9"/>
      <circle r="27" fill="url(#pulse)"/><circle r="6" fill="white"/>
    </g>`;
}
