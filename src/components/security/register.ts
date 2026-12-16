import { band, lock, panel, signal } from './hardware';
import { shadow, fan } from './objects';

function checkpoints(small: boolean) {
  return ['Booking API', 'Invoice PDF', 'Data export', 'Support tool'].map((label, i) => {
    const x = small ? 20 + (i % 2) * 177 : 36 + i * 245;
    const y = small ? 108 + Math.floor(i / 2) * 230 : 164;
    const k = small ? 0.74 : 1.11;
    return { x, y, k, label, tx: x + 117 * k, ty: y + 179 * k };
  });
}

export function checkpoint(small: boolean) {
  const [w, h] = small ? [370, 596] : [1020, 550];
  const doors = checkpoints(small);
  const last = doors[doors.length - 1];
  return `<rect width="${w}" height="${h}" fill="url(#panel)"/>
    <rect width="${w}" height="${h}" fill="url(#depth)"/>
    <path d="M0 ${h - 75}h${w}v75H0Z" fill="url(#chips)"/>
    <path d="M0 ${h - 60}h${w}v55H0Z" fill="#862a3d" stroke="#f3b958" stroke-width="4"/>
    ${doors
      .map(({ x, y, k }, i) => {
        const end = x + k * 117,
          edge = x + k * 206;
        const d = `M${w / 2 + (i - 1.5) * 48} ${small ? 48 : 86}V${(small ? 69 : 115) + (i % 2) * 11}H${edge}V${y + k * 133}H${end}`;
        return `<path d="${d}" fill="none" stroke="#34181c" stroke-width="12"/><path d="${d}" fill="none" stroke="url(#gold)" stroke-width="7"/>`;
      })
      .join('')}
    <g transform="translate(${w / 2} ${small ? 37 : 67})">
      <path d="M-163-30H161V26H-163Z" fill="url(#gold)" stroke="var(--rim)" stroke-width="3"/>
      <rect x="-118" y="-24" width="236" height="46" rx="12" fill="url(#emerald)" stroke="url(#gold)" stroke-width="4"/>
      <text font-size="22" fill="white" y="7">One access policy</text>
      ${fan(-144, 11, 0.62)}${fan(144, 11, 0.62)}
    </g>
    ${doors
      .map(
        ({ x, y, k, label }, i) => `<g transform="translate(${x} ${y}) scale(${k})">
      ${shadow(85, 256, 126, 30)}
      <path d="M-9 265V-13H186V266Z" fill="url(#edge)" stroke="#3c161a" stroke-width="5"/>
      ${panel(175, 254)}
      <rect x="8" y="28" width="159" height="48" rx="3" fill="#102936" stroke="url(#gold)" stroke-width="4"/>
      <text y="60" font-size="21" x="87" fill="white">${label}</text>
      <path d="M206 133H117" stroke="url(#gold)" stroke-width="9"/>
      <g transform="translate(117 150) scale(.57)">${lock()}</g>
      <g transform="translate(117 132)"><g data-red${i}="">${signal(false)}</g></g>
      <path d="M-14 254h208l-12 14H-25Z" fill="url(#gilt)"/>
    </g>`,
      )
      .join('')}
    ${doors
      .map(({ tx, ty }, i) => {
        const from = i === 0 ? `${tx - 79} ${ty + 50}` : `${doors[i - 1].tx} ${doors[i - 1].ty}`;
        const curve =
          i === 0 ? 'L' : small && i === 2 ? 'C303 348 179 454' : `Q${tx - (small ? 87 : 123)} ${ty + 98}`;
        return `<path data-test${i}="" d="M${from}${curve} ${tx} ${ty}" fill="none"/>`;
      })
      .join('')}
    <g data-testband="" transform="translate(${last.tx} ${last.ty})"><g transform="scale(${small ? 0.62 : 1})">${band()}</g></g>`;
}
