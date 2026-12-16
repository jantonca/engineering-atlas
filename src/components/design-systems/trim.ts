import { repeat } from './materials';
import { pool } from './objects';
import { amber, blue, graphite, paper } from './palette';

export function book(small: boolean) {
  const s = small ? 1 : 1.33;
  return `<clipPath id="feed"><rect data-slot x="-180" y="-55" width="360" height="116"/></clipPath>
  <g data-book clip-path="url(#feed)" transform="translate(${small ? '190 475' : '540 80'}) scale(${s})" visibility="hidden">
    ${pool(0, 48, 208, 17)}
    <path d="M-170-42Q-90-59 0-39Q56-57 167-48L173 45Q77 36 0 54Q-84 40-172 51Z" fill="url(#enamel)" stroke="#0e2130" stroke-width="4"/>
    <path d="M-164-35L-8-35V48Q-84 34-164 44ZM8-35H164V38Q88 32 8 48Z" fill="var(--kraft)"/>
    <path d="M-161 36Q-80 26-7 42M6 42Q94 26 164 33" fill="none" stroke="#8d633b" stroke-width="3"/>
    <path d="M-163-40Q-85-54-5-37V36Q-85 20-163 32ZM5-37Q72-54 163-44V28Q92 21 5 36Z" fill="#fff4d7" stroke="#ddb783" stroke-width="2"/>
    ${repeat(5, (i) => `<rect x="-13" y="${-32 + i * 14}" width="26" height="7" rx="3" fill="url(#steel)" stroke="#182638"/>`)}
    ${[false, true]
      .map(
        (night) => `<g transform="translate(${night ? 89 : -89} -8)">
      <text y="-19" font-size="14" fill="#392a26">${night ? 'Night' : 'Day'} · ${night ? 'amber.300' : 'blue.600'}</text>
      <g ${night ? '' : 'data-swatch'}>
        <path d="M-55-9H57V34H-59V0Z" fill="#553e38" opacity=".33"/>
        <path d="M-54-14H58V33H-59V-8Z" fill="${night ? amber : blue}" ${night ? '' : 'data-blue'} stroke="#41435c" stroke-width="1.6"/>
        <path d="M-54-12H54L25-9H-52Z" fill="#fff" opacity=".71"/>
        <text class="code" ${night ? '' : 'data-hex'} y="15" font-size="16" fill="${night ? graphite : paper}">${night ? amber : blue}</text>
      </g>
    </g>`,
      )
      .join('')}
  </g>`;
}

function output(name: string) {
  return `<g data-plate>
    <path d="M-69-44H61L72-34V51H-69Z" fill="#283042"/>
    <path d="M-70-48H60L70-38V45H-70Z" fill="url(#edge)" stroke="#152339" stroke-width="2"/>
    <rect x="-69" y="-46" width="137" height="90" fill="url(#brush)"/>
    <path d="M-66 40V-44H54" fill="none" stroke="#fff" stroke-width="2"/>
    <rect x="-60" y="-40" width="120" height="75" fill="#f9f7e5" opacity=".74"/>
    <text y="-14" class="code" font-size="16" fill="#122134">${name}</text>
    <text y="5" font-size="16" fill="#132134">focus</text>
    <path d="M-48 19h44" stroke="${blue}" stroke-width="14"/>
    <path d="M4 19h44" stroke="${amber}" stroke-width="14"/>
    <path d="M-26 13v12m-6-6h12m-10-4 8 8m0-8-8 8" stroke="#fff" stroke-width="1.5"/>
    <path d="M25 13a6 6 0 1 0 6 9q-7 0-6-9" fill="#142334"/>
  </g>`;
}

export function press() {
  return `<g data-press visibility="hidden">
    ${pool(0, 351, 220, 30)}
    <path d="M-170 34L-158 15H161L177 33V336L163 357H-173Z" fill="url(#rubber)" stroke="#10172c" stroke-width="4"/>
    <rect x="-143" y="76" width="285" height="164" fill="#111627"/>
    ${[-1, 1]
      .map(
        (side) => `<g transform="translate(${side * 149} 0)">
      <rect x="-17" y="62" width="34" height="202" fill="url(#steel)"/>
      <path d="M-19 73H19V98H-19ZM-19 211H19V236H-19Z" fill="#0b494c" stroke="#142333" stroke-width="2"/>
      <path d="M-4 85v144" stroke="#fff" stroke-width="3"/>
    </g>`,
      )
      .join('')}
    <rect x="-172" y="218" width="345" height="115" fill="url(#enamel)" stroke="#18233f" stroke-width="3"/>
    <rect x="-164" y="240" width="328" height="81" fill="#071222" stroke="url(#edge)" stroke-width="5"/>
    <path d="M-172 229H170" stroke="url(#hazard)" stroke-width="14"/>
    <g data-die>
      <rect x="-44" y="18" width="88" height="101" fill="url(#steel)"/>
      <path d="M-128 114H128L135 144H-135Z" fill="url(#edge)" stroke="#0c1626" stroke-width="3"/>
      <path d="M-130 136H130" stroke="url(#hazard)" stroke-width="12"/>
      <path d="M-117 151H117" stroke="#070f18" stroke-width="12"/>
    </g>
    <rect x="-177" y="21" width="354" height="63" rx="7" fill="url(#enamel)" stroke="#19293a" stroke-width="4"/>
    <rect x="-171" y="29" width="342" height="51" rx="2" fill="#065452"/>
    <path d="M-167 24H167M-172 82H171" stroke="#b8eee8" stroke-width="3"/>
    <use href="#bolt" x="-156" y="52"/><use href="#bolt" x="156" y="52"/>
    <text y="62" font-size="23" fill="#fff9dd">Trim press</text>
  </g>`;
}

export function destinations(small: boolean) {
  const routes = small
    ? ['M111 426Q40 289 98 216', 'M269 426Q340 289 282 216']
    : ['M435 408Q245 513 141 355', 'M645 408Q835 513 939 355'];
  return `<g data-delivery visibility="hidden">
  <g data-channels stroke-dasharray="1" fill="none">
    ${routes
      .map(
        (d) => `<path d="${d}" pathLength="1" stroke="#172433" stroke-width="8"/>
      <path d="${d}" pathLength="1" stroke="#75ecdc" stroke-width="3"/>`,
      )
      .join('')}
  </g>
  <g data-devices>
   <path d="${small ? 'M98 389V462H340' : 'M141 385V484H942'}" fill="none" stroke="#08212e" stroke-width="8"/>
   <path d="${small ? 'M98 389V462H340' : 'M141 385V484H942'}" fill="none" stroke="#67ecd8" stroke-width="3"/>
  ${routes
    .map((_, i) => {
      const x = small ? (i ? 282 : 98) : i ? 939 : 141,
        y = small ? 347 : 190;
      const w = i ? 52 : 86;
      return `<g transform="translate(${x} ${y}) scale(${small ? 1 : 1.42})">
      ${pool(0, 74, w + 20, 13)}
      <path d="M0 -68V-91M0 42V76" stroke="url(#steel)" stroke-width="13"/>
      <path d="M-43 74H43" stroke="#151925" stroke-width="8"/>
      <rect x="-${w}" y="-66" width="${2 * w}" height="${i ? 136 : 118}" rx="${i ? 16 : 7}" fill="#121a29" stroke="url(#edge)" stroke-width="6"/>
      <path d="M-16-55h32" stroke="#63788a" stroke-width="4"/>
      <text y="-29" font-size="16" fill="#fff">${i ? 'App' : 'Web portal'}</text>
      <rect x="-41" y="-13" width="82" height="49" fill="none" stroke="${amber}" stroke-width="3" rx="5"/>
      <rect x="-27" y="0" width="54" height="25" rx="12" fill="#00a996"/><circle cx="13" cy="12" r="10" fill="white"/>
     </g>`;
    })
    .join('')}
  </g>
  <clipPath id="mouth"><rect x="0" y="${small ? 373 : 337}" width="1080" height="200" data-mouth/></clipPath>
  <g clip-path="url(#mouth)">
   ${routes.map((d, i) => `<path data-route="plate${i}" d="${d}" fill="none"/>${output(i ? 'tokens.ts' : 'tokens.css')}`).join('')}
  </g></g>`;
}

export function blueprint(small: boolean) {
  return `<g transform="translate(${small ? '190 476' : '540 80'}) scale(${small ? 1 : 1.36})">
   <g data-board>
    ${pool(0, 53, 185, 12)}
    <path d="M-144 55L-115-54H115L144 55M0-65V43" fill="none" stroke="#51372b" stroke-width="12"/>
    <path d="M-144 54L-115-50H115L144 54" fill="none" stroke="#e9b982" stroke-width="6"/>
    <path d="M-164-52H164V39H-164Z" fill="#fffefa" stroke="#171f30" stroke-width="4"/>
    <path d="M-174 41H174" stroke="url(#steel)" stroke-width="8"/>
    <text x="-81" y="-31" font-size="14" fill="#191b2d">Design studio</text>
    <g fill="#15191F" font-size="14"><text x="46" y="-31">Day</text><text x="118" y="-31">Night</text></g>
    <path d="M82-45v16" stroke="#171f30" stroke-width="2"/>
    <path data-tab transform="translate(72 0)" d="M22-25H70" stroke="#007571" stroke-width="5"/>
    <path d="M-149 26L-139-13H135L148 26Z M99-14l-7 13m-224 21-3 13" fill="none" stroke="#1a2030" stroke-width="4"/>
    <rect x="-108" y="-11" width="187" height="35" data-draft fill="${graphite}"/>
    <rect x="-104" y="-8" width="179" height="29" fill="none" stroke="${amber}" stroke-width="3" data-ink/>
    <text data-row x="-34" y="11" class="setting" font-size="14" textLength="114" lengthAdjust="spacingAndGlyphs" fill="white">Lock when I walk away</text>
    <rect x="32" y="-2" width="34" height="17" rx="8" fill="#188375"/><circle cx="57" cy="6" r="6" fill="white"/>
    <circle cx="109" cy="6" r="13" stroke="#191b2d" fill="none" stroke-width="4"/>
    <path d="M109-7V0M-132 3h15m-16 6h16m-17 6h17" stroke="#191b2d" stroke-width="3"/>
    <circle data-pin cx="-104" cy="6" r="7" fill="${amber}" stroke="#142134" stroke-width="2"/>
    <circle cx="-106" cy="4" r="2.5" fill="#fff"/>
   </g>
  </g>`;
}
