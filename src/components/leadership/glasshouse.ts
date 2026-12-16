import { repeat } from './materials';
import { crystalEdge, shadow } from './objects';

function house() {
  const panes = `M0 0V-120L94-216 188-120V0ZM188 0L300-40V-160L188-120M94-216L206-256 300-160`;
  return `<g>
    ${shadow(130, -11, 222, 45)}
    <path d="${panes}" fill="url(#pane)"/>
    <path d="M188 0V-120L300-160V-40Z" fill="#003e50" opacity=".32"/>
    <g fill="#344c40" opacity=".9">${repeat(
      16,
      (i) =>
        `<path transform="translate(${5 + i * 18} ${i > 10 ? (10 - i) * 6 : 0}) scale(.85 ${0.65 + ((i * 7) % 5) / 8})" d="M0-6l-9-39 10 9-6-32 11 12L7-92 14-65 27-77 17-42 26-53 18-7Z"/>`,
    )}</g>
    <ellipse cx="103" cy="-68" rx="186" ry="144" fill="url(#glow)" class="heat"/>
    <path d="M4-21H183L297-59M3-36H187L298-76" stroke="var(--heater)" stroke-width="6" fill="none"/>
    <path d="M94-216L206-256 300-160 188-120Z" fill="var(--glass)"/>
    <path d="M95-216L140-232 233-136 190-120M25-112H43L5-53V-81ZM70-125l54-59 15 19-68 47ZM232-157L266-148 237-184 207-174" fill="#fff" opacity=".19"/>
    <path d="M0-112H188L300-152M0-68H188L300-108M0-14H188L300-54
      ${repeat(7, (i) => `M${i * 23.5 + 23.5} 0V-119`)}
      ${repeat(4, (i) => `M${188 + i * 28} ${-i * 10}v-120l-94-96`)}
      M0-120H188M0-120L94-120 25-145M94-120L48-168M94-120V-216M94-120L140-168M94-120L163-145"
      fill="none" stroke="var(--iron)" stroke-width="2.8"/>
    <path d="${panes}M188-120L300-160M0-120H188" stroke="var(--iron)" stroke-width="6" fill="none"/>
    <path d="M0-125L94-222 188-125 304-166M93-220L206-260 300-164" stroke="var(--ice)" stroke-width="4" fill="none"/>
    <path d="${repeat(13, (i) => `M${94 + i * 9} ${-218 - i * 3.25}l4-14 5 11`)}" fill="var(--iron)"/>
    <circle cx="94" cy="-149" r="20" fill="url(#pane)" stroke="var(--iron)" stroke-width="4"/>
    <path d="M74-149H114M94-169v40M80-163l28 28M80-135l28-28" stroke="var(--iron)" stroke-width="3"/>
    <path d="M61-5V-74A33 33 0 0 1 127-74V-5Z" fill="url(#pane)" stroke="var(--iron)" stroke-width="5"/>
    <path d="M94-5V-106M62-73H126M62-28H126M72-98L94-73 116-98" stroke="var(--iron)" stroke-width="4" fill="none"/>
    <path d="M-3-13H191L302-53v15L191 3H-3Z" fill="var(--slate)" stroke="var(--steel)" stroke-width="3"/>
    <path d="${repeat(56, (i) => `M${4 + ((i * 79) % 178)} ${-117 + ((i * i * 13) % 63)}v${1 + (i % 3)}`)}" stroke="#edfffc" stroke-width="2" stroke-linecap="round" opacity=".6"/>
    <g class="crystals">${crystalEdge(6, -116, 186, 12)}${crystalEdge(5, -13, 188, 17)}</g>
  </g>`;
}

export function grounds(small: boolean, w: number, h: number) {
  const horizon = small ? 117 : 262;
  const moon = small ? 36 : 81;
  return `<defs><g id="glasshouse">${house()}</g></defs>
    <rect width="${w}" height="${horizon}" fill="url(#vault)"/>
    <path d="${repeat(89, (i) => `M${(i * 193) % w} ${(i * i * 61) % horizon}h1`)}" stroke="#fbfaff" stroke-width="1.8" stroke-linecap="round"/>
    <g transform="translate(${moon} ${moon * 0.76})">
      <circle r="${moon * 1.9}" fill="url(#cold)" opacity=".44"/>
      <circle r="${moon * 0.43}" fill="#fffada"/>
    </g>
    <path d="M0 ${horizon * 0.64}q${w * 0.14} ${-horizon * 0.32} ${w * 0.43} 0t${w * 0.57} -23V${horizon}H0Z" fill="var(--hill)"/>
    <path d="${repeat(32, (i) => `M${(i * w) / 31} ${horizon + (small ? 37 : 0)}l-31-1 18-35-8 1 16-27-7 2 12-${((i * 31) % 56) + 16} 13 46-5-1 13 25-7-2 15 34Z`)}" fill="var(--fir)"/>
    <path d="M0 ${horizon - 7}H${w}V${h}H0Z" fill="var(--gravel)"/>
    <path d="M0 ${horizon - 7}H${w}V${h}H0Z" fill="url(#fleck)" opacity=".55"/>
    <use href="#glasshouse" transform="${small ? 'translate(114 110) scale(.34)' : 'translate(326 236) scale(.78)'}"/>
    <use href="#glasshouse" transform="${small ? 'translate(6 142) scale(.44)' : 'translate(20 317) scale(1.12)'}"/>
    <ellipse cx="${w * 0.32}" cy="${horizon}" rx="${w * 0.35}" ry="${horizon * 0.4}" opacity=".36" fill="url(#glow)"/>
    <g data-frost>
      <path d="M0 ${h}v-47q${w * 0.15} 46 ${w * 0.42} 20t${w * 0.58} -43v70Z" fill="var(--ice)" opacity=".38"/>
      ${crystalEdge(0, h - 6, w, small ? 23 : 55)}
      ${crystalEdge(w * 0.65, h - 24, w * 0.35, small ? 12 : 24)}
    </g>`;
}
