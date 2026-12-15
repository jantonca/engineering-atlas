import { easeInOut, part } from '../../scripts/scenes';
import { at, clockwork, rig, set, spring } from './scene';

export function wristMotion(svg: SVGSVGElement) {
  const { get, move, fade, path, small } = rig(svg);
  const steal = path('steal'),
    store = path('store'),
    steer = path('steer');
  const flight = path('flight'),
    relay = path('relay'),
    offer = path('offer');
  const fingers = clockwork(get('thief'));
  const k = small ? 0.78 : 1.08;
  return (t: number) => {
    const u = (a: number, b: number) => part(t, a, b);
    const e = (a: number, b: number) => easeInOut(u(a, b));
    const grab = e(0.04, 0.34);
    const pair = t < 1 ? steal(grab) : store(e(1, 1.19));
    const swivel = e(1.165, 1.35);
    fade('board', 1 - u(1, 1.08));
    fade('vault', small ? u(1, 1.09) : 1);
    move('safe', `skewY(${-14 * (1 - swivel)}) scale(${0.18 + 0.82 * swivel} 1)`);
    move(
      'pair',
      at(pair.x, pair.y) + ` rotate(${grab * 82 * (1 - e(1, 1.17))}) scale(${small ? 0.83 : 1.18})`,
    );
    fade('pair', 1 - u(1.23, 1.36));
    fade('away', u(0.235, 0.35) * (1 - u(1, 1.08)));
    fade('times', u(0, 0.095) * (1 - u(1, 1.1)));

    // The same clasp which resists the pull travels with the whole wrist on the next tap.
    const p = e(2, 2.24) - e(3, 3.14);
    const arm = steer(p);
    const pull = Math.sin(Math.PI * u(1.24, 1.92)) * (13 + 5 * Math.sin(28 * u(1.24, 1.92)));
    const lift = (1 - spring(u(1, 1.23))) * 115;
    move('arm', at(arm.x, arm.y + lift) + ` rotate(${p * 5})`);
    fade('arm', u(1.04, 1.17));
    move('clasp', at(-pull, pull * 0.22));
    const reach = e(1, 1.23);
    const hx = Math.min(pair.x + (small ? 56 : 94), (small ? 318 : 610) - 230 * u(1, 1.105)),
      hy = pair.y + 16 + 65 * grab;
    const hx2 = arm.x - k * (157 + pull),
      hy2 = arm.y + pull * 0.2;
    move(
      'thief',
      at(hx + (hx2 - hx) * e(1, 1.115), hy + (hy2 - hy) * reach) +
        ` rotate(${180 * (1 - reach)}) scale(1 ${reach * 2 - 1})`,
    );
    fade('thief', 1 - u(3, 3.11));
    fingers(u(0, 1) + u(1.13, 1.63) + u(2, 2.42), grab + u(1, 1.4) + p, 1);
    fade('beep', u(2.17, 2.24) * (1 - u(3, 3.11)));
    const beep = u(2.16, 2.76);
    fade('waves', Math.sin(beep * Math.PI) ** 2);
    move('waves', `translate(0 ${-39 * beep})`);

    const post = flight(e(3, 3.245));
    const tug = e(3, 3.16) - e(3.16, 3.39);
    const tx = arm.x - 101 * k,
      ty = arm.y + 44 * k;
    const ribbon = `M${tx} ${ty}q-24 ${145 * tug} ${(post.x - tx) * tug} ${(post.y - ty) * tug}`;
    set(get('ribbon'), 'd', ribbon);
    set(get('seam'), 'd', ribbon);
    fade('posting', u(3, 3.08));
    move('form', at(post.x, post.y) + ` rotate(${-12 * (1 - e(3, 3.24))})`);
    fade('denied', u(3.21, 3.25));

    fade('fake', u(4, 4.08));
    const code = relay(e(4.05, 4.245));
    move('code', at(code.x, code.y));
    fade('code', u(4.04, 4.09) * (1 - u(4.225, 4.28)));
    const open = spring(u(4.21, 4.47));
    fade('right', u(4.205, 4.25));
    move('open', `skewY(${-14 * open}) scale(${1 - 0.79 * open} 1)`);
    const key = offer(e(4.53, 4.73) - e(4.73, 4.88) * 0.78);
    move('key', at(key.x, key.y));
    fade('key', u(4.145, 4.24));
    fade('wrong', u(4.22, 4.25));
    fade('result', u(4.17, 4.25));
  };
}
