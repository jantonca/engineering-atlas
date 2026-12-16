import { drawing, repeat } from './materials';
import { glass, screw } from './objects';
import { signal } from './hardware';
import { drawer, packet, report, slip, cabinet, box, shredder } from './mailObjects';

function street(w: number, h: number, streetY: number) {
  return `<rect width="${w}" height="${h}" fill="url(#panel)"/>
   <rect y="${streetY}" width="${w}" height="250" fill="url(#sky)"/>
   ${repeat(
     12,
     (i) => `<g transform="translate(${(i * w) / 12} ${streetY + 36 + ((i * 53) % 84)})">
      <rect width="${w / 12 + 1}" height="202" fill="var(--city)"/>
      <path d="M6 11h${w / 12 - 10}m0 15H6m0 15h${w / 12 - 10}" stroke="var(--window)" stroke-dasharray="7 9" stroke-width="6"/>
   </g>`,
   )}
   <rect y="${h - 62}" width="${w}" height="68" fill="url(#chips)"/>
   <path d="M0 ${streetY - 12}l${w} .01" stroke="url(#gilt)" stroke-width="24"/>
   <path d="M0 ${streetY - 27}H${w}" stroke="url(#gold)" stroke-width="6"/>
   <rect width="${w}" height="${h}" fill="url(#depth)"/>`;
}

function tube(x: number, y: number, junction: number, xs: number[], bottom: number, small: boolean) {
  const d = `M${x} ${y}V${junction - 35}Q${x} ${junction} ${x - 35} ${junction}H${xs[0]}`;
  const width = small ? 45 : 70;
  const pipe = (path: string) => `<g fill="none">
   <path d="${path}" stroke="#54291c" stroke-width="${width + 5}"/>
   <path d="${path}" stroke="url(#edge)" stroke-width="${width}"/>
   <path d="${path}" stroke="#113449" stroke-width="${width * 0.61}"/>
   <path d="${path}" stroke="#89d7cf" stroke-width="3" opacity=".55" transform="translate(-6 -6)"/>
 </g>`;
  return `${xs.map((t) => pipe(`M${t - 0.01} ${junction - 1}L${t} ${bottom}`)).join('')}
   ${pipe(d)}
   ${xs
     .map(
       (t) => `<g transform="translate(${t} ${junction})">
    <circle r="${width * 0.6}" fill="url(#gold)" stroke="#57251e" stroke-width="2"/>
    <circle r="${width * 0.45}" fill="#113449" stroke="url(#edge)" stroke-width="4"/>
    <path d="M-8-4L0 5L8-4" stroke="#ffda8e" stroke-width="4" fill="none"/>
   </g>`,
     )
     .join('')}
   <g transform="translate(${x} ${y}) scale(${small ? 0.72 : 1.33})">
     <path d="M-58-32L-39-48H65V22L54 36H-58Z" fill="var(--bronze)"/>
     <rect x="-60" y="-36" width="118" height="71" rx="14" fill="url(#gilt)" stroke="url(#gold)" stroke-width="4"/>
     <rect x="-46" y="-15" width="89" height="30" rx="8" fill="#121b28" stroke="url(#edge)" stroke-width="3"/>
     ${screw(-48, 24, 5)}${screw(46, 24, 5)}
   </g>`;
}

export function mail(small: boolean) {
  const [w, h] = small ? [370, 596] : [1020, 550];
  const [mx, my] = small ? [315, 279] : [891, 113];
  const [sx, sy, k] = small ? [273, 128, 0.715] : [517, 165, 0.99];
  const [fx, fy] = small ? [272, 84] : [520, 108];
  const [junction, by, bk] = small ? [375, 508, 0.79] : [307, 443, 1.02];
  const boxes = small ? [61, 182, 302] : [380, 607, 822];
  return drawing(
    small ? 'mp' : 'ml',
    `
    ${street(w, h, small ? 339 : 304)}
    ${small ? glass(185, 9, 170, 218) : glass(341, 22, 372, 232) + glass(761, 20, 225, 238)}
    <g transform="translate(${small ? '89 15' : '157 19'}) scale(${small ? 0.743 : 1.05})">
      ${drawer()}
      <g data-hold="">
       <path d="M-84 255H84" stroke="#ad1e36" stroke-width="3"/>
       <g transform="translate(72 239) scale(.77)">${signal(false)}</g>
      </g>
    </g>
    ${
      small
        ? ''
        : [87, 952]
            .map(
              (x) => `<g transform="translate(${x} 421)">
      <ellipse rx="60" ry="15" cy="99" fill="url(#pool)"/>
      <path d="M-13 98L-7 4H7L13 98Z" fill="url(#gold)"/>
      <path d="M-22 96h44v7h-44ZM-17-29L-24-78L0-101L24-78L16-29Z" fill="url(#gold)" stroke="#311621" stroke-width="3"/>
      <ellipse cy="-55" rx="88" ry="94" fill="url(#light)"/>
      <path d="M-12-33L-19-75H18L12-33Z" fill="url(#window)"/>
      <path d="M0-75L.01-33M-22-31L22-30" stroke="url(#gold)" stroke-width="5"/>
    </g>`,
            )
            .join('')
    }
    ${tube(mx, my, junction, boxes, by - 34, small)}
    ${boxes
      .map(
        (x, i) => `<g transform="translate(${x} ${by}) scale(${bk})">${box(i)}</g>
      <path data-route${i}="" d="M${mx} ${my}V${junction - 35}Q${mx} ${junction} ${Math.min(mx - 19, x + 19)} ${junction}H${x + 10}Q${x} ${junction} ${x} ${junction + 12}V${by - bk * 36}" fill="none"/>`,
      )
      .join('')}
    <path data-dispatch="" d="M${sx} ${sy + 66 * k}Q${small ? '260 246' : '719 244'} ${mx} ${my}" fill="none"/>
    <g data-parcel=""><g transform="translate(${sx} ${sy}) scale(${k})">${packet()}</g></g>
    <g data-vendor="" opacity="0"><g transform="translate(${small ? '272 148' : '501 174'}) scale(${small ? 0.744 : 0.84})">${cabinet()}</g></g>
    <g data-form="" opacity="0"><g transform="translate(${fx} ${fy}) scale(${k})">${report()}</g></g>
    <path data-feed="" d="M${fx} ${fy + 24}Q${small ? '227 229' : '530 300'} ${mx} ${my}" fill="none"/>
    <g data-stub="" opacity="0"><g transform="scale(${k})">${slip()}</g></g>
    <g data-expire="" opacity="0">
      ${[small ? '270 124' : '511 171', small ? '77 423' : '380 354'].map((p, i) => `<g transform="translate(${p}) scale(${small ? 0.745 : 0.94})">${shredder(i)}</g>`).join('')}
    </g>
    <g data-stop="" transform="translate(${small ? '222 278' : '737 144'})">
      <path d="M-61-20H44L62 0L44 21H-61Z" stroke="var(--bronze)" stroke-width="3" fill="url(#bone)"/>
      <text x="-10" y="6" font-size="17" class="invoice-line" fill="var(--personal)">Nut allergy</text>
      <g transform="translate(56 0)">${signal(false)}</g>
    </g>
    <g data-going="" opacity="0">
      <g transform="scale(${small ? 0.71 : 1.05})">
        <g data-folds="">
          <path d="M-41 0H40V26H-41Z" fill="#985337"/>
          <path d="M-39 10H40M-39 16H40M-39 22H40" stroke="#ffda92" stroke-width="4"/>
        </g>
        <path d="M-41-22H40V6H-41Z" fill="url(#bone)" stroke="#6a3218" stroke-width="2"/>
        <path d="M-41-22L0 0L40-22" fill="#fff4cc" stroke="#975728" stroke-width="2"/>
        <circle r="7" fill="#8a182f" stroke="url(#gold)" stroke-width="2"/>
      </g>
    </g>`,
  );
}
