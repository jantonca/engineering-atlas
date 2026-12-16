import { part, easeInOut } from '../../scripts/scenes';
import { at, rig, set, show, write } from './scene';
import { brands } from './objects';
import { blue } from './palette';

// Dark finishes keep light lettering legible on the exposed cut edges.
const paint = [blue, '#922964', '#12604d'];

export function paintDoor(svg: SVGSVGElement) {
  const { get, all, small } = rig(svg);
  const enamel = get('enamel'),
    wet = get('wet'),
    mask = get('spray'),
    peel = get('peel'),
    base = get('base'),
    jet = get('jet');
  const brand = get('brand-paint'),
    score = get('score'),
    spill = get('spill'),
    drip = get('drip'),
    scrape = get('scrape'),
    tool = get('tool');
  const cutaway = get('layers'),
    beads = all('bead'),
    drops = get('beads');
  const coats = all('coat'),
    layers = all('layer'),
    token = get('token');
  const product = get('product'),
    track = get('track'),
    disabled = get('disabled'),
    size = get('size'),
    measure = get('measure'),
    pixels = get('pixels'),
    label = get('brand-name');
  const finish = (i: number) => `url(#booth-${small ? 'p' : 'w'}-${brands[i]})`;
  return (b: number) => {
    const ease = (a: number, z: number) => easeInOut(part(b, a, z));
    const pass = ease(0, 0.57),
      heavy = ease(1, 1.43),
      clean = ease(2, 2.43);
    const coatsOn = ease(3, 3.21);
    const car = b >= 3 && b < 4;
    const index = b < 4 ? 1 : b < 4.3 ? 0 : b < 4.6 ? 1 : 2;
    const roll = b < 4 ? 1 : ease(4 + index * 0.3, 4.18 + index * 0.3);
    const current = roll < 0.5 ? (index === 0 ? 1 : index - 1) : index;
    const spraying = pass < 1 || (b >= 1 && heavy < 1) || roll < 1;
    const sweep = b < 1 ? pass : b < 4 ? 1 - heavy : roll;
    show(jet, spraying);
    set(jet, 'transform', at(420 * sweep - 32, 13));
    set(mask, 'width', pass * 360);
    set(peel, 'width', roll * 360);
    set(enamel, 'fill', finish(index === 0 ? 1 : index - 1));
    set(wet, 'fill', finish(index));
    show(base, b < 1.26);
    show(score, b < 1.06);
    show(spill, b >= 1 && clean < 1);
    set(scrape, 'width', Math.max(0, (heavy - clean) * 360));
    set(scrape, 'x', b < 2 ? (1 - heavy) * 360 : clean * 360);
    set(drip, 'transform', `translate(0 158) scale(1 ${ease(1.09, 1.63)}) translate(0 -158)`);
    show(tool, clean > 0 && clean < 1);
    set(tool, 'transform', at(clean * 380 - 5, 0));
    show(token, b >= 2.36);
    set(brand, 'fill', paint[current]);
    show(drops, b < 1);
    beads.forEach((bead, i) => {
      const t = part(b, 0.08 + i * 0.046, 0.54 + i * 0.046);
      const x = [51, 80, 101, 267, 298, 311, 63, 274][i];
      set(
        bead,
        'transform',
        at(x - 12 * t, 156 - 0.12 * x + 174 * t * t) + ` scale(${Math.min(1, t * 8, (1 - t) * 8)})`,
      );
    });
    show(cutaway, b >= 3);
    set(cutaway, 'transform', at(0, 160 * (1 - coatsOn)));
    layers.forEach((l) => show(l, b >= 3.32));
    coats.forEach((coat, i) =>
      set(coat, 'transform', at(-358 * (1 - ease(3 + i * 0.048, 3.18 + i * 0.048)), 0)),
    );
    // The off thumb stays put when the broad override leaks onto the disabled track.
    set(track, 'fill', b < 1.22 ? paint[0] : paint[current]);
    set(disabled, 'fill', b >= 1.24 && b < 2.29 ? paint[1] : '#727984');
    write(product, car ? 'Car screen' : 'Owner portal');
    write(label, brands[current]);
    show(size, car);
    const grow = ease(3.2, 3.66);
    const h = 15 + grow * 9;
    set(measure, 'd', `M-48 -${h}H48V${h}H-48Z`);
    write(pixels, grow === 1 ? '48 px' : '');
  };
}
