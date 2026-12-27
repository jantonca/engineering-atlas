import { repeat } from './materials';
import { loom, pool, brands } from './objects';
import { teams, type Lamp } from './night';

export function station(small: boolean, i: number) {
  return small ? { x: 189, y: 35 + i * 24.35 } : { x: 65 + i * 50, y: 207 };
}

function bay(small: boolean, i: number, game: boolean) {
  const t = teams[i];
  const { x, y } = station(small, i);
  const paint = brands[t.brand];
  const device =
    t.brand < 0
      ? `<rect x="-15" y="-8" width="30" height="16" rx="2" fill="#162234" stroke="url(#edge)" stroke-width="2"/>
 <rect x="-11" y="-5" width="22" height="10" fill="url(#window)"/>
 <path d="M-9 8H9" stroke="white" stroke-width="2"/>`
      : `<path d="M-20 5L-18-1L-10-3L-4-8H9L14-3L20-1V5Z" fill="var(--${paint})" stroke="#060e20"/>
 <path d="M-8-3L-3-7H7L12-3Z" fill="url(#window)"/>
 <path d="M-19 1H-13M-7-2H13" stroke="#fbfbde" stroke-width="1.5"/>
 <path d="M-11 5h.1M12 5h.1" stroke="#080e1f" stroke-width="7" stroke-linecap="round"/>
 <path d="M-11 5h.1M12 5h.1" stroke="#c7d8da" stroke-width="3" stroke-linecap="round"/>`;
  return `<g data-bay transform="translate(${small ? 65 : x} ${small ? y : 125})">
   <path d="${small ? 'M-61-11H4V11H-61Z' : 'M-24-81H24V8H-24Z'}" fill="#101826" stroke="url(#edge)" stroke-width="2"/>
   <g transform="translate(${small ? '-38 0' : '0 -55'})">
    <path d="M-21-10H20L23 8H-22Z" fill="url(#light)"/>
    <path d="M-20-9H20" stroke="#fff9bd" stroke-width="2"/>
    ${device}
   </g>
   <g data-plug transform="translate(${small ? '9 0' : '0 12'})">
    <path d="${small ? 'M-4-5H10V5H-4Z' : 'M-6 0H6V16H-6Z'}" stroke="#112131" fill="url(#steel)"/>
    <path d="${small ? 'M3-4V4' : 'M-5 7H5'}" stroke="#004447" stroke-width="3"/>
   </g>
   <path data-pin d="${small ? 'M16 0H25' : 'M0 23V37'}" stroke="#f9b45d" stroke-width="5"/>
   <circle r="${small ? 11 : 15}" fill="url(#steel)" stroke="#101728"/>
   <circle data-lamp r="${small ? 9 : 13}" fill="${game ? '#354151' : '#68ffbf'}"/>
   <path data-mark d="${game ? '' : 'M-5 0l4 4 7-9'}" stroke="#102230" stroke-width="3" fill="none" transform="scale(${small ? 1 : 1.45})"/>
   ${
     t.eligible
       ? `<g transform="translate(${small ? '28 1' : '0 -25'}) scale(${small ? 0.77 : 1})">
    <path data-shackle d="M-5 0V-6a5 5 0 0 1 10 0v6" fill="none" stroke="#ffdf8a" stroke-width="3.4"/>
    <path data-lock d="M-9-2H9V9H-9Z" fill="#feda87" stroke="#0a1424"/>
    <path d="M0 1v5" stroke="#1b2737" stroke-width="3"/></g>`
       : ''
   }
   ${
     game && t.wrapper
       ? `<g data-fault visibility="hidden" transform="translate(${small ? '28 1' : '0 -25'})">
   <g data-cross><circle cy="2" r="7" fill="#390b1b"/>
   <path d="M-4-2L4 6M-4 6L4-2" stroke="#ff645b" stroke-width="3.5"/></g>
   <text x="${small ? -66 : 0}" y="${small ? 4 : -24}" font-size="${small ? 14 : 16}" fill="#ff9484" stroke="#260e1a" stroke-width="5" paint-order="stroke">Off</text>
   </g>`
       : ''
   }
   ${t.name && (!small || game || t.wrapper) ? `<text x="${small ? 65 : 0}" y="${small ? 5 : -93}" font-size="${game && !small ? 16 : 13}" ${game && !small && t.name.length > 4 ? 'textLength="44" lengthAdjust="spacingAndGlyphs"' : ''} stroke="#101b2c" stroke-width="4" paint-order="stroke" fill="white">${t.name}</text>` : ''}
 </g>`;
}
function trolley(small: boolean, game: boolean) {
  const { x, y } = station(small, game ? 0 : 19);
  return `<g data-cart transform="translate(${x} ${y})">
 ${pool(0, 35, 48, 10)}
 <g transform="scale(${small ? 0.81 : 1.12})">
 <path d="M-38-35h3l6 58H35V-20" stroke="#102237" stroke-width="7" fill="none"/>
 <path d="M-38-35h3l6 58H35V-20" stroke="url(#edge)" stroke-width="4" fill="none"/>
 ${repeat(2, (i) => `<circle cx="${i ? 23 : -20}" cy="28" r="9" fill="#101629" stroke="#a8b9c5" stroke-width="2"/><circle cx="${i ? 23 : -20}" cy="28" r="4" fill="url(#steel)"/>`)}
 <g data-trays>${repeat(14, (i) => `<path data-tray visibility="hidden" transform="translate(${i % 2 ? 2 : -29} ${-24 - Math.floor(i / 2) * 5})" d="M0 0l5-5H30l-4 7H0Z" fill="url(#edge)" stroke="#102036"/>`)}</g>
 <path d="M-33-24L-23-30H40V14L32 24H-33Z" fill="url(#steel)" stroke="#132336" stroke-width="2"/>
 <rect x="-32" y="-26" width="65" height="52" rx="4" fill="url(#enamel)" stroke="#c4ffef"/>
 <rect x="-26" y="-18" width="53" height="36" rx="2" fill="#0b1d2a"/>
 </g><text data-count y="${small ? 5 : 10}" font-size="${small ? 14 : 26}" fill="#aeffce">${game ? '' : 20}</text></g>`;
}

export function line(small: boolean, game = false) {
  const rail = small ? 'M189 0V534' : 'M0 207H1080';
  return `<rect width="1080" height="534" fill="url(#brick)"/>
 <path d="${small ? 'M95 0H380V534H95Z' : 'M0 139H1080V520H0Z'}" fill="url(#floor)"/>
 <path d="${small ? 'M159 0V534M219 0V534' : 'M0 168H1080M0 250H1080'}" stroke="#1c2535" stroke-width="6"/>
 <path d="${small ? 'M159 0V534M219 0V534' : 'M0 168H1080M0 250H1080'}" stroke="#ffd881" stroke-width="3" stroke-dasharray="19 5"/>
 <rect width="1080" height="534" fill="url(#grit)"/>
 ${
   small
     ? ''
     : `
 <path d="M0 258H1080V520H0Z" fill="url(#rubber)"/>
 <path d="M0 274H1080M0 501H1080" stroke="url(#edge)" stroke-width="9"/>
 <path d="M0 268H1080M0 507H1080" stroke="#0a1223" stroke-width="6"/>
 ${repeat(24, (i) => `<path d="M${14 + i * 46} 281v211" stroke="url(#steel)" stroke-width="21" opacity=".32"/>`)}
 <path d="M84 279H994L1059 496H26Z" fill="#11192a" stroke="url(#steel)" stroke-width="4"/>
 <path d="M84 279H994L1059 496H26Z" fill="url(#brush)"/>
 <path d="M115 300L68 475M959 300L1010 475" stroke="#eeb357" stroke-width="4" stroke-dasharray="18 11"/>
 <path d="M158 292H938" stroke="#ffe2ad" stroke-width="5"/>
 <path d="M158 296H938L1040 488H40Z" fill="url(#light)"/>
 ${loom('M0 198Q26 198 26 233V358Q26 433 120 433H942Q1054 433 1054 341V224Q1054 205 1080 205')}

 <path d="M0 7H1080M0 144H1080" stroke="url(#steel)" stroke-width="9"/>
 ${repeat(2, (i) => `<path d="M${i ? 1049 : 4} 0h26v136h-26Z" fill="url(#rubber)"/><path d="M${i ? 1062 : 17} 13v116" stroke="url(#hazard)" stroke-width="11"/>`)}`
 }
 ${loom(rail)}
 <path data-route="rail" d="${rail}" fill="none"/>
 ${repeat(teams.length, (i) => bay(small, i, game))}
 ${trolley(small, game)}`;
}
export const signals: Record<Lamp, [string, string]> = {
  off: ['#354151', ''],
  pass: ['#68ffbf', 'M-5 0l4 4 7-9'],
  fail: ['#ff7a73', 'M-5-5L5 5M-5 5L5-5'],
  direct: ['#83d3ff', 'M-4-5V5H0A5 5 0 0 0 0-5Z'],
  shipped: ['#ffbd4f', 'M-7 6L0-7L7 6ZM0-2V1M0 2V4'],
  wrapper: ['#ffd264', 'M-6-5L-3 5 0-1 3 5 6-5'],
  wired: ['#90caff', 'M-5-5v5H5V-5M0 0V6'],
  waiting: ['#ffc86c', 'M0-6V1M0 3V6'],
};
