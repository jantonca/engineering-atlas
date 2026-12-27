import { part, easeInOut } from '../../scripts/scenes';
import { rig, at, set, show, write } from './scene';

export function inspect(svg: SVGSVGElement) {
  const { get, all, path, small } = rig(svg);
  const through = path('through'),
    side = path('side'),
    inbox = path('inbox');
  const imports = get('imports'),
    sections = all('cross-section');
  const eye = get('eye'),
    readout = get('readout'),
    scan = get('sweep'),
    wave = get('wave-arm'),
    cars = all('product-cart'),
    tax = get('tax'),
    taxTrack = get('tax-track'),
    lid = get('lid'),
    select = get('select');
  const tray = get('tray'),
    slot = get('slot'),
    paper = get('proposal'),
    gauges = get('gauges'),
    needles = all('needle');
  const pencil = get('pencil'),
    rows = all('tally'),
    ratio = get('ratio');
  const arrivals = [0.26, 1.62, 2.16, 2.49, 2.77];
  return (b: number) => {
    const e = (a: number, z: number) => easeInOut(part(b, a, z));
    const middle = small ? 245 / 486 : 324 / 650;
    const group = (a: number, z: number) => middle * e(a, a + 0.107) + (1 - middle) * e(z, z + 0.096);
    const poses = [
      b < 1.35 ? through(middle * e(1, 1.19)) : side(e(1.35, 1.71)),
      through(group(2, 2.216)),
      through(group(2.316, 2.523)),
      through(middle * e(2.62, 2.74) + (1 - middle) * e(3.44, 3.58)),
    ];
    const incoming = through(middle * e(0, 0.22) + (1 - middle) * e(0.87, 1.03));
    const proposal = inbox(e(3.48, 3.81));
    sections.forEach((section, i) => {
      const start = i ? 2.39 : 2.07;
      const t = e(start, start + 0.063);
      set(section, 'transform', at(0, 6 + t * 27) + ` scale(1 ${t})`);
    });
    const phase = b < 2.31 ? part(b, 2.07, 2.24) : b < 2.61 ? part(b, 2.386, 2.54) : part(b, 2.69, 2.87);
    set(imports, 'transform', incoming);
    show(imports, b < 1.03);
    cars.forEach((c, i) => {
      set(c, 'transform', poses[i]);
      show(c, b >= [1, 2, 2.316, 2.62][i] && b < [1.72, 2.313, 2.62, 3.58][i]);
    });
    set(
      wave,
      'transform',
      `rotate(${66 * (e(1.19, 1.38) - e(1.46, 1.64)) + 27 * (e(2.65, 2.77) - e(2.89, 3.1))} -5 -55)`,
    );
    set(tax, 'cx', 33 + 15 * e(1.18, 1.32));
    set(taxTrack, 'fill', b < 1.25 ? '#727984' : '#057464');
    set(lid, 'transform', at(0, -53) + ` scale(1 ${1 - 0.95 * e(2.72, 2.86)})`);
    const lock = e(3, 3.13),
      fold = e(3.19, 3.34);
    set(select, 'x', -87 + 52 * lock + 45 * fold);
    set(select, 'width', 44 + 32 * fold);
    write(
      readout,
      b < 1
        ? '20 of 20 imports'
        : b < 1.55
          ? 'Configurator'
          : b < 2
            ? '19 eligible'
            : b < 2.316
              ? '12 direct'
              : b < 2.62
                ? '4 wrappers'
                : b < 3.49
                  ? '3 local screens'
                  : b < 4
                    ? 'Parts store'
                    : '16 of 19 · 1 proposal open',
    );
    set(eye, 'fill', b < 1 ? '#425060' : b < 2 || (b >= 2.62 && b < 4) ? '#ffc258' : '#70ffb3');
    set(scan, 'transform', at(156 * phase, 0));
    show(scan, phase > 0 && phase < 1);
    const rise = small ? e(3.42, 3.58) - e(3.94, 4.14) : 1;
    for (const g of [tray, slot]) {
      show(g, rise > 0);
      set(g, 'transform', at(0, 174 * (1 - rise)));
    }
    set(
      paper,
      'transform',
      proposal + at(0, (small ? 174 : 0) * e(3.94, 4.14)) + ` rotate(${-15 * (1 - e(3.5, 3.74))})`,
    );
    show(paper, b > 3.48 && (!small || b < 4.14));
    const drop = e(4, 4.24);
    set(gauges, 'transform', at(179, 136 - 199 * (1 - drop)));
    needles.forEach((needle, i) =>
      set(needle, 'transform', `rotate(${-80 + (80 + i * 24) * e(4.14 + i * 0.09, 4.46 + i * 0.09)})`),
    );
    rows.forEach((row, i) => show(row, b >= arrivals[i]));
    show(ratio, b >= 2.83);
    let hand = false;
    [...arrivals, 2.83].forEach((when, i) => {
      if (b >= when - (i ? 0.09 : 0.26) && b < when + 0.07) {
        hand = true;
        set(
          pencil,
          'transform',
          at(-12 + 16 * e(when - (i ? 0.09 : 0.26), when + 0.07), i === 5 ? 84 : -54 + i * 25) +
            ' rotate(-40)',
        );
      }
    });
    show(pencil, hand);
  };
}
