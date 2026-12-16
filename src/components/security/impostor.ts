import { guest } from './rooms';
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
    ${
      fake
        ? ''
        : `<g data-intruder="" opacity="0" transform="translate(-20 153) scale(1.4)">
      <path d="M-25 0V-61Q0-91 25-61V0Z" fill="#202037"/>
      <circle cy="-88" r="23" fill="#19172d"/><path d="M-24-90H24" stroke="#ff5353" stroke-width="8"/>
      ${signal(false)}</g>
      <g data-real="" transform="translate(-24 156) scale(1.44)">${guest().replace('data-arm', 'data-sleeve')}</g>`
    }
    <g transform="translate(-94 -82)"><g ${fake ? '' : 'data-open="" transform="skewY(-14) scale(.12 1)"'}>${panel(160, 246)}</g></g>
    <g transform="translate(117 29) scale(.79)">${lock()}
      <g transform="translate(0 -30)" data-${fake ? 'wrong' : 'right'}="">${signal(!fake)}</g>
    </g>
    <path d="M-211 168h422l-14 18h-420Z" fill="url(#gilt)"/>
    ${repeat(2, (i) => `<path d="M-166 ${-81 + i * 223}h57" stroke="url(#gold)" stroke-width="11"/>`)}
    <path d="M-138-72V128" stroke="url(#gold)" stroke-width="25"/>
    <g transform="translate(-138 6)">${fan(0, 16, 0.77)}</g>`;
}

export function impostor(small: boolean) {
  const [w, h, k] = small ? [370, 596, 0.72] : [1020, 550, 1.06];
  const left = small ? 184 : 256,
    right = small ? 184 : 759,
    top = small ? 142 : 225,
    bottom = small ? 435 : 225;
  return `<rect width="${w}" height="${h}" fill="url(#sky)"/>
    <rect y="${small ? 234 : 377}" width="${w}" height="280" fill="var(--outer)"/>
    <rect width="${w}" height="${h}" fill="url(#depth)"/>
    <g transform="translate(${left} ${top}) scale(${k})">${entrance(true)}</g>
    <g transform="translate(${right} ${bottom}) scale(${k})">${entrance(false)}</g>
    <g transform="translate(${left} ${top}) scale(${k})">
      <g data-typing="" opacity="0">
        <g transform="translate(-140 176) scale(1.6)">${guest().replace('data-arm', 'data-sleeve')}</g>
        <path d="M-76 103H97V183H-76Z" fill="url(#panel)" stroke="url(#gold)" stroke-width="5"/>
        <rect x="-62" y="15" width="142" height="88" rx="9" fill="var(--personal)" stroke="url(#gold)" stroke-width="4"/>
        <g data-typed="" fill="white"><text x="9" y="52" font-size="28">••••••</text><text x="9" y="84" font-size="26">639 201</text></g>
      </g>
      <g data-result="">
        <path d="M117 101V168H-24V135" fill="none" stroke="url(#gold)" stroke-width="6"/>
        <rect x="-112" y="121" width="239" height="56" rx="8" fill="#142339" stroke="url(#gold)" stroke-width="4"/>
        <text x="7" y="157" font-size="24" fill="#ffdc97">No passkey here</text>
      </g>
    </g>
    <path data-relay="" d="M${small ? '191 185Q312 197 312 244V377Q312 411 264 429' : '266 288C401 562 837 541 878 240'}" fill="none"/>
    <g data-code="" opacity="0"><g transform="scale(${small ? 0.73 : 1.22})">
      <rect x="-67" y="-38" width="134" height="76" rx="5" stroke="var(--rim)" stroke-width="3" fill="url(#amber)"/>
      <text y="-7" font-size="24" fill="#371423">••••••</text>
      <text y="21" font-size="26" fill="#371423">639 201</text>
    </g></g>
    <path data-offer="" fill="none" d="M${small ? '72 472L227 441' : '595 345L804 247'}"/>
    <g data-key="" opacity="0"><g transform="scale(${small ? 0.75 : 1.21})">
      <path d="M-33-9H70V9H61V22H45V10H30V20H16V9H-33Z" fill="url(#gilt)" stroke="#673316" stroke-width="3"/>
      <circle cx="-49" r="31" fill="url(#gold)" stroke="#593412" stroke-width="3"/>
      <circle cx="-49" r="22" fill="url(#emerald)"/>${fan(-49, 10, 0.53)}
    </g></g>`;
}
