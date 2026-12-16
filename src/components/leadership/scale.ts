import { balance, build, columns, high, low, pilot, support } from './balance';
import { beam, pan, pedestal } from './brass';
import { drawing, gradient, repeat } from './materials';
import { shadow, tray } from './objects';
import { calendar, shed } from './shed';

function sack(small: boolean, trial: boolean) {
  const outline = 'M-58 0C-98-15-59-105-22-130L-38-164Q-18-158-13-170L4-161 38-168 21-131C50-112 99-18 58 0Q0 8-58 0Z';
  const size = small ? (trial ? 0.64 : 0.58) : trial ? 0.84 : 1.04;
  return `<g transform="scale(${size})">
    ${shadow(0, 1, 96, 18)}
    <path d="${outline}" fill="url(#hessian)" stroke="#532a14" stroke-width="3"/>
    <path d="${outline}" fill="url(#weave)" opacity=".37"/>
    <path d="M-65-6l34-6-23 9M46-13L68-9 51-7M12-130L46-89 28-119M-13-130L-46-70-38-105M-16-166L-12-135-6-155" fill="#642c14" opacity=".54"/>
    <path d="M-23-139Q0-134 24-139M-24-131Q0-127 24-131Q63-147 36-156T24-131L58-107" stroke="#764013" stroke-width="6" fill="none"/>
    <path d="M-20-138Q0-134 23-139M-20-130Q0-126 23-131" fill="none" stroke="#ffed9f" stroke-width="2"/>
    <path d="M-61-78Q0-87 61-78L68-22Q0-14-68-22Z" fill="#ffebbd" stroke="#713b1d" stroke-dasharray="4 3" stroke-width="2"/>
    <text y="-42" font-size="${small ? 22 : 23}" fill="var(--pencil)">${trial ? 'Pilot · ' + pilot : 'Build · ' + build}</text>
  </g>`;
}

function disc(w: number, h: number, name = '', font = 18, vertical = false) {
  const x = w / 2;
  return `<path d="M-${x} -${h}H${x}V-3Q${x} 2 0 2T-${x}-3Z" fill="url(#pot)" stroke="#60251a" stroke-width="1.7"/>
    <ellipse cy="-${h}" rx="${x}" ry="3.8" fill="#d6764c" stroke="var(--fired)" stroke-width="2"/>
    <path d="M-${x - 2} -${h}q${x * 0.42} 5 ${x * 1.38} 3" fill="none" stroke="#ffd092" stroke-width="1.7"/>
    ${name ? `<g transform="translate(0 ${-h / 2 + 1}) rotate(${vertical ? -90 : 0})"><rect x="${-((vertical ? h : w) - 5) / 2}" y="${-font * 0.68}" width="${(vertical ? h : w) - 5}" height="${font * 1.36}" rx="4" fill="#f49b6b"/><text y="${font * 0.36}" font-size="${font}" fill="#301711">${name}</text></g>` : ''}`;
}

function weights(small: boolean, left: boolean) {
  const { pan, disc: height, foot, upperScale } = balance(small);
  const pitch = small ? 40 : 88;
  const x = left ? 0 : pan * 0.251;
  const width = left ? pitch - 1 : pitch * 1.72;
  const id = left ? 'single' : 'wide';
  const count = left ? columns.length : 1;
  return `<defs><g id="${id}">${disc(width, height)}</g></defs>
    <g transform="translate(${x} 0)"><g data-stack>
    ${left ? '' : `<g data-support>${disc(small ? 88 : pitch * 2, foot, `Support · ${support}`, small ? 13 : 22)}</g>`}
    ${repeat(high, (i) => {
      const base = left && !i ? 0 : foot + (i - (left ? 1 : 0)) * height;
      return `<g data-row transform="translate(0 ${-base})" visibility="${i < low ? 'visible' : 'hidden'}">
       ${repeat(
         count,
         (j) => `<g transform="translate(${left ? (j - 1.5) * pitch : 0} 0)">
        ${left && i === 0 ? disc(width, foot, columns[j], small ? 13 : 18, small) : `<use href="#${id}"/>`}
       </g>`,
       )}</g>`;
    })}
    <path data-fall visibility="hidden" d="${repeat(count, (j) => `M${left ? (j - 1.5) * pitch : 0} -5v-${small ? 15 : 25}m-7 10v7m15-13v8`)}"
      fill="none" stroke="#ffe1a2" stroke-width="2.5" stroke-linecap="round"/>
    <g transform="translate(0 ${-foot - (low - (left ? 1 : 0)) * height}) scale(1 ${upperScale})"><g data-range>
      ${repeat(
        count,
        (j) => `<g transform="translate(${left ? (j - 1.5) * pitch : 0} 0)">
        <path d="M-${width / 2} 0v-${(high - low) * height}q${width / 2} -7 ${width} 0V0" stroke="#fff2b5" stroke-width="2.5" stroke-dasharray="6 4" fill="#f992541c"/>
        <path d="${repeat((high - low) / 2 - 1, (k) => `M-${width / 2} -${(k + 1) * height * 2}q${width / 2} 4 ${width} 0`)}" stroke="#ffdfa8" stroke-width="1.6" stroke-dasharray="4 4" fill="none"/>
      </g>`,
      )}
    </g></g>
    ${
      left
        ? ''
        : `<g data-each transform="translate(0 ${-foot - height * 3})">
       <rect x="-${width * 0.5}" y="${small ? -15 : -14}" width="${width}" height="30" rx="4" fill="#ffe4ac" stroke="#832f19" stroke-width="1.5"/>
       <text fill="#331c12" font-size="${small ? 13 : 19}" y="${small ? -2 : 7}">${small ? '1 per<tspan x="0" dy="13">change</tspan>' : '1 per change'}</text>
     </g>`
    }
    </g></g>`;
}

function crate(small: boolean) {
  return `<g transform="scale(${small ? 0.715 : 1.12})">
    ${tray(191, true)}
    <path d="M-96-44H88V3H-96Z" fill="url(#plank)" stroke="#4b281d" stroke-width="3"/>
    <path d="M88 3L104-10V-56L88-44Z" fill="var(--knot)"/>
    <path d="M-96-44H88L104-56M-96-23H88M-96 1H88" stroke="#f2b974" stroke-width="3" fill="none"/>
    <path d="M-88-44V2M80-44V2" stroke="url(#bar)" stroke-width="10"/>
    <rect x="-96" y="-46" width="184" height="50" fill="url(#stock)"/>
    <path d="M-97-44H89M-97 3H89" stroke="#985027" stroke-width="3"/>
    <path d="M-93-46V5M84-46V5" stroke="url(#bar)" stroke-width="10"/>
    <path d="M-93-40v36M84-40v36" stroke="#42271c" stroke-dasharray="3 28" stroke-width="4"/>
    <text x="-4" y="-23" font-size="18" fill="var(--pencil)">38 replacements</text><text x="-4" y="-5" font-size="18" fill="var(--pencil)">Not in days</text>
  </g>`;
}

function review(small: boolean) {
  return `<g transform="translate(0 ${small ? 51 : 0}) scale(${small ? 0.65 : 1})">
    <path d="M0 41L0 ${small ? -79 : 0}" stroke="#41220e" stroke-width="6" fill="none"/>
    <path d="M0 41L0 ${small ? -79 : 0}" stroke="#ffc363" stroke-width="3" fill="none"/>
    <path d="M-93 42L-64 27H66L93 43V128H-93Z" fill="url(#stock)" stroke="#874219" stroke-width="3"/>
    <path d="M-93 42L-64 27H66L93 43V128H-93Z" fill="url(#fibres)"/>
    <circle cy="41" r="7" stroke="url(#bar)" stroke-width="4" fill="#3f2218"/>
    <path d="M0 22V41" stroke="#d89043" stroke-width="4"/>
    <g fill="var(--pencil)">
      <text y="76" font-size="21">Review after</text>
      <text y="107" font-size="28">4 changes</text>
    </g>
  </g>`;
}

export function scale(small: boolean) {
  const { cx, cy, arm, rod, pan: width, crateX, floor, tagX, foot, disc } = balance(small);
  return drawing(
    small ? 'scale-p' : 'scale-w',
    `
    <defs>
      ${gradient('hessian', ['#7d401d', 'var(--hemp)', '#ffdb86', 'var(--hemp)', '#6a3117'])}
      <pattern id="weave" width="6" height="6" patternUnits="userSpaceOnUse">
        <path d="M0 0H6M1 1V6" stroke="#743f1f" stroke-width="2"/>
        <path d="M3 0V6M0 3H6" stroke="#ffecb3" stroke-width="1.5"/>
      </pattern>
    </defs>
    ${shed(small)}
    ${calendar(small)}
    ${pedestal(small)}
    <g data-left transform="translate(${cx - arm} ${cy - rod})">
      ${pan(small, true)}
      ${weights(small, true)}
    </g>
    <g data-right transform="translate(${cx + arm} ${cy - rod})">
      ${pan(small, false)}
      <g transform="translate(-${width * 0.264} 0)"><g data-build>${sack(small, false)}</g></g>
      ${weights(small, false)}

    </g>
    ${beam(small)}
    <g transform="translate(${cx + tagX} ${cy})">
      <g data-lock><path d="M0 -7L19 -25L33 -12L0 10Z" fill="url(#lip)" stroke="#662f12" stroke-width="2"/><ellipse cx="24" cy="-19" rx="13" ry="12" fill="url(#cast)" stroke="#ffe794" stroke-width="3"/>
        <circle r="11" fill="url(#bar)" stroke="#632b0f" stroke-width="3"/><circle r="4" fill="#311f14"/></g>
      <g data-review transform="rotate(${small ? 9 : -6})">${review(small)}</g>
    </g>
    <g transform="translate(${small ? 328 : 978} ${floor - 1})"><g data-pilot>${sack(small, true)}</g></g>
    <g transform="translate(${crateX} ${floor})">${shadow(0, 0, small ? 101 : 149, 22)}</g>
    <path data-route="crate" d="M${crateX} ${floor}Q${crateX - (small ? 14 : 50)} ${cy - rod - 70} ${cx - arm} ${cy - rod - foot - 11 * disc - 5}" fill="none"/>
    <g data-crate transform="translate(${crateX} ${floor})">${crate(small)}</g>
  `,
  );
}
