import { drawing } from './materials';
import { beam, hall, lever, plate, plinth, repeat, stud } from './objects';

// Twelve miniature paintings stay on the wall. The other twelve turn edge-on.
function wall(small: boolean) {
  return repeat(24, i => {
    const row = Math.floor(i/12), col = i%12;
    const x = small ? 31+28*col : 125+68*(col%3)+row*654;
    const y = small ? 32+36*row : 94+69*Math.floor(col/3);
    const paint = ['#ac402d','#156263','#364d71','#8a3c52'][i%4];
    const turns = (i+row)%2 === 0;
    return `<g transform="translate(${x} ${y}) scale(${small?.47:1})">
      <rect x="-25" y="-29" width="50" height="60" rx="4" fill="var(--recess)" opacity=".72"/>
      <g ${turns?'data-card transform="scale(0 1)"':''}>
        <rect x="-24" y="-29" width="48" height="58" rx="2" fill="url(#gilt)" stroke="#382114" stroke-width="2"/>
        <rect x="-20" y="-25" width="40" height="50" fill="var(--ivory)" stroke="#9e5928"/>
        <rect x="-16" y="-21" width="32" height="32" fill="${paint}"/>
        <circle cx="${i%3*7-7}" cy="-10" r="6" fill="#ffe58d"/>
        <path d="M-16 0l${i%4*3+5}-9L16 6V11H-16Z" fill="#67af9a"/>
        <path d="M-16 9L6-3L16 3V11H-16Z" fill="#102c38"/>
        <path d="M-12 16h24m-19 4H7" stroke="#88603f" stroke-width="2"/>
      </g>
    </g>`;
  });
}

function glass(w: number, h: number) {
  return `<g transform="translate(${-w/2} ${-h})">
    <path d="M0 0L23-11H${w+23}V${h-11}l-23 11V0Z" fill="url(#pane)" stroke="#c8fbff" stroke-opacity=".75"/>
    <rect width="${w}" height="${h}" fill="url(#pane)"/>
    <rect width="${w}" height="${h}" fill="url(#depth)" stroke="#c8fbff" stroke-width="2"/>
    <path d="M3 ${h*.47}L${w*.31} 3H${w*.45}L3 ${h*.67}ZM3 ${h*.73}L${w*.5} 3H${w*.54}L3 ${h*.79}Z" fill="#edffff" opacity=".2"/>
    <path d="M${w-5} ${h*.28}L${w*.56} ${h-3}H${w*.79}L${w-5} ${h*.62}Z" fill="#f4ffff" opacity=".1"/>
    ${[0,w].map(x=>`<rect x="${x-4}" y="-3" width="8" height="${h+4}" fill="url(#metal)"/>
      <circle cx="${x}" cy="-4" r="8" fill="url(#knob)"/>`).join('')}
    <path d="M0 0H${w}l23-11" stroke="url(#plate)" stroke-width="5" fill="none"/>
    <path d="M6 4H${w-7}M9 9v${h*.46}" fill="none" stroke="#fff" stroke-width="2"/>
  </g>`;
}

function inscription(w: number, h: number, small: boolean) {
  const left = -w/2+21, x = left+(small?65:93), line = h/3;
  const rows = (values: string[], attrs: string, code = false) =>
    `<g ${attrs} class="${code?'code':'inscription'} engraved" font-size="${code?(small?15:20):(small?18:24)}">
    ${values.map((v,i)=>`<text x="${code?left:x}" y="${line*(i+.5)}" dy=".35em" ${i===2 && attrs==='data-native'?'data-state':''}>${v}</text>`).join('')}</g>`;
  return `${plate(-w/2,0,w,h)}
    <path d="M${left} ${line}h${w-42}M${left} ${line*2}h${w-42}" stroke="#60330c" opacity=".48"/>
    <defs><clipPath id="letters"><rect data-letters x="${-w/2}" width="${w}" height="${h}"/></clipPath></defs>
    <g clip-path="url(#letters)">
      <g data-fields class="inscription engraved" font-size="${small?14:18}" opacity=".8">
        ${['Name','Role','State'].map((v,i)=>`<text x="${left}" y="${line*(i+.5)}" dy=".35em">${v}</text>`).join('')}
      </g>
      ${rows(['—','generic','—'],'data-plain opacity="0"')}
      ${rows(['role="button"','tabindex="0"','aria-pressed="true"'],'data-aria opacity="0"',true)}
      ${rows(['Step-free only','Toggle button','Pressed'],'data-native')}
      <path data-sweep d="M-20 0H9L-9 ${h}H-38Z" fill="#fff" opacity="0"/>
    </g>
    <g data-cloth opacity="0">
      <path d="M${-w/2-7} -9h${w+14}v${h+19}Q${w*.32} ${h+5} ${w*.16} ${h+15}T0 ${h+13}Q${-w*.23} ${h} ${-w/2-7} ${h+14}Z" fill="url(#velvet)" stroke="#480d24" stroke-width="2"/>
      <path d="M${-w/2-7} ${h+6}Q${-w*.23} ${h-8} 0 ${h+5}T${w*.16} ${h+7}Q${w*.32} ${h-3} ${w/2+7} ${h+2}" stroke="url(#plate)" stroke-width="3" fill="none"/>
      <path d="M${-w/2-6} -6h${w+12}" stroke="#ffc1ac" stroke-width="3" opacity=".48"/>
    </g>`;
}

function key(x: number, y: number, label: string, scale: number) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <ellipse cy="31" rx="75" ry="15" fill="url(#shadow)"/>
    <rect x="-58" y="-15" width="116" height="51" rx="9" fill="#181321"/>
    <g data-key="${label}">
      <path d="M-55 23V-7L-48-23H48L55-7V23Q55 30 48 30H-48Q-55 30-55 23" fill="url(#metal)"/>
      <rect x="-49" y="-25" width="98" height="44" rx="7" fill="#162636" stroke="url(#plate)" stroke-width="3"/>
      <rect x="-43" y="-20" width="86" height="33" rx="5" fill="url(#pane)"/>
      <text class="inscription" text-anchor="middle" font-size="19" y="4" fill="#fff9e2">${label}</text>
    </g>
  </g>`;
}

export function cabinet(small: boolean) {
  const [w,h,cx,base] = small ? [370,550,214,287] : [1040,570,520,292];
  const [pw,ph] = small ? [244,114] : [330,136];
  const [ax,ay,bx,by] = small ? [32,169,32,449] : [188,502,852,502];
  const [tx,ty] = small ? [32,309] : [520,504];
  const s = small ? .83 : 1.19;
  return drawing(small?'case-p':'case-l', `
    ${hall(w,h,small?391:358,small?10:38)}
    ${wall(small)}
    <g transform="translate(${cx} ${base})">
      <ellipse cy="-92" rx="${pw*.58}" ry="146" fill="url(#shadow)"/>
      ${plinth(0,0,pw+20,ph+47)}
      <g transform="translate(0 -${small?40:49}) scale(${s})">${lever()}</g>
      ${glass(pw-28,small?174:247)}
      ${plate(-pw*.44,small?-45:-54,pw*.88,small?39:47)}
      <text class="inscription engraved" font-size="${small?17:22}" text-anchor="middle" y="${small?-20:-23}">Step-free only · <tspan data-on>On</tspan></text>
      <g transform="translate(0 23)">${inscription(pw,ph,small)}</g>
    </g>
    ${plate(small?6:108,small?89:431,small?122:160,40,'Search rooms',small?13:18)}
    ${plate(small?6:772,small?479:431,small?122:160,40,'Clock Room',small?13:18)}
    <path data-walk d="M${ax} ${ay}L${tx} ${ty}L${bx} ${by}" stroke="var(--rim)" stroke-opacity=".68" stroke-width="2" stroke-dasharray="3 6" fill="none"/>
    ${stud(ax,ay)}${stud(tx,ty)}${stud(bx,by)}
    ${beam(small?-20:20,h+20,small?70:117)}
    <g data-focus fill="none" stroke="var(--halo)" stroke-width="3">
      <rect x="${cx-pw*.44-5}" y="${base-(small?50:59)}" width="${pw*.88+10}" height="${small?49:57}" rx="9"/>
      <path d="${small?'M32 309Q36 264 99 262':'M520 504V470'}" stroke-dasharray="3 6"/>
    </g>
    <g data-tab opacity="0">${key(small?52:263,small?229:382,'Tab',small?.71:.94)}</g>
    <g data-keys>${key(small?183:801,small?500:382,'Space',small?.78:1)}
      <g data-enter>${key(small?291:932,small?500:382,'Enter',small?.78:1)}</g>
    </g>
  `);
}
