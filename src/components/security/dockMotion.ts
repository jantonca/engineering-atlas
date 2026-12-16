import { easeInOut, part } from '../../scripts/scenes';
import { at, rig, set, spring } from './scene';

export function dockMotion(svg: SVGSVGElement) {
  const { move, fade, path, get, small } = rig(svg);
  const thread = path('thread'),
    out = path('out'),
    route = path('route');
  return (t: number) => {
    const u = (a: number, b: number) => part(t, a, b),
      e = (a: number, b: number) => easeInOut(u(a, b));
    const arrive = (name: string, x: number, y: number, k: number, start: number) => {
      const v = u(start, start + 0.19);
      move(
        name,
        at(
          x + (small ? 185 : 370) * (1 - easeInOut(v)),
          y + 14 * (1 - spring(v)) - 13 * Math.sin(Math.PI * v),
        ) + ` scale(${k})`,
      );
      fade(name, u(start, start + 0.055));
    };
    arrive('primary', small ? 86 : 194, small ? 506 : 439, 1, 0);
    arrive('third', small ? 285 : 885, small ? 328 : 430, small ? 0.63 : 1, 0.1);
    arrive('fourth', small ? 285 : 697, small ? 411 : 430, small ? 0.63 : 1, 0.14);
    fade('extra', small ? 1 - u(1, 1.1) : 1 - u(2, 2.1));
    const roll = u(0.11, 0.29);
    move('package', at((small ? 213 : 470) * (1 - easeInOut(roll)), 15 * (1 - spring(roll))));
    fade('package', u(0.11, 0.16) * (1 - u(2, 2.08) + u(3, 3.08)));
    move(
      'page',
      `translate(0 22) skewX(${-26 * e(0.04, 0.22)}) scale(1 ${1 - e(0.04, 0.22)}) translate(0 -22)`,
    );
    fade('list', u(0.12, 0.21) * (1 - u(3, 3.12)));
    const lift = spring(u(1, 1.19)) - e(2, 2.18);
    move('lid', at((small ? 22 : -25) * lift, -50 * lift) + ` rotate(${-18 * lift})`);
    const p = u(1.06, 1.39);
    const bob = thread(p);
    set(get('thread'), 'stroke-dashoffset', 1 - p);
    move('spool', at(bob.x, bob.y) + ` rotate(${p * 960})`);
    fade('spool', u(1.04, 1.1) * (1 - u(2, 2.055)));
    fade('thread', u(1.04, 1.1) * (1 - u(2, 2.055)));
    const copy = out(e(1.41, 1.7));
    move('copy', at(copy.x, copy.y));
    fade('copy', u(1.37, 1.42) * (1 - u(1.7, 1.75)));
    move('spread', at(0, 37 * (1 - spring(u(1.65, 1.84)))));
    fade('spread', u(1.68, 1.74) * (1 - u(2, 2.06)));
    const browser = u(2, 2.074) * (1 - u(3, 3.06));
    fade('office', 1 - browser);
    fade('room', browser);
    const parcel = route(e(2.04, 2.29));
    move('bundle', at(parcel.x, parcel.y));
    fade('bundle', browser);
    fade('wrap', u(2.24, 2.32) * (1 - u(3, 3.06)));
    fade('old', 1 - u(2.33, 2.42));
    fade('swap', u(2.4, 2.49));
    move('swap', at(0, 19 * (1 - spring(u(2.4, 2.57)))));
    const close = u(3.035, 3.25);
    fade('frozen', close);
    move('ring', at(0, -115 * e(3.05, 3.23)));
    fade('ring', 1 - u(3.05, 3.21));
    move('gate', at(0, -135 * (1 - spring(close))));
    fade('gate', u(3.02, 3.13));
    fade('zoom', u(4, 4.06));
    move('seal', at(0, -75 * (1 - spring(u(4, 4.23)))));
    fade('bug', u(4.24, 4.34));
  };
}
