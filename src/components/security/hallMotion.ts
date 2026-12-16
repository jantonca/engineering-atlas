import { part, easeInOut } from '../../scripts/scenes';
import { at, rig, set, spring } from './scene';

export function hallMotion(svg: SVGSVGElement) {
  const { get, move, fade, path, small } = rig(svg);
  const route = path('route'),
    stairs = path('climb'),
    query = path('query');
  // Each lock is a path endpoint, including the diagonal move on a phone.
  const taps = Array.from({ length: 4 }, (_, i) => path('test' + i));
  return (t: number) => {
    const u = (a: number, b: number) => part(t, a, b);
    const e = (a: number, b: number) => easeInOut(u(a, b));
    const open = (id: string, p: number) => move(id, `skewY(${-15 * p}) scale(${1 - 0.934 * p} 1)`);
    open('own', spring(u(0.06, 0.24)) - e(1, 1.18));
    const back = e(2, 2.085) - spring(u(2.23, 2.34));
    open('other', spring(u(1.19, 1.275)) - back - e(3, 3.08));
    const walk = e(1.085, 1.19);
    const tap = route(walk);
    const alternate = stairs(e(2.08, 2.23));
    const climb = t >= 2 && t < 3;
    const person = climb ? alternate : tap;
    const stride = climb ? u(2.01, 2.19) : walk;
    move('traveler', at(person.x, person.y) + ` rotate(${Math.sin(stride * 32) * 5})`);
    move('arm', `rotate(${41 - 53 * e(0.008, 0.08) + 28 * Math.sin(Math.PI * walk)})`);
    fade('traveler', 1 - u(1.28, 1.34) + u(2.045, 2.09) * (1 - u(2.32, 2.38)));
    fade('before', 1 - u(1.04, 1.06));
    fade('after', u(1.04, 1.06));
    // In portrait the first tag fits beside the wrist, above the nearer door.
    // Tuck it away on the walk past 413's number, then hang it from the coat.
    const tuck = small ? u(1.085, 1.1) - u(1.155, 1.18) : 0;
    fade('request', 1 - tuck - u(1.245, 1.295));
    const swing = Math.sin(Math.PI * u(1, 1.12));
    if (small) {
      const beside = walk < 0.5;
      set(get('tie'), 'd', beside ? 'M12 -9H48' : 'M-42 9L-62 67');
      move('tag', beside ? at(75 + 6 * swing, -9) : at(-26, 67));
    } else move('request', `rotate(${-12 * swing})`);
    fade('ownlamp', u(0.04, 0.09) * (1 - u(1, 1.08)));
    move('tap', at(tap.x, tap.y + 35));
    fade('tap', u(1.3, 1.35) * (1 - u(2, 2.08)) + u(2.34, 2.39) * (1 - u(3, 3.08)));
    fade('ok', u(1.19, 1.24) * (1 - u(3, 3.08)) * (1 - back));
    fade('check', u(1.19, 1.24) * (1 - back));
    fade('button', 1 - u(2, 2.13));
    move('button', at(-35 * e(2, 2.13), 13 * e(2, 2.13)));
    fade('stairs', u(2, 2.1) * (1 - u(3, 3.13)));
    fade('number', 1 - u(2.49, 2.6) + u(3, 3.1));
    fade('random', u(2.51, 2.62) * (1 - u(3, 3.11)));
    fade('lookup', u(3, 3.04));
    move('drawer', at(0, 27 * spring(u(3, 3.235))));
    move('record', at(0, 87 * (1 - spring(u(3.04, 3.225)))));
    const q = query(e(3, 3.115) - e(3.12, 3.235));
    move('packet', at(q.x, q.y) + ` scale(${small ? 0.54 : 0.81})`);
    fade('packet', u(3, 3.02) * (1 - u(3.22, 3.25)));
    fade('no', u(3.205, 3.25));
    fade('refused', u(3.205, 3.25));
    const reveal = u(4, 4.04);
    fade('corridor', Number(reveal < 1));
    fade('audit', reveal);
    const round = u(4.055, 4.78);
    const f = Math.min(3, Math.floor(round * 4));
    const pos = taps[f](easeInOut(part(round * 4 - f, 0, 0.73)));
    move('testband', at(pos.x, pos.y));
    taps.forEach((_, i) => fade('red' + i, part(round * 4 - i, 0.63, 0.76)));
  };
}
