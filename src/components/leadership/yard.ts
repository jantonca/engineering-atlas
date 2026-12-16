import { drawing, gradient, down } from './materials';
import { grounds } from './glasshouse';
import { hut, site, stations } from './stations';
import { shadow, tray, wheel, pin } from './objects';

function vehicle(heated: boolean) {
  const colour = heated ? 'url(#verdigris)' : 'url(#porcelain)';
  return `${shadow(1, 38, 161, 21)}
    <path d="M-110-64H22L51-76H-83Z" fill="var(--ice)"/>
    <path d="M22-64L51-76V7L22 21Z" fill="var(--steel)"/>
    <path d="M-110 22V-64H22V22Z" fill="${colour}" stroke="#253139" stroke-width="2"/>
    <path d="M-115 25H102V9H-115Z" fill="#1e2530"/>
    <path d="M30 10V-49H66L92-12 112-6V20H30Z" fill="${colour}"/>
    <path d="M30-49L51-59H87L66-49Z" fill="var(--ice)"/>
    <path d="M68-49L87-59 111-24 92-12Z" fill="url(#zinc)" stroke="#29414d" stroke-width="3"/>
    <path d="M92-12l19-12 22 7-21 11Z" fill="var(--iron)"/>
    <path d="M112-6l21-11v29l-21 10Z" fill="var(--steel)"/>
    <path d="M36-41H62L79-15H36Z" fill="var(--slate)" stroke="var(--steel)" stroke-width="3"/>
    <path d="M41-38H58L42-21ZM84-48l9 21 5-3-9-20" fill="#ceeeec" opacity=".6"/>
    <path d="M38-6h9M-110 2H22M113 14l18-11" stroke="var(--copper)" stroke-width="4"/>
    <path d="M-113-62H23" stroke="var(--ice)" stroke-width="4"/>
    <path d="M-111-13h5M109 2h5" stroke="${heated ? '#ffc753' : '#ff6c48'}" stroke-width="10"/>
    ${wheel(-72, 22, 20)}${wheel(75, 22, 20)}
    <ellipse cx="136" cy="2" rx="39" ry="23" fill="url(#glow)"/>
    <path d="M113-2l9-5v8l-9 6Z" fill="#fffbb0"/>
    ${
      heated
        ? `<g fill="#fff6ca" transform="translate(-44 -31)">
      <path d="M-16 0q-7-6 0-14t0-14M0 0q-7-6 0-14t0-14M16 0q-7-6 0-14t0-14" stroke="#ffba5b" stroke-width="5" fill="none"/>
      <text y="27" font-size="23">Heated</text></g>`
        : '<path d="M-94-54H9V-4H-94Z" fill="#182839" stroke="var(--steel)" stroke-width="3"/><g clip-path="url(#bay)"><g data-shutter><path d="M-107-58H21V-1H-107Z" fill="url(#porcelain)"/><text x="-43" y="-22" fill="#382a23" font-size="23">Courier</text></g></g>'
    }`;
}

function trolley() {
  return `${shadow(0, 17, 102, 16)}
    <path d="M-89-63h14l14 65H73l14-11H-62" fill="none" stroke="#15202c" stroke-width="10"/>
    <path d="M-89-63h14l14 65H73l14-11H-62" fill="none" stroke="url(#zinc)" stroke-width="6"/>
    ${wheel(-47, 11, 10)}${wheel(52, 11, 10)}
    ${tray(118, true)}`;
}

export function yard(small: boolean) {
  const { w, h, grower, pages, inbox, load, van, trolley: back, truck } = site(small);
  const size = small ? 0.605 : 1.17;
  const dock = [van[0] - 43 * size, van[1] - 4 * size];
  const start = [grower[0], grower[1] + (small ? 13 : 22)];
  const slipSize = small ? 0.68 : 1;
  return drawing(
    small ? 'yard-p' : 'yard-w',
    `
    <defs>
      ${gradient('porcelain', ['#fffddd', '#ebdcc1', '#ac9985'], down)}
      <clipPath id="bay"><rect x="-107" y="-58" width="128" height="57"/></clipPath>
      <g id="slip"><path d="M-28-16H28V16H-28Z" fill="url(#stock)" stroke="#a25926" stroke-width="2"/>
        <path d="M-21-7H3M-21 0H1M-21 7H18M9-9L21 2M10 2L21-9" stroke="#933426" stroke-width="3"/>
      </g>
    </defs>
    ${grounds(small, w, h)}
    <g data-morning><rect width="${w}" height="${h}" fill="#f3c797" opacity=".13"/>
      <ellipse cx="${w}" cy="${h * 0.25}" rx="${w * 0.49}" ry="${h * 0.73}" fill="url(#glow)" opacity=".54"/></g>
    ${hut(small)}
    ${stations(small)}
    <g transform="translate(${start.join(' ')})"><g data-pin>${pin(0, 0)}</g></g>
    <g transform="translate(${truck.join(' ')}) scale(${size})">${vehicle(true)}</g>
    <g data-courier data-size="${size}" opacity="0">${vehicle(false)}</g>
    <g data-load opacity="0">${tray(87, false)}</g>
    <g data-return transform="translate(${back.join(' ')}) scale(${size})">${trolley()}</g>
    ${pages
      .map(([x, y], i) => {
        const end = i === 2 ? [inbox[0], inbox[1] - 10 * slipSize] : [x + (small ? -56 : -91), y + (small ? -11 : 0)];
        const bend = small ? `Q${100 - i * 25} ${y - 117}` : `Q${(x + start[0]) / 2 - 125} 158`;
        return `<path data-route="slip${i}" d="M${start.join(' ')}${bend} ${end.join(' ')}" fill="none"/>
        <g data-slip data-size="${slipSize}" transform="translate(${end.join(' ')}) scale(${slipSize})">
          <use href="#slip"/>
          ${i === 2 ? '' : `<g data-tack>${pin(-6, -15)}</g>`}
        </g>`;
      })
      .join('')}
    <path data-route="load" d="M${load.join(' ')}Q${dock[0] - 55} ${load[1] - 10} ${dock.join(' ')}" fill="none"/>
    <path data-route="courier" d="M${van.join(' ')}Q${w * 0.89} ${van[1] + 10} ${w + 175} ${van[1] - 32}" fill="none"/>
    <path data-route="return" d="M${w + (small ? 64 : 120)} ${back[1] - 30}Q${w * 0.96} ${back[1] + 10} ${back.join(' ')}" fill="none"/>
  `,
  );
}
