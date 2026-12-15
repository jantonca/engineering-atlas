import { drawing, repeat } from './materials';
import { card, glass, hand, hooks, screw, shadow } from './objects';
import { signal } from './hardware';
import { impostor } from './impostor';

function arm() {
  return `${shadow(25, 114, 296, 33)}
    <path d="M-815-117L-130-89L-100 100L-815 134Z" fill="#152a43" stroke="#102234" stroke-width="6"/>
    <path d="M-815-114L-130-89V-63L-815-71Z" fill="#36728b"/>
    <path d="M-184-100l116 11V89l-116 11Q-147 0-184-100" fill="url(#bone)"/>
    <path d="M-202-100q40 101 0 200" stroke="url(#gold)" fill="none" stroke-width="14"/>
    ${screw(-224, 56, 12)}${screw(-266, 58, 12)}
    <path d="M-107-79C46-59 121-111 164-88L249-49Q277-36 263-13Q286 0 270 24Q277 48 245 57Q227 96 163 76L62 68H-107Z" fill="url(#skin)" stroke="#713722" stroke-width="4"/>
    <path d="M263-13L197-32M270 24L192 5M245 57L188 41" stroke="#94452c" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M89-18C177-66 237-96 246-62Q248-43 165-9L137 24" fill="url(#skin)" stroke="#8f482a" stroke-width="4"/>
    <path d="M-104-92Q2-136 101-92Q127 0 101 92Q0 136-104 92Q-80 0-104-92" fill="url(#emerald)" stroke="#092434" stroke-width="6"/>
    <path d="M-98-88Q0-123 95-88M-99 88Q-12 127 96 88" fill="none" stroke="var(--secret)" stroke-width="4" stroke-dasharray="9 4"/>
    <rect x="-87" y="-75" width="176" height="145" rx="20" fill="url(#gold)" stroke="#2a141b" stroke-width="3"/>
    <rect x="-83" y="-71" width="168" height="137" rx="17" fill="url(#brush)"/>
    <rect x="-81" y="-27" width="164" height="44" rx="6" fill="#142831"/>
    <g font-size="19" fill="#341805"><text y="-41" class="code">HttpOnly</text>
      <text class="code" y="2" fill="#ccfff8">__Host-session</text><text y="49" class="code">Secure</text></g>
    <g data-clasp="">
      <rect x="-123" y="-58" width="39" height="116" rx="10" fill="url(#gold)" stroke="var(--etch)" stroke-width="3"/>
      ${screw(-104, -43, 7)}${screw(-104, 43, 7)}
      <circle cx="-104" r="43" fill="url(#pulse)"/><circle cx="-104" r="12" fill="#0f635c" stroke="white" stroke-width="3"/>
    </g>`;
}

function safe() {
  return `${shadow(2, 96, 146, 26)}
    <path d="M-100-89l22-15H121V80l-21 16Z" fill="#0c1f29"/>
    <path d="M-100-89l22-15H121L99-89Z" fill="#478b80"/>
    <rect x="-101" y="-89" width="201" height="185" rx="7" fill="#071823" stroke="url(#emerald)" stroke-width="12"/>
    <g transform="translate(-94 -84)">
      <g data-safe="">
        <rect width="186" height="172" rx="7" fill="url(#emerald)" stroke="#12202b" stroke-width="4"/>
        <rect x="9" y="9" width="168" height="155" fill="none" stroke="url(#edge)" stroke-width="3"/>
        <circle cx="94" cy="69" r="46" fill="#171c22" stroke="url(#edge)" stroke-width="8"/>
        <circle cx="94" cy="69" r="35" stroke-dasharray="3 5" stroke="var(--brass)" fill="none" stroke-width="6"/>
        ${screw(94, 69, 22)}
        <path d="M56 136h71" stroke="url(#gilt)" stroke-width="16" stroke-linecap="round"/>
      </g>
    </g>
    <path d="M-98-60v36M-98 28v36" stroke="url(#gold)" stroke-width="18"/>`;
}

function windowView() {
  return `<rect x="-108" y="-110" width="216" height="220" fill="url(#sky)" stroke="url(#edge)" stroke-width="8"/>
    <circle cx="49" cy="-68" r="21" fill="#fff4ac"/>
    ${repeat(
      7,
      (
        i,
      ) => `<g transform="translate(${i * 30 - 105} ${((i * 47) % 91) - 77})"><rect width="29" height="121" fill="var(--city)"/>
      <path d="M6 11h18M6 24h18M6 37h18M6 50h18" stroke="var(--window)" stroke-width="6" stroke-dasharray="6 5"/></g>`,
    )}
    <path d="M-105-101V101H105" stroke="#391827" stroke-width="8" fill="none"/>
    <path d="M-104 61H105v47H-104Z" fill="var(--outer)"/>
    <path d="M18 90V-53H88V90Z" fill="url(#panel)" stroke="url(#gold)" stroke-width="5"/>
    <g data-away="">
      <circle cx="-59" cy="-8" r="24" fill="#281a28"/>
      <path d="M-93 102V42Q-65-16-24 23L8 17L13 35L-33 59V102Z" fill="#152539"/>
      <path d="M-96 40l34-21 22 13" stroke="#e87149" stroke-width="9" fill="none"/>
      <g transform="translate(53 -15) scale(.73)">${signal(true)}</g>
      <g transform="translate(53 42) scale(.73)">${signal(true)}</g>
    </g>
    <path d="M-120 109h240l9 13h-258Z" fill="url(#gilt)"/>`;
}

function reader() {
  return `${shadow(0, 60, 172, 29)}
    <path d="M-125 10L-99-56H99L125 10V51H-125Z" fill="url(#emerald)" stroke="#23131a" stroke-width="5"/>
    <path d="M-125 10L-99-56H99L125 10Z" fill="url(#gold)" stroke="#ffeda4" stroke-width="3"/>
    <ellipse cy="-20" rx="60" ry="25" fill="#102434" stroke="url(#edge)" stroke-width="4"/>
    <path d="M-28-15Q0-37 28-15M-17-10Q0-24 17-10" fill="none" stroke="#ffd790" stroke-width="3"/>
    <text y="39" fill="var(--cream)" font-size="23">Desk reader</text>
    <g data-beep="" transform="translate(99 31) scale(.72)">${signal(true)}</g>
    <g data-waves="" fill="none" stroke="var(--secret)" stroke-width="6">
      <ellipse cy="-34" rx="74" ry="40"/><ellipse cy="-46" rx="93" ry="50"/>
    </g>
    <g data-denied="" transform="translate(99 31) scale(.72)">${signal(false)}</g>`;
}

export function wrist(small: boolean) {
  const [w, h, k] = small ? [370, 596, 0.72] : [1020, 550, 1.32];
  const windowX = small ? 95 : 175,
    y = small ? 107 : 173;
  const hooksX = small ? 256 : 503,
    hooksY = small ? 125 : 151;
  const safeX = small ? 269 : 833,
    safeY = small ? 128 : 144;
  const rx = small ? 233 : 781,
    ry = small ? 471 : 409;
  const x = small ? 194 : 351,
    ay = small ? 326 : 346;
  const endX = small ? 232 : 766,
    endY = small ? 359 : 276;
  return drawing(
    small ? 'wp' : 'wl',
    `
    <linearGradient id="skin" x2="0" y2="1"><stop stop-color="#ffd29b"/><stop offset=".53" stop-color="#db895d"/><stop offset="1" stop-color="#883b2b"/></linearGradient>
    <rect width="${w}" height="${h}" fill="url(#panel)"/>
    <rect width="${w}" height="${h}" fill="url(#depth)"/>
    ${!small ? glass(324, 12, 48, 213) + glass(640, 12, 41, 213) + glass(400, 48, 210, 174) : ''}
    <rect y="${small ? 220 : 304}" width="${w}" height="365" fill="url(#chips)" stroke="url(#gilt)" stroke-width="12"/>
    <rect width="${w}" height="${h}" fill="var(--shade)"/>
    <g transform="translate(${windowX} ${y}) scale(${k})">${windowView()}</g>
    <g data-board="" transform="translate(${hooksX} ${hooksY}) scale(${small ? 0.94 : 1.37})">
      <rect x="-86" y="-96" width="172" height="48" fill="url(#emerald)" stroke="url(#edge)" stroke-width="4"/>
      <g font-size="19"><text class="code" y="-68" fill="white">localStorage</text></g>
      ${hooks(true, true)}
    </g>
    <g data-vault="" transform="translate(${safeX} ${safeY}) scale(${k})">
      ${safe()}
    </g>
    <g data-times="" transform="translate(${small ? 185 : 389} ${small ? 323 : 419}) scale(${small ? 0.87 : 1.07})">
      ${[-1, 1]
        .map(
          (d, i) => `<g transform="translate(${d * 98} 0)">
        <circle r="85" fill="url(#gold)" stroke="var(--etch)" stroke-width="4"/>
        <circle r="75" fill="url(#emerald)" stroke="#ffefae" stroke-width="2"/>
        <circle r="66" fill="none" stroke="var(--secret)" stroke-width="4" stroke-dasharray="2 6.3"/>
        <text font-size="19" y="-24" fill="#a6ffde">${i ? 'Refresh' : 'Access'}</text>
        <text font-size="44" y="17" fill="#fff5da">${i ? '30' : '60'}</text>
        <text font-size="19" y="42" fill="white">${i ? 'days' : 'minutes'}</text>
      </g>`,
        )
        .join('')}
    </g>
    <g transform="translate(${rx} ${ry}) scale(${small ? 0.91 : 1.22})">${reader()}</g>
    <path data-steal="" fill="none" d="M${hooksX} ${hooksY}Q${small ? '192 114' : '333 117'} ${windowX - 8} ${y + 18}"/>
    <path data-store="" fill="none" d="M${windowX - 8} ${y + 18}Q${small ? '177 72' : '441 40'} ${safeX + 9} ${safeY}"/>
    <g data-pair="">
      ${[-1, 1].map((d) => `<g transform="translate(${d * 36} 0)">${card()}</g>`).join('')}
    </g>
    <path data-steer="" fill="none" d="M${x} ${ay}Q${small ? '213 279' : '603 264'} ${endX} ${endY}"/>
    <g data-arm=""><g transform="scale(${small ? 0.78 : 1.08})">${arm()}</g></g>
    <g data-thief=""><g transform="scale(${small ? 0.73 : 1.18})">${hand()}</g></g>
    <g data-posting="">
      <path data-ribbon="" fill="none" stroke="#104440" stroke-width="16"/>
      <path data-seam="" fill="none" stroke="var(--secret)" stroke-width="4" stroke-dasharray="5 4"/>
      <path data-flight="" fill="none" d="M${small ? '53 494Q102 425 231 452' : '143 431Q510 493 790 385'}"/>
      <g data-form=""><g transform="scale(${small ? 0.82 : 1.23})">
        <path d="M-50-24H50V24H-50Z" fill="url(#amber)" stroke="#6c3214" stroke-width="2"/>
        <g font-size="23"><text class="code" y="8" fill="#201122">POST</text></g>
      </g></g>
      <g font-size="${small ? 18 : 25}" fill="white">
        <rect x="0" y="${h - 54}" width="${w}" height="54" fill="#122432"/>
        <text class="code" x="${w * 0.27}" y="${h - 21}">SameSite=Lax</text>
        <text x="${w * 0.75}" y="${h - 21}">Origin checked</text>
      </g>
    </g>
    <g data-fake="">${impostor(small)}</g>`,
  );
}
