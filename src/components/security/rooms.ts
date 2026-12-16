import { repeat } from './materials';
import { fan, felt, glass, hooks, screw, shadow } from './objects';

function door(n: number) {
  return `<path fill="var(--burl)" stroke="url(#gold)" stroke-width="4" d="M-46 0v-128h92V0"/>
    <path d="M-42 0v-124h84V0Z" fill="url(#window)"/>
    <path d="M-42-10l36-32 48 3V0h-84" fill="#ab5640"/>
    <path d="M-10-15v-29l15-5h37v31Z" fill="#742a29"/>
    <path d="M-7-40L9-56h33v16Z" fill="var(--cream)"/>
    <path d="M21-57v-21m-10 0h20l-4-12H15Z" stroke="#a7541d" stroke-width="3" fill="#fff7c5"/>
    <text y="-96" x="7" font-size="25" fill="var(--etch)">${n}</text>
    <g transform="translate(-42 0)">
      <g ${n === 413 ? 'data-door="" transform="skewY(-14) scale(.32 1)"' : ''}>
        <path d="M0-124h84V0H0Z" fill="url(#panel)" stroke="var(--etch)" stroke-width="3"/>
        <path d="M7-117h70V-9H7ZM15-48h54v36H15Z" fill="none" stroke="var(--brass)" stroke-width="1.5"/>
        ${fan(42, -20, 0.78)}
        <path d="M66-39h11M68-39v8" stroke="url(#gilt)" stroke-width="5"/>
        <path d="M0-124h84v71H0Z" fill="url(#wood)" stroke="url(#edge)" stroke-width="2"/>
        <path d="M10-119h64M10-62h64" stroke="var(--brass)" stroke-width="2"/>
        <path d="M42-120l6 4-6 4-6-4zM42-63l6-4-6-4-6 4z" fill="var(--rim)"/>
        <text ${n === 413 ? 'data-number="" opacity="0"' : ''} x="42" y="-82" font-size="25" fill="#fff4cd">${n}</text>
      </g>
    </g>
    <rect x="-68" y="-76" width="20" height="40" rx="5" fill="url(#edge)"/>
    <rect x="-65" y="-72" width="14" height="28" rx="4" fill="#142426"/>
    <circle cx="-58" cy="-64" r="4" fill="#ff934b"/>
    ${
      n === 413
        ? `<g data-unlocked="">
      <circle cx="-58" cy="-64" r="31" fill="url(#pulse)"/>
      <circle cx="-58" cy="-64" r="8" fill="#096044"/>
      <path d="M-63-64l4 4 7-9" fill="none" stroke="white" stroke-width="2.5"/>
    </g>`
        : ''
    }`;
}

// Local origin is the foot of the guest. The reader is 46 units to the right.
export function guest() {
  return `${shadow(0, 1, 43, 8)}
    <path fill="#111627" d="M-14-47h28L8-7l14 3v4H-2L-5-32-12-4l9 4h-22l6-8z"/>
    <path fill="#db8757" d="M-10-85v-26h18l6 17-9 1v12Z"/>
    <path fill="#151c34" d="M-13-90q-18-33 20-24l8 9-17-1-2 12Z"/>
    <path fill="#22405a" stroke="#111c32" stroke-width="2" d="M-15-88h20l10 51q-11 7-37 1Z"/>
    <path fill="#e98147" d="M-15-89l23 2 3 6-24-2-19 23-6-6z"/>
    <path d="M-4-78l12 25" stroke="#112232" stroke-width="16" stroke-linecap="round"/>
    <g transform="translate(8 -53)">
      <g data-arm="" transform="rotate(-11)">
        <path d="M0 0h37" stroke="#376584" stroke-width="15" stroke-linecap="round"/>
        <path d="M38 0h9" stroke="#ffba7a" stroke-width="10" stroke-linecap="round"/>
        <path d="M33-9V9" stroke="var(--secret)" stroke-width="8"/>
        <circle data-band="" cx="33" r="21" fill="url(#pulse)" opacity=".74"/>
        <circle cx="33" r="4" fill="#ecfff6"/>
      </g>
    </g>`;
}

function lift() {
  return `<rect x="-49" y="-116" width="98" height="117" fill="url(#edge)" stroke="#402425" stroke-width="3"/>
    <path d="M-42 0v-91h84V0Z" fill="url(#emerald)" stroke="#412521" stroke-width="4"/>
    <path d="M0 0v-90M-34 0v-84h24V0M34 0v-84H10V0" fill="none" stroke="var(--brass)" stroke-width="2"/>
    ${fan(-22, -36, 0.54)}${fan(22, -36, 0.54)}
    <path d="M-29-96a29 29 0 1 1 58 0Z" fill="#201e29" stroke="var(--brass)" stroke-width="3"/>
    ${repeat(9, (i) => `<path d="M0-121v5" stroke="var(--cream)" stroke-width="2" transform="rotate(${i * 19 - 76} 0 -97)"/>`)}
    <circle cy="-103" r="66" fill="url(#light)" opacity=".76"/><g transform="translate(0 -97)"><path data-dial="" fill="#ff8360" d="M-3 0L0-23 3 0Z"/></g>`;
}

export function corridor(small: boolean) {
  const [x, y, s] = small ? [13, 151, 0.59] : [66, 241, 0.96];
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M8-4h445l-22 15H-14Z" fill="#932335"/><path d="M2 0h443M-10 7h442" stroke="#ffcf6a" stroke-width="1.5"/>
    <g transform="translate(${small ? 110 : 146} 0)">${door(412)}</g>
    <g transform="translate(${small ? 316 : 410} 0)">${door(413)}</g>
    <g transform="translate(${small ? 212 : 306} 0)">${guest()}</g>
    <g transform="translate(${small ? 435 : 590} 0)">${lift()}</g>
    ${small ? '' : glass(9, -108, 44, 96) + glass(478, -108, 40, 96)}
  </g>`;
}

export function lobby(x: number, y: number, s: number, hookScale: number) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="58" cy="95" rx="97" ry="120" fill="url(#light)" opacity=".45"/>
    ${glass(12, 19, 88, 150)}
    <rect x="13" y="71" width="85" height="96" fill="url(#sky)"/>
    <path d="M15 139h16v-26h27v20h19V98h21v71H15Z" fill="var(--city)"/>
    <path d="M18 153h73M32 139h25" stroke="var(--window)" stroke-dasharray="5 6" stroke-width="6"/>
    <path d="M8 70h96v100H8Z" fill="none" stroke="url(#edge)" stroke-width="6"/>
    <path d="M9 169h99l-10 10H0Z" fill="url(#gold)"/>
    <path d="M13 72h76l-16 13H13Z" fill="#13202e"/>
    ${shadow(210, 132, 128, 40)}
    <g transform="translate(108 56)">
      <path d="M14-11h176v25H14Z" fill="url(#edge)"/><path d="M25-6h152" stroke="black" stroke-width="5"/>
      ${felt(184, 94, 8)}
      <text x="92" y="50" font-size="31" fill="#fff4de">Welcome</text>
    </g>
    <g transform="translate(300 119)">
      <ellipse cy="-28" rx="128" ry="99" fill="url(#light)" opacity=".87"/>
      <path d="M0 0v-50M-18 0h36" stroke="url(#gold)" stroke-width="6"/>
      <path d="M-15-40l6-22h18l6 22Z" fill="#fff3a2" stroke="var(--brass)" stroke-width="3"/>
    </g>
    <g transform="translate(394 78) scale(${hookScale})">${hooks(true)}</g>
    ${shadow(263, 187, 225, 21)}
    <path d="M91 144l29-18h352l-28 18z" fill="url(#chips)"/>
    <path d="M444 144l28-18v45l-28 17Z" fill="var(--burl)"/>
    <path d="M91 144h353v44H91Z" fill="url(#panel)" stroke="var(--brass)" stroke-width="2"/>
    <path d="M90 146h355M90 184h355" stroke="url(#gilt)" stroke-width="7"/>
    ${repeat(7, (i) => fan(116 + i * 50, 178, 0.75))}
  </g>`;
}

export function office(small: boolean) {
  return `${small ? glass(35, 295, 50, 58) + glass(101, 295, 50, 58) : ''}<g transform="translate(${small ? 182 : 548} ${small ? 279 : 258}) scale(${small ? 0.55 : 1})">
    <path d="M0 0v180" stroke="url(#gold)" stroke-width="12"/>
    <g transform="translate(49 65)">
      <ellipse rx="45" ry="54" fill="url(#pulse)" opacity=".43"/>
      <circle r="19" fill="none" stroke="url(#edge)" stroke-width="5"/>
      ${screw(0, -18, 7)}
      ${[-28, 0, 29]
        .map(
          (a) => `<g transform="rotate(${a})">
        <path fill="url(#gold)" stroke="#28191e" d="M-4 24v42H8v-6H3v-5h6v-6H3V24Z"/>
        <circle cy="23" r="8" fill="none" stroke="var(--secret)" stroke-width="5"/></g>`,
        )
        .join('')}
    </g>
    <g transform="translate(94 45)">
      ${shadow(45, 131, 73, 11)}
      <path d="M0 10l13-11h85l-12 11z" fill="#6bb39d"/>
      <path d="M86 10l12-11v116l-12 11Z" fill="#112f37"/>
      <rect y="10" width="86" height="118" fill="url(#emerald)" stroke="#161a24" stroke-width="4" rx="7"/>
      <rect x="8" y="20" width="67" height="96" rx="4" fill="none" stroke="url(#edge)" stroke-width="3"/>
      <circle cx="42" cy="63" r="22" fill="#17292b" stroke="url(#edge)" stroke-width="6"/>
      <circle cx="42" cy="63" r="16" fill="none" stroke="#ffc266" stroke-width="4" stroke-dasharray="2 4"/>
      ${screw(42, 63, 10)}
      <path d="M18 99h24" stroke="url(#gilt)" stroke-width="9"/>
    </g>
  </g>`;
}

export function crate(active: boolean) {
  return `${shadow(6, 4, 87, 14)}
    <path fill="#663521" d="M-62-75l20-16H82L62-75V0H-62Z"/>
    <path fill="#8e4922" d="M62-75l20-16v75L62 0Z"/>
    <path fill="url(#bone)" stroke="#66331e" stroke-width="2" d="M-62-75H62V0H-62Z"/>
    <path d="M-62-61H62M-62-14H62" stroke="#694027" opacity=".55"/>
    <path d="M-51-73v72M50-73v72" stroke="#a36733" stroke-width="9"/>
    <path d="M-34-24v-21l-5 5m5-5 5 5M-18-24v-21l-5 5m5-5 5 5M-40-20h30" stroke="#4f311e" stroke-width="3" fill="none"/>
    <g transform="translate(0 -91)"><g ${active ? 'data-lid="" transform="skewX(-30) scale(1 -1.7)"' : ''}>
      <path fill="#dda05c" stroke="#7d441f" d="M-42 0H82L62 16H-62Z"/>
      <path fill="#ab6432" d="M-62 16H62L82 0v7L62 24H-62Z"/>
      <path d="M-62 16H62L82 0" fill="none" stroke="#ffe099" stroke-width="2"/>
    </g></g>
    <path d="M10-74q10-21 17 9" fill="none" stroke="#693d1f" stroke-width="3"/>
    <rect x="-9" y="-71" width="70" height="71" rx="4" fill="url(#bone)" stroke="#93571e" stroke-width="2"/>
    <path d="M-1-68v66M54-68v66" stroke="url(#gold)" stroke-width="6"/>
    <path d="M8-48h36M8-39h26M8-30h29" stroke="#633c27" stroke-width="4" opacity=".7"/>`;
}
