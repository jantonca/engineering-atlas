import { part, easeInOut } from '../../scripts/scenes';
import { at, rig, set, spring } from './scene';

export function mailMotion(svg: SVGSVGElement) {
  const { move, get, fade, small, path } = rig(svg);
  const drop = path('drop'),
    feed = path('feed');
  return (t: number) => {
    const u = (a: number, b: number) => part(t, a, b),
      e = (a: number, b: number) => easeInOut(u(a, b));
    const flutter = (p: number) => ` rotate(${Math.sin(5 * Math.PI * p) * 9})`;
    const keep = u(3, 3.05) * (1 - u(4, 4.055));
    fade('capture', 1 - u(1, 1.04));
    fade('mailbox', 1 - keep);
    fade('tracker', 1 - u(4, 4.05));
    fade('model', u(4, 4.05));
    for (let i = 0; i < 3; i++) {
      const p = e(0.01 + i * 0.11, 0.28 + i * 0.11);
      const m = drop(p * (1 - i * 0.077));
      move('fat' + i, at(m.x, m.y) + flutter(p) + `rotate(${(i - 1) * 7})`);
      fade('fat' + i, u(0.01 + i * 0.11, 0.055 + i * 0.11) * (1 - u(1, 1.07)));
    }
    fade('vendor', u(1, 1.055) * (1 - u(2, 2.055)));
    const mask = e(1.08, 1.26);
    move('mask', `translate(${-132 * (1 - mask)} 0) scale(${mask} 1)`);
    move('file', at(0, 86 * (1 - spring(u(1.02, 1.24)))));
    const tear = e(2.12, 2.35),
      pack = e(2.4, 2.62);
    const slip = feed(pack);
    move(
      'stub',
      at(slip.x, slip.y - 28 * (1 - tear)) + `rotate(${(tear - pack) * 7}) scale(${1 - 0.85 * pack})`,
    );
    fade('report', 1 - u(2.4, 2.44));
    fade('stub', u(2, 2.055) * (1 - u(2.54, 2.6)));
    set(get('tear'), 'stroke-dashoffset', 1 - tear);
    fade('tear', u(2.07, 2.12) * (1 - u(2.35, 2.43)));
    const progress = t >= 4 ? e(4.19, 4.57) : e(2.55, 2.83);
    const mail = drop(progress);
    move('thin', at(mail.x, mail.y) + flutter(progress));
    fade('thin', u(2.54, 2.59) - u(3, 3.075) + u(4.14, 4.21));
    fade('expire', keep);
    fade('retain', small ? 0 : keep);
    for (let i = 0; i < 2; i++) {
      const p = e(3.18 + i * 0.17, 3.54 + i * 0.17);
      move('bin' + i, at(-6, -85 + 89 * p));
      fade('bin' + i, 1 - part(p, 0.66, 0.92));
      move('shreds' + i, at(0, Math.max(0, p - 0.55) * 100) + `scale(1 ${p})`);
    }
    fade('message', u(4, 4.07));
    move('message', at(0, 56 * (1 - spring(u(4, 4.23)))));
  };
}
