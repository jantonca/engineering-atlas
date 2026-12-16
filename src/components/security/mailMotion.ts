import { part, easeInOut } from '../../scripts/scenes';
import { at, rig, spring } from './scene';

export function mailMotion(svg: SVGSVGElement) {
  const { fade, move, path } = rig(svg);
  const feed = path('feed'),
    dispatch = path('dispatch');
  const routes = [0, 1, 2].map((i) => path('route' + i));
  return (t: number) => {
    const u = (a: number, b: number) => part(t, a, b),
      e = (a: number, b: number) => easeInOut(u(a, b));
    const span = (a: number, b: number) => u(a, a + 0.075) * (1 - u(b, b + 0.075));
    fade('parcel', 1 - u(1, 1.07) + u(4, 4.07));
    fade('message', u(4, 4.06));
    fade('evidence', 1 - u(1, 1.05));
    fade('wax', u(4, 4.1));
    move('gusset', at(0, 85) + ` scale(1 ${1 - 0.87 * u(2.32, 2.5)}) translate(0 -85)`);
    fade('vendor', span(1, 2));
    move('file', at(0, 102 * (1 - spring(u(1.05, 1.28)))));
    move('mask', `translate(${-98 * (1 - e(1.09, 1.27))} 0) scale(${e(1.09, 1.27)} 1)`);
    fade('form', span(2, 3));
    const tear = e(2.12, 2.32),
      pack = e(2.35, 2.53);
    const slip = feed(pack);
    move(
      'stub',
      at(slip.x, slip.y - 24 * (1 - tear)) + ` rotate(${(tear - pack) * 6}) scale(${1 - 0.78 * pack})`,
    );
    fade('stub', span(2, 2.48));
    fade('report', 1 - u(2.33, 2.38));
    fade('hold', u(4.05, 4.14));
    fade('stop', u(4.11, 4.19));
    fade('expire', span(3, 4));
    for (let i = 0; i < 2; i++) {
      const cut = e(3.21 + 0.17 * i, 3.55 + 0.17 * i);
      move('bin' + i, at(0, 84 * cut));
      fade('bin' + i, 1 - part(cut, 0.44, 0.85));
      move('knives' + i, at(0, 4 * Math.sin(36 * cut)));
      move('shreds' + i, at(0, 26 * cut) + ` scale(1 ${cut})`);
    }
    // The large packet stays open for inspection. A matching folded copy follows the pipe.
    const triage = t >= 4,
      clean = t >= 2;
    const start = triage ? 4.23 : clean ? 2.38 : 0.14;
    const send = e(start, start + 0.16);
    const drop = u(start + 0.16, start + 0.45);
    const pos = send < 1 ? (clean && !triage ? feed(pack) : dispatch(send)) : routes[triage ? 2 : 0](drop);
    move(
      'going',
      at(pos.x, pos.y) +
        ` rotate(${Math.sin(drop * 16) * 7}) scale(${1 + 0.55 * u(2.39, 2.49) * (1 - u(2.53, 2.67))})`,
    );
    fade(
      'going',
      u(start + (clean && !triage ? 0.075 : 0), start + 0.12) * (1 - u(start + 0.44, start + 0.49)),
    );
    move('folds', `scale(1 ${1 - 0.92 * u(2.53, 2.67)})`);
    fade('arrived0', u(0.56, 0.62) * (1 - u(2, 2.09)) + u(2.8, 2.86) * (1 - u(3.03, 3.1)));
    fade('outcome', 1 - u(2, 2.09));
    fade('lamp0', u(2.5, 2.7));
    fade('arrived1', 0);
    fade('arrived2', u(4.65, 4.71));
    fade('lamp2', 1);
  };
}
