import { drawing, repeat } from './materials';
import { fan, glass, screw, shadow } from './objects';
import { signal } from './hardware';

function cargo(name = '', version = '', lid = false) {
  return `${shadow(12, 53, 111, 19)}
   <path d="M-81-42L-55-64H106V31L79 54Z" fill="#5e301b" stroke="#47241c" stroke-width="3"/>
   <path d="M79-40L106-64V31L79 54Z" fill="#935630"/>
   <rect x="-81" y="-40" width="160" height="94" fill="url(#bone)" stroke="#6f351f" stroke-width="3"/>
   <path d="M-69-39L-69 50M67-40V51" stroke="#bf733b" stroke-width="12"/>
   <path d="M-75-35V49M62-40V51" stroke="#ffdf92" stroke-width="2"/>
   <path d="M-78 43H77L106 21V31L79 54H-81Z" fill="#95562d"/>
   <path d="M-71 40H73L101 17" stroke="#ffda81" fill="none" stroke-width="3"/>
   ${lid ? `<path d="M-81-40L-55-62H105L80-40Z" fill="#251623" stroke="#c18943" stroke-width="2"/>` : ''}
   <g ${lid ? 'data-lid=""' : ''}>
     <path d="M-85-48L-57-69H111L82-48Z" fill="#ffd696" stroke="#723b23" stroke-width="3"/>
     <path d="M-85-48H82L111-69V-55L81-34H-85Z" fill="#b9733d" stroke="#713720" stroke-width="2"/>
     <path d="M-83-46H81L109-66" stroke="#fff1bc" stroke-width="3" fill="none"/>
     <path d="M-24-34V-46L5-69H39L11-46V-34Z" fill="url(#emerald)"/>
   </g>
   <g fill="#3b2219" font-size="17">
     ${
       name
         ? `<text class="code" y="-5">${name}</text><text class="code" y="21">${version}</text>`
         : `<path d="M-27 19V-3H-37L-20-22L-4-3H-13V19ZM13 19V-3H3L20-22L36-3H27V19ZM-36 24H36V29H-36Z"/>`
     }
   </g>
   <path d="M86-40L94-47V31L86 39Z" fill="#62321f"/>
   <path d="M90-39V-9" stroke="#ffc25a" stroke-width="2"/>${screw(90, -10, 5)}`;
}

function clipboard() {
  return `${shadow(2, 147, 147, 26)}
    <rect x="-129" y="-145" width="258" height="300" rx="14" fill="url(#panel)" stroke="url(#gold)" stroke-width="6"/>
    <path d="M-113-121H116V136H-113Z" fill="url(#bone)"/>
    <rect x="-114" y="-125" width="225" height="254" fill="#fff3d4"/>
    <g fill="var(--personal)">
      <text y="-67" font-size="25">Lockfile diff</text>
      <path d="M-98-55H98M-98 21H98" stroke="#a37d52" stroke-width="2"/>
      <g font-size="20"><text class="code" y="-26">quillon-dates</text><text class="code" y="3">3.4.1 → 3.4.2</text></g>
      <g data-list="">
        <text font-size="23" y="57">+3 packages</text>
        <g font-size="17"><text y="84" class="code">tint-mixer 1.0.9</text>
        <text y="110" class="code" fill="#9d152c">postinstall</text></g>
      </g>
    </g>
    <g data-page=""><path d="M-113 22H111V129H-113Z" fill="url(#bone)"/><path d="M-110 25H110V113L91 129H-111Z" fill="#fff1d6"/></g>
    <path d="M-70-157H-29Q0-201 29-157H70V-114H-70Z" fill="url(#gold)" stroke="var(--bronze)" stroke-width="3"/>
    ${screw(0, -150, 9)}
    <path d="M-77-109H77" stroke="url(#gilt)" stroke-width="14" stroke-linecap="round"/>
    <g data-frozen="" transform="rotate(-9)">
      <rect x="-102" y="24" width="205" height="85" fill="#fcedca" stroke="#125d52" stroke-width="5"/>
      <text y="56" fill="#125d52" font-size="22">Frozen ✓</text>
      <g font-size="21"><text y="89" fill="#125d52" class="code">npm ci</text></g>
    </g>`;
}

function keys() {
  return `<ellipse rx="163" ry="103" fill="url(#pulse)" opacity=".5"/>
    <ellipse rx="91" ry="37" stroke="#612f20" stroke-width="16" fill="none"/>
    <ellipse rx="91" ry="37" stroke="url(#gold)" stroke-width="10" fill="none"/>
    ${repeat(
      3,
      (i) => `<g transform="translate(${(i - 1) * 81} ${i === 1 ? 44 : 24}) rotate(${(1 - i) * -19})">
      <path d="M-7 9V70H17V60H7V52H22V39H7V9Z" fill="url(#gold)" stroke="#633620" stroke-width="2"/>
      <circle r="18" stroke="url(#edge)" stroke-width="11" fill="none"/>
      <path d="M-13-10Q0-26 13-10" stroke="var(--secret)" stroke-width="6" fill="none"/>
    </g>`,
    )}`;
}

function upstairs() {
  return `<rect x="-185" y="-115" width="370" height="230" fill="url(#panel)" stroke="url(#gold)" stroke-width="6"/>
    <path d="M-185 115L-150 80H143L185 115Z" fill="url(#chips)"/>
    <path d="M-185-110L-150-82V80L-185 115ZM185-110L143-82V80L185 115Z" fill="var(--shade)"/>
    <g data-office="">
      <rect x="-138" y="-67" width="276" height="149" rx="12" fill="url(#felt)" stroke="url(#edge)" stroke-width="5"/>
      <g data-ring=""><g transform="translate(0 -25) scale(.81)">${keys()}</g>
        ${['npm', 'Deploy', 'GitHub']
          .map(
            (label, i) => `<g transform="translate(${(i - 1) * 90} 70)">
          <path d="M0-24V-10" stroke="url(#gold)" stroke-width="3"/>
          <rect x="-43" y="-15" width="86" height="32" rx="6" fill="url(#bone)" stroke="#703922" stroke-width="2"/>
          <text class="invoice-line" font-size="18" y="7" fill="#232040">${label}</text>
        </g>`,
          )
          .join('')}
      </g>
      <rect x="-137" y="-110" width="274" height="40" fill="url(#emerald)" stroke="url(#gold)" stroke-width="3"/>
      <text y="-82" font-size="23" fill="white">Back office · CI</text>
    </g>
    <g data-room="">
      ${glass(-158, -88, 89, 147)}
      <path d="M-166-97H-63V65H-87L-75-70H-134L-145 65H-166Z" fill="#8b2936"/>
      <path d="M-173 59H172V77H-173Z" fill="url(#gilt)"/>
      <path d="M14 59V31H67V59" fill="#292235"/>
      <rect x="-70" y="-61" width="229" height="104" rx="7" fill="#0e2033" stroke="url(#gold)" stroke-width="5"/>
      <text y="-79" fill="white" font-size="23">412 · Browser</text>
      <text x="44" y="-32" fill="#ffe1ac" font-size="18">Wallet address</text>
      <g font-size="25"><text data-old="" x="44" y="10" class="code" fill="#93ffdd">0x…a42f</text>
      <text data-swap="" x="44" y="10" class="code" fill="#ff9c84">0x…b851</text></g>
    </g>
    <path d="M-191 111H193V127H-191Z" fill="url(#gilt)"/>`;
}

function sealed() {
  return `<g transform="scale(1.48)">${cargo('quillon-dates', '3.4.2')}</g>
    <path d="M-84-85Q-170-55-104 69Q-69 116 0 91T132 41L130-52" stroke="#281524" stroke-width="9" fill="none"/>
    <path d="M-84-85Q-170-55-104 69Q-69 116 0 91T132 41L130-52" stroke="url(#gold)" stroke-dasharray="6 2" stroke-width="6" fill="none"/>
    <g data-seal="">
      <g transform="translate(-85 68)">
        <rect x="-31" y="-29" width="62" height="60" rx="6" fill="url(#gold)" stroke="#593a20" stroke-width="3"/>
        ${signal(true)}
      </g>
      <path d="M-86 82L-110 120" stroke="url(#gilt)" stroke-width="6"/>
      <path d="M-151 112H150V228H-151Z" fill="url(#bone)" stroke="#55291a" stroke-width="3"/>
      ${screw(-111, 120, 5)}
      <g fill="#213454">
        <text y="146" font-size="20">Seal 0342 · Built from</text>
        <g font-size="18"><text class="code" y="178">github.com/quillon/dates</text>
        <text class="code" y="207">by release.yml</text></g>
      </g>
    </g>
    <g data-bug="" transform="translate(107 -92) scale(.82)">
      <circle r="54" fill="#50182a" stroke="url(#gold)" stroke-width="6"/>
      <path d="M-13-17L-26-35M13-17L26-35M-36 4H36M-32-17L32 26M-32 26L32-17" stroke="#ffbd7b" stroke-width="6" stroke-linecap="round"/>
      <ellipse cy="4" rx="21" ry="28" fill="#fd6151" stroke="#421728" stroke-width="4"/>
      <path d="M0-16V35M-23-8H23" stroke="#421728" stroke-width="5"/>
    </g>`;
}

export function dock(small: boolean) {
  const [w, h] = small ? [370, 596] : [1020, 550];
  const [x, y, k] = small ? [185, 110, 0.86] : [770, 148, 1.16];
  const [ox, oy] = small ? [230, 513] : [501, 441];
  const [bx, by] = small ? [112, 347] : [193, 213];
  const thread = small
    ? 'M230 474C358 459 358 350 354 260S339 86 185 105'
    : 'M501 379C416 352 448 318 530 264S580 70 770 143';
  return drawing(
    small ? 'dock-p' : 'dock-l',
    `
  <rect width="${w}" height="${h}" fill="url(#wood)"/>
  <rect width="${w}" height="${h}" fill="url(#depth)"/>
  <rect y="${h - 144}" width="${w}" height="170" fill="url(#chips)"/>
  <g transform="translate(${small ? '270 220' : '0 66'})">
    <rect width="334" height="344" fill="url(#sky)" stroke="url(#edge)" stroke-width="8"/>
    ${repeat(6, (i) => `<path d="M0 ${i * 20}H334" stroke="#273449" stroke-width="17"/><path d="M0 ${i * 20 - 6}H334" stroke="#899da2" stroke-width="2"/>`)}
    <path d="M-3 338H337" stroke="url(#gold)" stroke-width="16"/>
  </g>
  <g transform="translate(${small ? '204 445' : '336 393'}) scale(${small ? 0.63 : 1})">
    ${repeat(10, (i) => `<path d="M${i * 25} ${-i * 26}h83l12-7h-79ZM${i * 25} ${-i * 26}h83v25h-83Z" fill="url(#panel)" stroke="url(#gilt)" stroke-width="4"/>`)}
    <path d="M8 0V-71L244-317V-234M84-150v68M162-231V-158" fill="none" stroke="url(#gold)" stroke-width="9"/>
  </g>
  <g transform="translate(${x} ${y}) scale(${k})">${upstairs()}</g>
  <g transform="translate(${bx} ${by}) scale(${small ? 0.76 : 1.05}) rotate(-4)">${clipboard()}</g>
  <g transform="translate(0 ${h - 45})">
    <rect width="${w}" height="35" fill="#231925"/>
    ${repeat(small ? 9 : 24, (i) => `<circle cx="${i * 43 + 16}" cy="17" r="15" fill="url(#gilt)"/><circle cx="${i * 43 + 16}" cy="17" r="7" fill="var(--bronze)"/>`)}
  </g>
  <g data-load="">
    <g data-primary=""><g transform="scale(${small ? 0.84 : 1.22})">${cargo('quillon-dates', '3.4.2')}</g></g>
    <g data-extra="">
      <g data-third="">${cargo()}</g>
      <g data-fourth="">${cargo()}</g>
    </g>
    <g data-package=""><g transform="translate(${ox} ${oy}) scale(${small ? 0.8 : 1.17})">
      ${cargo('tint-mixer', '1.0.9', true)}
    </g></g>
    <path data-thread="" d="${thread}" stroke="#ff7354" stroke-width="6" fill="none" pathLength="1" stroke-dasharray="1" stroke-linecap="round"/>
    <g data-spool=""><circle r="19" fill="#a31f39" stroke="url(#gold)" stroke-width="5"/>${screw(0, 0, 9)}</g>
    <path data-out="" d="M${x} ${y - 5} ${small ? 'C314 81 334 95 334 161S320 331 269 340' : 'C939 93 962 160 962 241S929 397 903 426'}" fill="none"/>
    <g data-copy=""><g transform="scale(${small ? .24 : .31})">${keys()}</g></g>
    <g data-spread="">
      <g transform="translate(${small ? '274 256' : '889 326'}) scale(${small ? 0.86 : 1.07})">
        <path d="M0 10V56" fill="none" stroke="url(#gold)" stroke-width="5"/>
        <rect x="-80" y="-20" width="160" height="43" fill="#8a1f36" stroke="url(#gold)" stroke-width="3"/>
        <text font-size="19" fill="white" y="8">New release</text>
      </g>${small ? `<g transform="translate(269 340) scale(.62)">${cargo()}</g>` : ''}<g transform="translate(${small ? '269 340' : '901 425'})">
      ${signal(false)}
    </g></g>
    <path data-route="" d="M${small ? 285 : 697} ${small ? 411 : 430} Q${small ? '391 267 93 131' : '453 157 639 162'}" fill="none"/>
    <g data-bundle=""><g transform="scale(${small ? 0.46 : 0.66})">${cargo()}
      <path d="M-49-59V52M45-59V52" stroke="url(#gold)" stroke-width="14"/>
    </g></g>
    <g data-wrap="" transform="translate(${small ? '222 174' : '820 232'})">
      <path d="M-74-20H74V21H-74Z" fill="#7a192a" stroke="url(#gold)" stroke-width="3"/>
      <g font-size="18"><text class="code" fill="white" y="7">fetch</text></g>
    </g>
    <g data-gate=""><g transform="translate(${small ? '280 342' : '784 371'}) scale(${small ? 0.79 : 1.22})">
      ${repeat(6, (i) => `<path d="M-96 ${i * 27 - 100}h192v25H-96Z" fill="url(#gilt)" stroke="#a1702f"/>`)}
      <rect x="-92" y="-71" width="184" height="115" rx="8" fill="url(#emerald)" stroke="url(#gold)" stroke-width="4"/>
      <text y="-40" font-size="22" fill="white">Wait 3 days</text>
      <text y="-6" font-size="19" fill="white">Scripts by</text>
      <text y="20" font-size="19" fill="white">allowlist</text>
    </g></g>
  </g>
  <g data-zoom="">
    <rect width="${w}" height="${h}" fill="url(#panel)"/>
    <rect width="${w}" height="${h}" fill="url(#depth)"/>
    <rect y="${h * 0.47}" width="${w}" height="${h}" fill="url(#chips)"/>
    ${small ? '' : glass(40, 30, 186, 198) + glass(794, 30, 186, 198)}
    <g transform="translate(${w / 2} ${small ? 238 : 203}) scale(${small ? 1.05 : 1.38})">
      ${fan(0, -117, 1.6)}${sealed()}
    </g>
  </g>`,
  );
}
