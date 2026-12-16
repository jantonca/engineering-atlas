import { part, easeInOut, easeOut } from '../../scripts/scenes';
import { rig, at, set, show } from './scene';

export function grow(svg: SVGSVGElement) {
  const { get, all, small } = rig(svg);
  const ties = all('tie'),
    loops = all('loop'),
    cord = all('cord');
  const move = (key: string, pose: string) => set(get(key), 'transform', pose);
  return (p: number) => {
    const step = (a: number, b: number) => part(p, a, b);
    const widen = easeInOut(step(4, 4.41));
    for (const [index, key] of ['trial', 'orders', 'nights', 'dispatch', 'reviewer'].entries()) {
      const start = [0, 1, 1.1, 1.19, 1.09][index];
      const t = easeOut(step(start, start + 0.39));
      show(get(key), t > 0);
      move(
        key,
        `${at((index === 2 ? 1 : -1) * (1 - t) * (small ? 106 : 262), -101 * (1 - t))} rotate(${(1 - t) * -19})`,
      );
    }
    const pass = easeInOut(step(4.09, 4.64));
    show(get('handover'), p >= 1.12);
    move(
      'handover',
      at(
        small ? 10 * (1 - pass) : 59 * (1 - pass),
        (small ? -90 : 0) * (1 - pass) - 32 * Math.sin(Math.PI * pass) - 160 * (1 - easeOut(step(1.12, 1.43))),
      ),
    );
    move('boundary', small ? at(0, 60 * (1 - widen)) : at(-216 * (1 - widen), 0));
    const sag = 1 - easeInOut(step(1, 1.61));
    cord.forEach((el) =>
      set(el, 'd', small ? `M21 299Q117 ${299 - 55 * sag} 267 299` : `M643 240Q${627 + 147 * sag} 335 612 431`),
    );
    const lift = easeOut(step(2, 2.19)),
      hang = easeInOut(step(3, 3.37));
    show(get('plan'), lift > 0);
    move('plan', `${at(0, 75 * (1 - lift) + 18 * (1 - hang))} rotate(${-4 * (1 - hang)})`);
    const pencil = step(2.12, 2.35),
      rub = step(2.52, 2.65);
    set(get('rub'), 'width', 240 * (pencil - rub));
    move('nib', `${at(-119 + pencil * 238, 8 + 14 * Math.sin(pencil * 28))} rotate(39)`);
    show(get('nib'), pencil > 0 && pencil < 1);
    move('eraser', `${at(118 - rub * 236, 18 + 15 * Math.cos(rub * 28))} rotate(-14)`);
    show(get('eraser'), rub > 0 && rub < 1);
    show(get('revision'), rub === 1);
    show(get('credit'), p >= 3.2);
    const pin = step(3.26, 3.49);
    show(get('peg'), pin > 0);
    move('peg', at(0, -58 * (1 - easeOut(pin))));
    ties.forEach((tie, i) => {
      const start = [2.6, 3.24, 4.21][i];
      const loose = step(start, start + 0.206);
      show(tie, loose < 1);
      set(loops[i], 'transform', `rotate(${-8 + 65 * loose}) scale(${1 + loose} ${1 + loose})`);
      set(tie, 'transform', `${at(-31 * loose, 438 * loose ** 3)} rotate(${-98 * loose})`);
    });
    move('cane', at(0, -560 * easeInOut(step(4.5, 4.77))));
    const sway = step(4.5, 4.88);
    move('tree', `rotate(${6 * Math.sin(2 * Math.PI * sway) * (1 - sway)})`);
  };
}
