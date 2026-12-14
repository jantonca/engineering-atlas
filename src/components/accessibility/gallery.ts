import { drawing } from './materials';
import { hall, beam, plate, plinth, post, stud, lever, repeat } from './objects';
import { bird, box, orrery } from './exhibits';
import { ribbon, wand } from './audioGuide';

function plan(x: number, y: number, scale: number) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <rect x="5" y="6" width="125" height="103" fill="var(--shade)"/>
    <rect width="125" height="103" fill="url(#gilt)" stroke="#4b291b" stroke-width="3"/>
    <rect x="8" y="8" width="109" height="87" fill="#302d2c" stroke="var(--rim)" stroke-width="2"/>
    <rect x="13" y="13" width="99" height="77" fill="#ead4a0"/>
    <path d="M23 26H60V20H80V47H100V79H55V69H23ZM23 48H55V26M55 48H80M64 48V79M36 48V70M81 60H100" fill="#528b89" fill-opacity=".55" stroke="#574f3d" stroke-width="3"/>
    <path d="M32 35H67V56H74V69H88" fill="none" stroke="#981e21" stroke-width="3" stroke-dasharray="4 3"/>
    <path d="M97 16l3 10 9 3-9 2-3 10-3-10-9-2 9-3Z" fill="#474032"/>
  </g>`;
}

function portal(x: number, y: number, scale: number) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M-139 100V-153A139 139 0 0 1 139-153V100" fill="var(--recess)" stroke="url(#gilt)" stroke-width="11"/>
    <path d="M-127 100V-153A127 127 0 0 1 127-153V100" fill="var(--panel)" stroke="var(--sky)" stroke-width="2"/>
    <ellipse cy="-125" rx="134" ry="167" fill="url(#skylight)" opacity=".5"/>
    ${repeat(17,i=>`<path transform="rotate(${i*10-80} 0 -153)" d="M0-297v10" stroke="#522e22" stroke-width="2"/>`)}
  </g>`;
}

function doors(x: number, y: number, scale: number) {
  return `<g data-doors transform="translate(${x} ${y}) scale(${scale})" opacity="0">
    ${[-1,1].map(side=>`<g transform="translate(${side*134} 0) scale(${-side} 1)">
      <g data-hinge>
        <path d="M0 95V-153A134 134 0 0 1 134-287V95Z" fill="url(#pane)" stroke="url(#metal)" stroke-width="7"/>
        <path d="M6 89V-153A126 126 0 0 1 128-280V89Z" fill="url(#depth)" stroke="#cffff7" stroke-opacity=".6"/>
        <path data-glint d="M10-91L124-225V-172L10-38ZM10-26L124-160V-145L10-11Z" fill="#faffff" opacity=".24"/>
        <path d="M0 61H134M0-155H134" stroke="url(#metal)" stroke-width="5"/>
        <rect x="103" y="-107" width="13" height="54" rx="6" fill="url(#metal)"/>
      </g>
    </g>`).join('')}
  </g>`;
}

export function gallery(small: boolean) {
  const [w,h,floor] = small ? [370,420,198] : [840,720,363];
  const [a,b,c] = small ? [65,193,306] : [156,423,681];
  const [ay,by,cy] = small ? [192,143,234] : [362,334,364];
  const [sx,sy] = [a, ay+(small?34:54)];
  const [mx,my] = [b, by+(small?32:54)];
  const [lx,ly] = small ? [172,298] : [316,544];
  const [wx,wy] = small ? [304,329] : [740,514];
  const [rx,ry] = small ? [80,239] : [163,453];
  const scale = small ? .43 : 1;
  const label = small ? 13 : 19, ph = small ? 38 : 50;
  const sw = small ? 119 : 180, mw = small ? 148 : 216;
  const studs = small ? [[37,268],[85,295],[220,275],[205,230]]
    : [[82,526],[166,535],[378,507],[390,531],[427,471]];
  const s1 = (small ? 'M0 376Q12 287 ' : 'M0 695Q44 563 ') + studs[0].join(' ');
  const s2 = studs.slice(1).map(([x,y]) => `L${x} ${y}`).join('');
  const exit = small ? 'M193 143Q99 78 234 -51' : 'M423 334Q178 197 476 -70';
  return drawing(small?'hall-p':'hall-l', `
    ${hall(w,h,floor,small?24:49)}
    ${portal(b,by,scale)}
    ${plan(96,small?28:55,small?.41:.63)}
    <g transform="translate(${small?324:797} ${small?96:230}) scale(${small?.52:1.18})">
      ${post(-52,0,136)}${post(-11,0,140)}
      ${repeat(4,i=>`<path d="M-54 0q${i*12} ${49+i*31} 46 0" fill="none" stroke="url(#velvet)" stroke-width="9"/>`)}
    </g>
    ${plinth(b,by,mw+12,small?65:114)}
    <path data-exit d="${exit}" fill="none"/>
    <g data-exhibit transform="translate(${b} -100)"><g transform="scale(${scale})">${bird()}</g></g>
    <g data-map-tag opacity="0">${plate(b-mw/2,my-ph/2,mw,ph,'Remove Map Room',label)}</g>
    ${plinth(a,ay,sw+10,small?67:116)}
    <g transform="translate(${a} ${ay}) scale(${small?.43:.93})">${orrery()}</g>
    ${plate(sx-sw/2,sy-ph/2,sw,ph,'Search rooms',label)}
    ${plinth(c,cy,sw+4,small?65:114)}
    <g transform="translate(${c} ${cy}) scale(${small?.40:.88})">${box()}</g>
    ${plate(c-sw/2,cy+(small?13:22),sw,ph,'Music box',label)}
    <g transform="translate(${lx} ${ly})"><g transform="scale(${small?.38:.58})">${lever(false)}</g>
      ${plate(-sw/2,2,sw,ph,'Step-free only',label)}</g>
    ${studs.map(([x,y]) => stud(x,y)).join('')}
    <path data-search d="${s1}L${sx} ${sy}" fill="none"/>
    <path data-skip d="M${sx} ${sy}${s2}L${mx} ${my}" fill="none"/>
    <path data-lost d="M${mx} ${my}q-57 -52 -12 -83t27 29t-17 -17" fill="none"/>
    <rect data-dim width="${w}" height="${h}" fill="#04101f" opacity="0"/>
    ${doors(b,by,scale)}
    <g data-barrier opacity="0" transform="translate(${w/2} ${ry}) scale(${small?.49:1})">
      ${post(-316,0,105)}${post(316,0,105)}
      <g data-rope fill="none" stroke-linecap="round">
        <path stroke="#3d0c22" stroke-width="16"/>
        <path stroke="url(#velvet)" stroke-width="13"/>
        <path stroke="#ff9a88" stroke-opacity=".6" stroke-width="2" transform="translate(0 -4)"/>
      </g>
    </g>
    ${beam(-10,h-32,rx)}
    <g data-dust transform="translate(${b} ${by-55})" fill="#fff5c5">${repeat(21,i=>`<circle cx="${(i*37%127)-64}" cy="${i*29%98-49}" r="${.65+i%3*.35}"/>`)}</g>
    ${wand(wx,wy,small?.45:1)}
    ${ribbon(wx-(small?9:19),wy,small?256:545,small)}
  `);
}
