import { easeInOut, part } from '../../scripts/scenes';
import { at, clockwork, rig, set, spring } from './scene';

export function dockMotion(svg: SVGSVGElement) {
  const { move, fade, path, get, small } = rig(svg);
  const fingers = clockwork(get('hiddenHand'));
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

    const installing = u(1, 1.09) * (1 - u(2, 2.08));
    fade('officeLight', installing);
    fade('roomLight', browser);
    fade('officeDim', 0.38 * (1 - installing));
    fade('roomDim', 0.38 * (1 - browser));
    const parcel = route(e(2.01, 2.23));
    move('bundle', at(parcel.x, parcel.y));
    fade('bundle', browser * (1 - u(2.17, 2.23)));
    fade('wrap', u(2.13, 2.19) * (1 - u(3, 3.06)));
    set(get('cable'), 'stroke-dashoffset', 1 - u(2.15, 2.33));
    const swap = u(2.33, 2.49) * (1 - u(3, 3.04));
    fade('old', 1 - part(swap, 0, 0.46));
    move('old', at(0, -28 * swap));
    fade('swap', part(swap, 0.44, 0.72));
    move('swap', at(0, 28 * (1 - spring(part(swap, 0.38, 1)))));
    const close = u(3.035, 3.25);
    fade('frozen', close);
    move('frozen', at(0, -90 * (1 - spring(close))));
    move('ring', at(0, -115 * e(3.05, 3.23)));
    fade('ring', 1 - u(3.05, 3.21));
    fade('barrier', u(3.015, 3.11));
    move('gate', at(0, -48 * (1 - spring(close))));
    move('fresh', at(107 * (1 - spring(u(3, 3.36))), 0));
    move('date', `rotate(${15 * (1 - spring(u(3.13, 3.52)))} -69 -93)`);
    fade('straps', u(3.1, 3.19));
    move('straps', `translate(0 -68) scale(1 ${spring(u(3.1, 3.33))}) translate(0 68)`);
    const reveal = u(4, 4.06);
    fade('dock', Number(reveal < 1));
    fade('zoom', reveal);
    move('seal', at(0, -75 * (1 - spring(u(4, 4.23)))));
    move('slat', at(0, -27 * spring(u(4.15, 4.45))));
    move('hiddenHand', at(-43 * (1 - e(4.17, 4.49)), 6));
    fingers(u(4.18, 4.79), u(4.14, 4.82), 1);
  };
}
