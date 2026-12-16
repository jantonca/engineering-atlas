import { drawing, repeat } from './materials';
import { glass, screw, shadow, hand } from './objects';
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
    <g data-frozen="">
      <rect x="-139" y="26" width="278" height="45" rx="9" fill="url(#gilt)" stroke="#713116" stroke-width="3"/>
      <path d="M-135 32H135" stroke="white" stroke-width="2"/>
      ${screw(-123, 49, 9)}${screw(123, 49, 9)}
      <rect x="-52" y="32" width="104" height="33" rx="6" fill="#252326"/>
      <g font-size="21"><text class="code" fill="white" y="56">npm ci</text></g>
      <path d="M-17 85V77a17 17 0 1 1 34 0V85" stroke="#9b6424" stroke-width="7" fill="none"/>
      <rect x="-26" y="81" width="52" height="39" rx="6" fill="url(#gold)" stroke="#7e4416" stroke-width="3"/>
      <path d="M-3 112V95H3V112Z" fill="#311624"/>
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

function office() {
  return `<rect x="-134" y="-100" width="268" height="221" rx="8" fill="url(#felt)" stroke="url(#edge)" stroke-width="6"/>
   <circle r="133" cy="10" fill="url(#light)" data-office-light=""/>
   <path d="M0-57V-11Q11 10 21-12V-24" stroke="url(#edge)" stroke-width="13" fill="none"/>
   ${screw(0, -51, 13)}
      <g data-ring=""><g transform="translate(0 -14) scale(.81)">${keys()}</g>
        ${['npm', 'Deploy', 'GitHub']
          .map(
            (label, i) => `<g transform="translate(${(i - 1) * 85} 87)">
          <path d="M0-24l.01 14" stroke="url(#gold)" stroke-width="3"/>
          <rect x="-40" y="-15" width="80" height="32" rx="6" fill="url(#bone)" stroke="#703922" stroke-width="2"/>
          <text class="invoice-line" font-size="21" y="7" fill="#232040">${label}</text>
        </g>`,
          )
          .join('')}
      </g>
   <rect data-office-dim="" x="-132" y="-71" width="264" height="189" fill="#0a0e21"/>
   <rect x="-132" y="-117" width="264" height="47" fill="url(#emerald)" stroke="url(#gold)" stroke-width="4"/>
   <text y="-85" font-size="25" fill="white">Back office · CI</text>`;
}

function browserRoom() {
  return `${glass(-123, -87, 245, 200)}
   <path d="M-132-102H132V115H88L103 0L75-72H-81L-102 0L-89 115H-134Z" fill="#892d3f"/>
   <path d="M-127-97L-90-12L-121 107M125-95L90-12L121 107" stroke="#ef9258" stroke-width="6" fill="none"/>
   <circle cy="15" r="165" fill="url(#light)" data-room-light=""/>
   <path d="M-128 104H128V119H-128Z" fill="url(#gilt)"/>
   <path d="M-38 104L-17 55H17L38 104Z" fill="url(#gold)"/>
   <rect x="-116" y="-52" width="232" height="126" rx="9" stroke="url(#gold)" stroke-width="6" fill="#101928"/>
   <text y="-17" font-size="21" fill="#ffd494">Wallet address</text>
   <g font-size="29">
    <text data-old="" class="code" y="35" fill="#a6fff3">0x…a42f</text>
    <text data-swap="" class="code" y="35" fill="#ffaf9e">0x…b851</text>
   </g>
   <g data-wrap="">
     <path data-cable="" d="M0 56H-94Q-102 56-102 48V4Q-102-4-94-4H94Q102-4 102 4V48Q102 56 94 56Z" fill="none" stroke="#ff8468" stroke-width="6" pathLength="1" stroke-dasharray="1"/>
     <rect x="-48" y="50" width="96" height="37" rx="8" fill="#842238" stroke="url(#gold)" stroke-width="3"/>
     <g font-size="22"><text y="76" class="code" fill="white">fetch</text></g>
   </g>
   <rect data-room-dim="" x="-133" y="-69" width="267" height="189" fill="#0a0e21"/>
   <rect x="-132" y="-117" width="264" height="47" fill="url(#emerald)" stroke="url(#gold)" stroke-width="4"/>
   <text y="-85" font-size="25" fill="white">412 · Browser</text>`;
}

function upstairs(isOffice: boolean) {
  return `<path d="M-150-152H147V154H-150Z" fill="url(#panel)" stroke="url(#edge)" stroke-width="5"/>
    <path d="M-150 139L-124 112H124L148 139Z" fill="url(#chips)"/>
    <path d="M-149-137L-123-109V109L-149 139ZM147-137L123-110V111L147 139Z" fill="var(--shade)"/>
    ${isOffice ? office() : browserRoom()}
    <path d="M-154 135H152V155H-154Z" fill="url(#gilt)"/>`;
}

function gate() {
  return `<path d="M-110 56L-82 37H107V62L94 74H-110Z" fill="url(#panel)" stroke="#45242b" stroke-width="3"/>
  <rect x="-111" y="55" width="213" height="15" fill="url(#gilt)"/>
  <g data-fresh=""><g transform="translate(-6 8) scale(.91)">${cargo()}</g></g>
  <g data-gate="">
    ${[-98,-47,38,90].map(x => `<rect x="${x}" width="10" height="161" y="-108" fill="url(#gold)" stroke="#44251b" stroke-width="2"/>`).join('')}
    <rect x="-105" y="-112" width="211" height="16" rx="5" fill="url(#gilt)"/>
    <rect x="-106" y="41" width="213" height="18" rx="6" fill="url(#gilt)" stroke="#713a23" stroke-width="3"/>
    ${screw(-95, 50, 6)}${screw(94, 50, 6)}
    <path d="M-53-106L-69-93" stroke="#ffebb6" stroke-width="4"/>
    <g data-date=""><g transform="translate(0 -69)">
     <path d="M-91-17L-71-37H87V33H-91Z" stroke="#7d3918" stroke-width="3" fill="url(#amber)"/>
     ${screw(-69, -24)}
     <text font-size="22" fill="#281627" y="-7">16 Dec</text>
     <text font-size="19" fill="#281627" y="18">Hold to 19 Dec</text>
    </g></g>
  </g>`;
}

function sealed() {
  return `${shadow(0, 83, 184, 29)}
  <path d="M-132-96L-101-128H151V47L121 79H-132Z" fill="#80471d" stroke="var(--etch)" stroke-width="4"/>
  <path d="M-132-96L-101-128H151L121-96Z" fill="#ffd895" stroke="#92511d" stroke-width="3"/>
  <path d="M-125-90H116V71H-125Z" fill="#17141b"/>
  <g data-hidden-hand="" transform="translate(0 6)">
    <g transform="translate(2 -10) scale(.94)">${hand()}</g>
  </g>
  <g data-slat="" transform="translate(0 -27)">
   <path d="M-132-98H122V-32H-132Z" fill="url(#bone)" stroke="#a45329" stroke-width="3"/>
   <path d="M-125-89H117M-126-38H120" stroke="#ffebad" stroke-width="3"/>
   <g font-size="19"><text y="-60" class="code" fill="#2c161b">quillon-dates</text></g>
  </g>
  <path d="M-132 22H122V79H-132Z" fill="url(#bone)" stroke="#ae6934" stroke-width="4"/>
  <path d="M-121 27H117M-121 67H117" stroke="#e3ab69" stroke-width="4"/>
  <g font-size="20"><text y="57" class="code" fill="#2c161b">3.4.2</text></g>
  ${[-119, 92].map((x) => `<path d="M${x}-101h21V81h-21Z" fill="url(#bone)" stroke="#844020" stroke-width="3"/>${screw(x + 10, 65)}${screw(x + 10, -88)}`).join('')}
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
    `;
}

export function dock(small: boolean) {
  const [w, h] = small ? [370, 596] : [1020, 550];
  const [x, y, k] = small ? [91, 104, 0.579] : [491, 150, 0.923];
  const [ox, oy] = small ? [230, 513] : [501, 441];
  const [bx, by] = small ? [112, 347] : [164, 210];
  const thread = small
    ? 'M230 474C381 423 339 235 223 193C182 178 195 149 181 121S136 85 91 99'
    : 'M501 379C369 372 332 275 350 203S376 86 491 145';
  return drawing(
    small ? 'dock-p' : 'dock-l',
    `
  <g data-dock="" opacity="0">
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
  <g transform="translate(${x} ${y}) scale(${k})">${upstairs(true)}</g>
  <g transform="translate(${small ? '278 104' : '827 150'}) scale(${k})">${upstairs(false)}</g>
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
      <g data-straps="">${[-68, 61].map((x) => `<path d="M${x} 52V-47l28-21h12l-28 21V52Z" fill="url(#emerald)" stroke="#0b312f" stroke-width="2"/>${screw(x + 6, 22, 7)}`).join('')}
       <g transform="translate(2 -43)">${signal(false)}</g>
      </g>
    </g></g>
    <path data-thread="" d="${thread}" stroke="#ff7354" stroke-width="6" fill="none" pathLength="1" stroke-dasharray="1" stroke-linecap="round"/>
    <g data-spool=""><circle r="19" fill="#a31f39" stroke="url(#gold)" stroke-width="5"/>${screw(0, 0, 9)}</g>
    <path data-out="" d="M${x} ${y - 5} ${small ? 'C189 78 173 147 209 184S310 247 269 340' : 'C615 116 653 160 650 257S916 318 903 426'}" fill="none"/>
    <g data-copy=""><g transform="scale(${small ? 0.24 : 0.31})">${keys()}</g></g>
    <g data-spread="">
      <g transform="translate(${small ? '274 256' : '889 326'}) scale(${small ? 0.86 : 1.07})">
        <path d="M0 10V56" fill="none" stroke="url(#gold)" stroke-width="5"/>
        <rect x="-80" y="-20" width="160" height="43" fill="#8a1f36" stroke="url(#gold)" stroke-width="3"/>
        <text font-size="19" fill="white" y="8">New release</text>
      </g>${small ? `<g transform="translate(269 340) scale(.62)">${cargo()}</g>` : ''}<g transform="translate(${small ? '269 340' : '901 425'})">
      ${signal(false)}
    </g></g>
    <path data-route="" d="M${small ? 285 : 697} ${small ? 411 : 430} Q${small ? '370 193 278 150' : '694 225 815 208'}" fill="none"/>
    <g data-bundle=""><g transform="scale(${small ? 0.46 : 0.66})">${cargo()}
      <path d="M-49-59V52M45-59V52" stroke="url(#gold)" stroke-width="14"/>
    </g></g>
    <g data-barrier="" transform="translate(${small ? '289 345' : '830 426'}) scale(${small ? 0.7 : 1.12})">${gate()}</g>
  </g>
  </g>
  <g data-zoom="">
    <rect width="${w}" height="${h}" fill="url(#panel)"/>
    <rect width="${w}" height="${h}" fill="url(#depth)"/>
    <rect y="${h * 0.47}" width="${w}" height="${h}" fill="url(#chips)"/>
    ${small ? '' : glass(40, 30, 186, 198) + glass(794, 30, 186, 198)}
    <g transform="translate(${w / 2} ${small ? 238 : 200}) scale(${small ? 1.04 : 1.28})">
      ${sealed()}
    </g>
  </g>`,
  );
}
