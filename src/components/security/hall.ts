import { drawing, repeat } from './materials';
import { glass, fan, shadow, screw } from './objects';
import { panel, lock, signal, band } from './hardware';
import { guest } from './rooms';
import { checkpoint } from './register';

function invoice() {
  return `${shadow(5, 56, 115, 24)}
    <path d="M-92-72H90V70L81 66 72 70 63 66 54 70 45 66 36 70 27 66 18 70 9 66 0 70-9 66-18 70-27 66-36 70-45 66-54 70-63 66-72 70-81 66-92 70Z"
      fill="#fff2cc" stroke="#8a4829" stroke-width="2"/>
    <path d="M-86-64H84M-85 57H84" stroke="#d9a95e" stroke-width="3"/>
    <path d="M-85-30H83" stroke="var(--personal)" stroke-dasharray="4 4"/>
    <g fill="var(--personal)" font-size="17">
      <text y="-40" font-size="19">Invoice · 48212</text>
      <g >
        <text y="-8" class="invoice-line">Ada Chen</text>
        <text y="10" class="invoice-line">a•••@example.com</text>
        <text y="29" class="invoice-line">card ending 0417</text>
        <text y="48" class="invoice-line">3 nights</text>
      </g>
    </g>`;
}

function room(own: boolean) {
  return `<rect width="220" height="270" fill="url(#window)"/>
    <path d="M0 0L45 34H192L220 0V270H0Z" fill="#af6141"/>
    <path d="M0 0L44 34V173L0 251ZM220 0L193 34V171L220 235Z" fill="#71392c"/>
    <path d="M0 270L44 173H193L220 270Z" fill="#a51e39"/>
    ${glass(58, 44, 74, 95)}
    <path d="M44 34H63V149H49L54 82ZM145 34H126V149H143L133 92Z" fill="url(#emerald)"/>
    <path d="M174 143V${own ? 62 : 79}M161 145H190" stroke="url(#gold)" stroke-width="6"/>
    <circle cx="174" cy="80" r="80" fill="url(#light)"/>
    <path d="M149 ${own ? 70 : 85}l8-32h32l9 32Z" fill="#fff7bc" stroke="#e3ac4c" stroke-width="2"/>
    ${
      own
        ? `<path d="M22 190H211V208H22Z M44 204V260H31V204ZM176 204H195V260H176Z" fill="url(#panel)" stroke="url(#edge)" stroke-width="4"/>
      <path d="M103 159H133V191H103Z" fill="#13222b"/>
      <rect x="30" y="79" width="179" height="82" rx="6" fill="#142737" stroke="url(#gold)" stroke-width="5"/>
      <text x="119" y="111" font-size="24" fill="#fae6b5">Booking</text>
      <text x="119" y="145" font-size="36" fill="#8ffbe5">48211</text>`
        : `<path d="M18 212L39 125H200L216 211V247H18Z" fill="#792938" stroke="#371e1f" stroke-width="3"/>
      <path d="M17 212L41 124H196L216 212Z" fill="url(#bone)"/>
      <path d="M32 129L46 92L108 96L104 135ZM110 132L113 92L177 99L186 132Z" fill="#fffbea"/>
      <path d="M18 218H216V241H18Z" fill="url(#emerald)"/>
      <g transform="translate(120 155) rotate(-3)">${invoice()}</g>`
    }
  `;
}

export function door(own: boolean, insert = '') {
  const id = own ? 'own' : 'other';
  return `<path d="M-12 274V-16H233V274Z" fill="url(#gold)" stroke="#38161b" stroke-width="4"/>
    <path d="M-18-16l12-12H250l-13 12Z" fill="url(#gilt)"/>
    <path d="M233-14l13-13V255l-13 17Z" fill="var(--bronze)"/>
    ${room(own)}${insert}
    <g data-${id}="">${panel(220, 270)}
      <path d="M165 135h42" stroke="url(#gilt)" stroke-width="13" stroke-linecap="round"/>
      ${screw(202, 135, 10)}
      ${fan(110, 103, 1.9)}
    </g>
    <path d="M-23 269H237L227 281H-35Z" fill="url(#edge)"/>`;
}

function number(own: boolean) {
  return `<rect x="-55" y="-18" width="110" height="36" rx="15" fill="url(#emerald)" stroke="url(#gold)" stroke-width="4"/>
    <text font-size="27" y="10" fill="#ffebad">${own ? '412' : '413'}</text>`;
}

function service() {
  return `<rect x="-48" y="-140" width="96" height="159" fill="#142333" stroke="url(#edge)" stroke-width="6"/>
    <text y="-106" font-size="21" fill="white">Stairs</text>
    <path d="M-42 13V-90H42V13Z" fill="url(#window)"/>
    <path d="${repeat(6, (i) => `M${i * 5 - 42} ${1 - i * 14}h58v14h-58Z`)}" fill="url(#wood)" stroke="url(#edge)" stroke-width="3"/>
    <path d="M-41-1l34-75H40V-13" stroke="url(#gold)" stroke-width="5" fill="none"/>`;
}

function register() {
  return `${shadow(0, 120, 178, 29)}
    <path d="M-143 1l22-33H138l-10 132l-16 23H-143Z" fill="#1d1320" stroke="url(#gold)" stroke-width="5"/>
    ${repeat(5, (i) => `<rect x="${-118 - i * 2}" y="${-62 + 12 * i}" rx="7" width="230" height="87" fill="url(#bone)" stroke="#985b21" stroke-width="3"/>`)}
    <g data-record="">
      <path d="M-115 41V-101H-76V-121H20V-101H114V41Z" stroke="#7a411a" stroke-width="3" fill="#fff1c9"/>
      <path d="M-104-71H102" stroke="var(--personal)" stroke-width="2" stroke-dasharray="5 5"/>
      <g fill="var(--personal)"><text y="-79" font-size="22">Booking 48212</text>
        <text y="-39" font-size="27">Ada Chen</text><text y="-7" font-size="23">Room 413</text></g>
    </g>
    <g data-drawer="">
      <rect x="-150" width="276" height="111" fill="url(#panel)" stroke="url(#edge)" stroke-width="5"/>
      <rect x="-124" y="14" width="223" height="51" fill="url(#gold)" stroke="#572a12" stroke-width="2"/>
      <text x="-12" y="48" font-size="24" fill="var(--etch)">Register</text>
      <path d="M-68 85H48" stroke="url(#gilt)" stroke-width="16" stroke-linecap="round"/>
    </g>`;
}

export function hall(small: boolean) {
  const [w, h] = small ? [370, 596] : [1020, 550];
  const [a, b, k] = small ? [95, 55, 0.69] : [163, 102, 1.22];
  const [x, y, s] = small ? [55, 258, 0.98] : [545, 83, 1.4];
  const [lx, ly, r] = small ? [319, 433, 0.69] : [943, 323, 1.05];
  const [cx, cy] = small ? [211, 445] : [775, 245];
  return drawing(
    small ? 'hp' : 'hl',
    `
    <g data-corridor="" opacity="0">
    <rect width="${w}" height="${h}" fill="url(#panel)"/>
    <path d="M0 0H${w}V${h}H0Z" fill="url(#depth)"/>
    ${
      small
        ? `<path d="M0 0L75 34V211L0 533Z" fill="var(--shade)"/>
      <path d="M74 211H251L370 596H0V533Z" fill="url(#chips)"/>
      <path d="M251 0L370 0V596L251 211Z" fill="url(#wood)"/>
      ${glass(275, 24, 69, 174)}
      <path d="M78 224H241L356 596H0V519Z" fill="#812333"/>
      <path d="M97 232L13 596M222 232L340 596" fill="none" stroke="#ecad52" stroke-width="4"/>`
        : `${glass(23, 39, 92, 335)}${glass(458, 44, 63, 308)}
      <rect y="430" width="1020" height="120" fill="url(#chips)"/>
      <path d="M86 453H966L1020 544H2Z" fill="#802337" stroke="#ffc375" stroke-width="4"/>
      <path d="M0 16H1020M0 430H1020" stroke="url(#gilt)" stroke-width="10"/>`
    }
    <g transform="translate(${a} ${b}) scale(${k})">${door(true)}</g>
    <g transform="translate(${a + 110 * k} ${small ? 26 : 50}) scale(${small ? 0.83 : 1.13})">${number(true)}</g>
    <g transform="translate(${x} ${y}) scale(${s})">${door(false)}</g>
    <g transform="translate(${lx} ${ly}) scale(${r})">
      ${lock()}
      <g transform="translate(0 -30)">
        <g data-ok="">${signal(true)}</g>

      </g>
    </g>
    <g transform="translate(${small ? 46 : 65} ${small ? 73 : 168}) scale(${small ? 0.73 : 1.06})">
      <rect x="-39" y="-68" width="78" height="151" rx="21" fill="url(#gold)" stroke="#381624" stroke-width="3"/>
      ${[5, 4, 3]
        .map(
          (n, i) => `<g transform="translate(0 ${-39 + i * 47})">
        <circle r="20" fill="var(--recess)"/>
        <g ${i === 1 ? 'data-button=""' : ''}><circle r="17" fill="url(#emerald)" stroke="var(--rim)" stroke-width="2"/>
        <text y="8" font-size="22" fill="white">${n}</text></g></g>`,
        )
        .join('')}
    </g>
    <g data-stairs="" transform="translate(${small ? '306 163' : '71 409'}) scale(${small ? 0.81 : 1})">${service()}</g>
    <g data-traveler=""><g transform="translate(${small ? -32 : -56} ${small ? 45 : 69})"><g transform="scale(${small ? 0.89 : 1.41})">${guest()}</g></g>
      <g data-request="">
        <path data-tie="" d="M-51 9L-62 91" stroke="var(--rim)" stroke-width="3"/>
        <g data-tag="" transform="translate(-26 91)">
          <path d="M-47-6L-37-16H46V16H-37L-47 6Z" fill="url(#amber)" stroke="var(--bronze)" stroke-width="2"/>
          ${screw(-36, 0, 4)}
          <text x="5" y="8" font-size="22" fill="#1e2032" data-before="">48211</text>
          <text x="5" y="8" font-size="22" fill="#1e2032" data-after="">48212</text>
        </g>
      </g></g>
    <g transform="translate(${small ? 69 : 120} ${small ? 197 : 369}) scale(${small ? 0.65 : 1})">
      <g data-ownlamp="">${signal(true)}</g>
    </g>
    <path data-route="" fill="none" d="M${small ? '84 201C40 381 301 492 320 459' : '127 394Q632 486 937 358'}"/>
    <path data-climb="" fill="none" d="M${small ? '337 156Q242 244 320 459' : '126 398Q431 493 937 358'}"/>
    <g transform="translate(${x + 110 * s} ${small ? 236 : 36}) scale(${small ? 0.92 : 1.12})">
      <g data-number="">${number(false)}</g>
      <g data-random="" font-size="22">
        <rect x="-105" y="-20" width="210" height="40" fill="#081629" stroke="url(#gold)" stroke-width="3"/>
        <text y="7" class="code" fill="white">B802-9AE6-1FCB</text>
      </g>
    </g>
    <g data-tap=""><g transform="scale(${small ? 0.62 : 1})">${band()}</g></g>
    <g data-check="" transform="translate(${small ? '297 302' : '920 132'}) scale(${small ? 0.78 : 1})">
      <path d="M24 34V105" stroke="url(#gold)" stroke-width="9"/>
      <rect x="-81" y="-31" width="162" height="74" rx="10" fill="#0f2632" stroke="url(#edge)" stroke-width="6"/>
      <g fill="#c3ffe9" font-size="21"><text y="-1">Kestrel</text><text y="26">band ✓</text></g>
    </g>
    <g data-lookup="">
      <rect width="${w}" height="${h}" fill="url(#panel)"/>
      <rect width="${w}" height="${h}" fill="url(#depth)"/>
      <path d="M0 ${h - 93}H${w}V${h}H0Z" fill="url(#chips)"/>
      <g transform="translate(${small ? '81 127' : '207 265'}) scale(${small ? 0.86 : 1.33})">
        ${lock()}
        <g data-no="" transform="translate(0 -30)">${signal(false)}</g>
      </g>
      <path data-query="" d="M${small ? '82 163Q16 383 211 430' : '207 320Q391 490 775 245'}" stroke="#70f4e1" stroke-width="5" stroke-dasharray="8 6" fill="none"/>
      <g data-packet="">${band()}</g>
      <g transform="translate(${small ? '244 124' : '389 241'}) scale(${small ? 0.94 : 1.13})">
        <path d="M-108 0H-145" stroke="url(#gold)" stroke-width="21"/>
        <rect x="-103" y="-92" width="206" height="192" rx="14" fill="url(#emerald)" stroke="url(#edge)" stroke-width="6"/>
        <g transform="translate(0 -29) scale(1.27)">${band()}</g>
        <text y="47" fill="white" font-size="22">Session guest</text>
        <text y="78" fill="#c4fff5" font-size="24">Room 412</text>
      </g>
      <g transform="translate(${cx} ${cy}) scale(${small ? 0.91 : 1.32})">${register()}</g>
      <g data-refused="">
        <g transform="translate(${small ? '224 265' : '554 234'}) scale(1.7)">${signal(false)}</g>
        <g transform="translate(${small ? '84 246' : '205 87'})">
          <rect x="-77" y="-37" width="154" height="73" rx="9" fill="#5a152c" stroke="url(#gold)" stroke-width="5"/>
          <text y="-7" font-size="18" fill="white">Wrong guest</text>
          <text y="23" font-size="28" fill="#ffceaf">404</text>
        </g>
      </g>
    </g>
    </g>
    <g data-audit="">${checkpoint(small)}</g>`,
  );
}
