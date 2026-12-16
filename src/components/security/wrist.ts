import { drawing, repeat } from './materials';
import { card, fan, glass, hand, hooks, screw, shadow } from './objects';
import { signal } from './hardware';
import { issuer, intake, outlet, slotY } from './issuer';
import { impostor } from './impostor';

function arm(small: boolean) {
  return `${shadow(-20, 117, 234, 20)}
    <g transform="scale(${small ? 0.5 : 1} 1)">
      <g transform="translate(-320 22)"><g data-elbow="">
        <path d="M-68 32Q-114-32-116-169C-115-248 13-250 32-174L79-31Z" fill="#214462" stroke="#0d1b31" stroke-width="6"/>
        <path d="M-100-112Q-105-222-15-198M-91-60L-57-19" stroke="#5284a2" fill="none" stroke-width="10"/>
      </g></g>
      <path d="M-417-18Q-390-71-286-79L-129-92V88L-310 122Q-427 135-417-18Z" fill="#152a43" stroke="#102234" stroke-width="6"/>
      <path d="M-401-22Q-377-68-287-70L-147-86V-63L-310-48Z" fill="#36728b"/>
      <path d="M-351-40l57 41-28-57M-390 13l39 35" stroke="#274b6b" stroke-width="9" fill="none"/>
      <path d="M-184-100l116 11V89l-116 11Q-147 0-184-100" fill="url(#bone)"/>
      <path d="M-202-100q40 101 0 200" stroke="url(#gold)" fill="none" stroke-width="14"/>
      ${screw(-224, 56, 12)}${screw(-266, 58, 12)}
    </g>
    <g transform="translate(86 0) scale(${small ? 0.55 : 0.95} 1) translate(-86 0)">
    <path d="M-107-79C46-59 121-111 164-88L249-49Q277-36 263-13Q286 0 270 24Q277 48 245 57Q227 96 163 76L62 68H-107Z" fill="url(#skin)" stroke="#713722" stroke-width="4"/>
    <path d="M263-13L197-32M270 24L192 5M245 57L188 41" stroke="#94452c" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M89-18C177-66 237-96 246-62Q248-43 165-9L137 24" fill="url(#skin)" stroke="#8f482a" stroke-width="4"/>
    </g>
    <g transform="translate(${small ? -10 : 0} 0)">
      <path d="M-104-92Q18-136 137-92Q163 0 137 92Q18 136-104 92Q-80 0-104-92" fill="url(#emerald)" stroke="#092434" stroke-width="6"/>
      <path d="M-98-88Q18-123 131-88M-99 88Q18 127 132 88" fill="none" stroke="var(--secret)" stroke-width="4" stroke-dasharray="9 4"/>
      <g transform="translate(18 0)">
        <rect x="-106" y="-82" width="212" height="160" rx="20" fill="url(#gold)" stroke="#2a141b" stroke-width="3"/>
        <rect x="-102" y="-78" width="204" height="152" rx="17" fill="url(#brush)"/>
        <rect x="-100" y="-36" width="200" height="62" rx="6" fill="#142831"/>
        <g font-size="19" fill="#341805">
          <text y="-50" class="code">HttpOnly</text>
          <text class="code" y="2" fill="#ccfff8">__Host-session</text>
          <text y="58" class="code">Secure</text>
        </g>
      </g>
      <g data-clasp="">
        <rect x="-123" y="-58" width="39" height="116" rx="10" fill="url(#gold)" stroke="var(--etch)" stroke-width="3"/>
        ${screw(-104, -43, 7)}${screw(-104, 43, 7)}
        <circle cx="-104" r="43" fill="url(#pulse)"/><circle cx="-104" r="12" fill="#0f635c" stroke="white" stroke-width="3"/>
      </g>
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
    <path d="M12 96V-57H95V96Z" fill="url(#window)" stroke="url(#gold)" stroke-width="5"/>
    <path d="M14 94L58 15L92 78V94Z" fill="#9c213d"/>
    <g transform="translate(13 -56)"><g data-api-door="">
      <rect width="80" height="150" fill="url(#panel)" stroke="url(#edge)" stroke-width="4"/>
      <rect x="8" y="8" width="64" height="132" fill="url(#wood)" stroke="#ffd384" stroke-width="2"/>
      ${fan(40, 60, 1)}${screw(62, 85, 7)}
    </g></g>
    <rect x="13" y="-94" width="82" height="34" rx="7" fill="url(#emerald)" stroke="url(#edge)" stroke-width="3"/>
    <text x="54" y="-69" font-size="24" fill="white">API</text>
    <g data-away="">
      <path d="M-80 107L-79 30Q-85-2-51-4L-35-4L-23 44L-22 105Z" fill="#143050" stroke="#131427" stroke-width="4"/>
      <path d="M-61 0V-21L-72-33Q-74-59-41-56L-33-37L-26-28L-33-24L-34-11H-45V2Z" fill="#f9b477"/>
      <path d="M-66-17Q-107-67-44-65L-23-48H-55V-38Q-67-44-62-30Z" fill="#211630"/>
      <path d="M-67-55Q-64-82-32-72L-16-59Z" fill="#a73138"/>
      <path d="M-87-52l74-9M-69 0L-40 5" stroke="#ec7f40" stroke-width="9"/>
      <rect x="63" y="0" width="43" height="75" rx="9" fill="#172034" stroke="url(#gold)" stroke-width="5"/>
      <path d="M72 59h25" stroke="url(#gilt)" stroke-width="6"/>
      <path d="M-59 22L-29 55L2 28" fill="none" stroke="#080f20" stroke-width="26" stroke-linecap="round"/>
      <path d="M-59 22L-29 55L2 28" fill="none" stroke="#38618a" stroke-width="19" stroke-linecap="round"/>
      <path d="M-3 28L12 16" stroke="#ffc08a" stroke-width="15" stroke-linecap="round"/>
      <g data-api-light="" transform="translate(84 25) scale(.78)">${signal(true)}</g>
    </g>
    <path d="M-120 109h240l9 13h-258Z" fill="url(#gilt)"/>`;
}

function reader() {
  return `${shadow(0, 60, 172, 29)}
    <path d="M-125 10L-99-56H99L125 10V51H-125Z" fill="url(#emerald)" stroke="#23131a" stroke-width="5"/>
    <path d="M-125 10L-99-56H99L125 10Z" fill="url(#gold)" stroke="#ffeda4" stroke-width="3"/>
    <ellipse cy="-20" rx="60" ry="25" fill="#102434" stroke="url(#edge)" stroke-width="4"/>
    <path d="M-28-15Q0-37 28-15M-17-10Q0-24 17-10" fill="none" stroke="#ffd790" stroke-width="3"/>
    <text data-desk="" y="39" fill="var(--cream)" font-size="23">Desk reader</text>
    <g data-beep="" transform="translate(99 31) scale(.72)">${signal(true)}</g>
    <g data-waves="" fill="none" stroke="var(--secret)" stroke-width="6">
      <ellipse cy="-34" rx="74" ry="40"/><ellipse cy="-46" rx="93" ry="50"/>
    </g>
    <g data-denied="">
      <path d="M-121 12H121V77H-121Z" fill="#162232" stroke="url(#gold)" stroke-width="5"/>
      <text y="39" font-size="23" fill="#ffc5b9">No session</text>
      <text y="65" font-size="19" fill="white">Origin checked</text>
      <g transform="translate(91 36) scale(.76)">${signal(false)}</g>
    </g>`;
}

function timerTag(refresh: boolean, small: boolean) {
  // On the phone, leave the right edge clear for the trip down to the issuer.
  const [x, y] = small ? [refresh ? 5 : -96, 111] : [refresh ? 52 : -52, 95];
  return `<path d="M${refresh ? 38 : -38} 25L${x} ${y - 20}" stroke="#fff1c2" stroke-width="3"/>
    <g transform="translate(${x} ${y}) rotate(${refresh ? 5 : -6})">
      <path d="M-47-21L-25-35H25L47-21V32H-47Z" fill="url(#bone)" stroke="var(--bronze)" stroke-width="2"/>
      ${screw(0, -25, 4)}
      <text font-size="16" fill="var(--personal)" y="0">${refresh ? 'Refresh' : 'Access'}</text>
      <text font-size="20" fill="var(--personal)" y="22">${refresh ? '30 days' : '60 min'}</text>
    </g>`;
}

export function wrist(small: boolean) {
  const [w, h, k] = small ? [370, 596, 0.73] : [1020, 550, 1.25];
  const windowX = small ? 92 : 163,
    y = small ? 107 : 173;
  const hooksX = small ? 256 : 473,
    hooksY = small ? 125 : 151;
  const safeX = small ? 255 : 844,
    safeY = small ? 114 : 152;
  const hookScale = small ? 0.94 : 1.23;
  const [machineX, machineY, machineScale] = small ? [172, 402, 1.08] : [800, 298, 1.17];
  const api = `${windowX + 25 * k} ${y + 14 * k}`;
  const mouthY = machineY + slotY * machineScale;
  const rx = small ? 235 : 757,
    ry = small ? 478 : 418;
  const x = small ? 182 : 443,
    ay = small ? 308 : 389;
  const endX = small ? 217 : 736,
    endY = small ? 347 : 268;
  return drawing(
    small ? 'wp' : 'wl',
    `
    <linearGradient id="skin" x2="0" y2="1"><stop stop-color="#ffd29b"/><stop offset=".53" stop-color="#db895d"/><stop offset="1" stop-color="#883b2b"/></linearGradient>
    <g data-lobby="" opacity="0">
    <rect width="${w}" height="${h}" fill="url(#panel)"/>
    <rect width="${w}" height="${h}" fill="url(#depth)"/>
    ${!small ? glass(345, 12, 254, 213) + glass(650, 12, 298, 213) : ''}
    <rect y="${small ? 220 : 304}" width="${w}" height="365" fill="url(#chips)" stroke="url(#gilt)" stroke-width="12"/>
    <rect width="${w}" height="${h}" fill="var(--shade)"/>
    <g data-street="" transform="translate(${windowX} ${y}) scale(${k})">${windowView()}</g>
    <g data-board="" transform="translate(${hooksX} ${hooksY}) scale(${hookScale})">
      <rect x="-86" y="-96" width="172" height="48" fill="url(#emerald)" stroke="url(#edge)" stroke-width="4"/>
      <g font-size="19"><text class="code" y="-68" fill="white">localStorage</text></g>
      ${hooks()}
      ${timerTag(false, small)}${timerTag(true, small)}
    </g>
    <g data-vault="" transform="translate(${safeX} ${safeY}) scale(${k})">
      ${safe()}
    </g>
    <g data-shop="" transform="translate(${small ? 95 : 200} ${small ? 119 : 148}) scale(${small ? 0.77 : 1.41})">
      <path d="M-105 98V-63L0-120 105-63V98Z" fill="url(#amber)" stroke="url(#edge)" stroke-width="5"/>
      ${glass(-90, -24, 88, 108)}${glass(13, -24, 70, 108)}
      <path d="M-118-64H118V-21H-118Z" fill="#152636" stroke="url(#gold)" stroke-width="4"/>
      <g font-size="18"><text class="code" y="-36" fill="white">other-site.example</text></g>
      <rect x="-81" y="4" width="72" height="26" rx="8" fill="url(#gold)"/><path d="M-74 17H-16" stroke="black" stroke-width="9"/>
    </g>
    <g data-base=""><g transform="translate(${rx} ${ry}) scale(${small ? 0.91 : 1.22})">${reader()}</g></g>
    <g data-exchange="">
      <g transform="translate(${machineX} ${machineY}) scale(${machineScale})">${issuer()}</g>
      <path data-steal="" fill="none" d="M${hooksX - 38 * hookScale} ${hooksY + 4 * hookScale}Q${small ? '155 49' : '317 58'} ${api}"/>
      <path data-renew="" fill="none" d="M${hooksX + 38 * hookScale} ${hooksY + 4 * hookScale}C${small ? '338 126 337 149 337 211V261Q337 308 264 306T120 308Q84 311' : '687 120 573 237'} ${machineX + intake * machineScale} ${mouthY}"/>
      <path data-issue="" fill="none" d="M${machineX + outlet * machineScale} ${mouthY}C${small ? '240 255 48 350 56 231Q61 156' : '898 85 651 88 646 251S188 531'} ${api}"/>
      <g data-borrowed="">${card()}</g>
      <g data-renewal="">${card(true)}</g>
      <g data-replacement="">${card()}</g>
      <g transform="translate(${windowX + 14 * k} ${y + 77 * k}) scale(${k})">
        <g data-fresh-tag="">
          <path d="M0-38L-19-12" stroke="url(#gold)" stroke-width="4"/>
          <path d="M-78-17H53L74 0L53 17H-78Z" fill="url(#bone)" stroke="#78371a" stroke-width="2"/>
          <text x="-7" font-size="19" y="7" fill="#301626">New access</text>
        </g>
      </g>
    </g>
    <path data-store="" fill="none" d="M${hooksX} ${hooksY}Q${small ? '190 265' : '642 305'} ${safeX + 9} ${safeY}"/>
    <g data-pair="">
      ${[-1, 1].map((d) => `<g transform="translate(${d * 36} 0)">${card(d === 1)}</g>`).join('')}
    </g>
    <path data-steer="" fill="none" d="M${x} ${ay}Q${small ? '213 279' : '603 264'} ${endX} ${endY}"/>
    <g data-arm=""><g transform="scale(${small ? 0.74 : 0.93})">${arm(small)}</g></g>
    <g data-thief=""><g transform="scale(${small ? 0.73 : 1.18})">${hand()}</g></g>
    <g data-posting="">
      <g transform="translate(${small ? '70 496' : '700 468'}) scale(${small ? 0.82 : 0.96})">
        ${shadow(0, 62, 70, 13)}
        <path d="M-59 62V-28a59 59 0 0 1 118 0V62H39V-28a39 39 0 0 0-78 0V62Z" fill="url(#gold)" stroke="#713719" stroke-width="3"/>
        <path d="M-67 58H67M-65-15H-35M35-15H65" fill="none" stroke="url(#gilt)" stroke-width="11"/>
        ${fan(0, -57, 1.12)}
      </g>
      <path data-ribbon="" fill="none" stroke="#104440" stroke-width="16"/>
      <path data-seam="" fill="none" stroke="var(--secret)" stroke-width="4" stroke-dasharray="5 4"/>
      <path data-flight="" fill="none" d="M${small ? '62 133C25 160 37 355 70 496Q165 498 235 460' : '137 172C127 427 602 525 700 468Q782 390 850 392'}"/>
      <g data-form=""><g transform="scale(${small ? 0.82 : 1.23})">
        <path d="M-50-24H50V24H-50Z" fill="url(#amber)" stroke="#6c3214" stroke-width="2"/>
        <g font-size="23"><text class="code" y="8" fill="#201122">POST</text></g>
      </g></g>
      <g data-cookie-tag="" transform="translate(${small ? 175 : 427} ${small ? 398 : 500})">
        <path d="M-57-47L-63 0" stroke="var(--secret)" stroke-width="5"/>
        <rect width="186" x="-93" height="38" rx="7" fill="url(#bone)" stroke="url(#gold)" stroke-width="3"/>
        <g font-size="18"><text y="25" class="code" fill="var(--personal)">SameSite=Strict</text></g>
      </g>
    </g>
    </g>
    <g data-fake="">${impostor(small)}</g>`,
  );
}
