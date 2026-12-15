import { repeat } from './materials';
import { lock, panel, signal } from './hardware';
import { fan, shadow } from './objects';

function entrance(fake: boolean) {
  return `${shadow(0, 170, 223, 37)}
    <path d="M-188 169V-152H-136V-189H136V-152H188V169Z" fill="url(#panel)" stroke="url(#edge)" stroke-width="6"/>
    <path d="M-175-93H171V168H-175Z" fill="${fake ? 'url(#amber)' : 'url(#emerald)'}"/>
    <rect x="-180" y="-158" width="360" height="59" rx="5" fill="#0c192a" stroke="url(#gold)" stroke-width="4"/>
    ${fan(0, -161, 0.82)}
    <g font-size="23"><text class="code" y="-120" fill="${fake ? '#ffce73' : '#bcfff0'}">${fake ? 'kestrel-hotels.example' : 'kestrel.example'}</text></g>
    <path d="M-94-83H67V165H-94Z" fill="url(#window)"/>
    <path d="M-95 165L0 60l68 83v22Z" fill="#982b38"/>
    <g transform="translate(-17 157)">
      <path d="M-18 0l-8-93q22-20 49 0L15 0Z" fill="#152438"/>
      <circle cy="-111" r="19" fill="#152438"/>
    </g>
    <g transform="translate(-94 -82)"><g ${fake ? '' : 'data-open=""'}>${panel(160, 246)}</g></g>
    <g transform="translate(117 29) scale(.79)">${lock()}
      <g transform="translate(0 -30)" data-${fake ? 'wrong' : 'right'}="">${signal(!fake)}</g>
    </g>
    <path d="M-211 168h422l-14 18h-420Z" fill="url(#gilt)"/>
    ${repeat(2, (i) => `<path d="M-166 ${-81 + i * 223}h57" stroke="url(#gold)" stroke-width="11"/>`)}
    <path d="M-138-72V128" stroke="url(#gold)" stroke-width="25"/>
    <g transform="translate(-138 6)">${fan(0, 16, 0.77)}</g>`;
}

export function impostor(small: boolean) {
  const [w, h, k] = small ? [370, 596, 0.68] : [1020, 550, 1.06];
  const left = small ? 184 : 256,
    right = small ? 184 : 759,
    top = small ? 137 : 237,
    bottom = small ? 395 : 237;
  return `<rect width="${w}" height="${h}" fill="url(#sky)"/>
    <rect y="${small ? 234 : 377}" width="${w}" height="280" fill="var(--outer)"/>
    <rect width="${w}" height="${h}" fill="url(#depth)"/>
    <g transform="translate(${left} ${top}) scale(${k})">${entrance(true)}</g>
    <g transform="translate(${right} ${bottom}) scale(${k})">${entrance(false)}</g>
    <path data-relay="" d="M${small ? '260 134C350 148 346 414 263 408' : '381 244Q644 465 881 238'}" fill="none"/>
    <g data-code=""><g transform="scale(${small ? 0.77 : 1.06})">
      <rect x="-67" y="-38" width="134" height="76" rx="5" stroke="var(--rim)" stroke-width="3" fill="url(#amber)"/>
      <text y="-7" font-size="24" fill="#371423">••••••</text>
      <text y="21" font-size="26" fill="#371423">639 201</text>
    </g></g>
    <path data-offer="" fill="none" d="M${small ? '89 176L180 148' : '180 311L255 239'}"/>
    <g data-key=""><g transform="scale(${small ? 0.75 : 1.21})">
      <path d="M-33-9H70V9H61V22H45V10H30V20H16V9H-33Z" fill="url(#gilt)" stroke="#673316" stroke-width="3"/>
      <circle cx="-49" r="31" fill="url(#gold)" stroke="#593412" stroke-width="3"/>
      <circle cx="-49" r="22" fill="url(#emerald)"/>${fan(-49, 10, 0.53)}
    </g></g>
    <rect x="0" y="${h - 51}" width="${w}" height="51" fill="#102237"/>
    <text x="${w / 2}" y="${h - 19}" font-size="${small ? 19 : 30}" fill="#fff0c0" data-result="">Passkey unavailable here</text>`;
}
