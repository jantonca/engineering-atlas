import { easeInOut, part } from '../../scripts/scenes';
import { at, clockwork, rig, set, spring } from './scene';

export function wristMotion(svg: SVGSVGElement) {
  const { get, move, fade, path, small } = rig(svg);
  const steal = path('steal'),
    renew = path('renew'),
    issue = path('issue'),
    store = path('store'),
    steer = path('steer');
  const flight = path('flight'),
    relay = path('relay'),
    offer = path('offer');
  const fingers = clockwork(get('thief'));
  const k = small ? 0.74 : 0.93;
  return (t: number) => {
    const u = (a: number, b: number) => part(t, a, b);
    const e = (a: number, b: number) => easeInOut(u(a, b));
    // Stolen copies have different destinations. Only access cards reach the API.
    const grab = e(0.015, 0.23);
    const access = steal(grab);
    const exchange = e(0.19, 0.43);
    const refresh = renew(exchange);
    const issued = e(0.56, 0.8);
    const replacement = issue(issued);
    const door = spring(u(0.2, 0.32)) - e(0.48, 0.59) + spring(u(0.77, 0.89)) - e(1, 1.12);
    fade('exchange', 1 - u(1, 1.065));
    move('borrowed', at(access.x, access.y) + ` rotate(${-12 * grab}) scale(${k})`);
    fade('borrowed', u(0.015, 0.05) * (1 - u(0.46, 0.54)));
    move(
      'renewal',
      at(refresh.x, refresh.y) +
        ` rotate(${(small ? -8 : 18) * Math.sin(exchange * Math.PI)}) scale(${k * (1 + 0.4 * part(exchange, 0.5, 1))})`,
    );
    fade('renewal', u(0.19, 0.22));
    move('roller', `rotate(${u(0.4, 0.65) * 360})`);
    move(
      'replacement',
      at(replacement.x, replacement.y) + ` rotate(${-9 * issued}) scale(${k * (1 + 0.4 * (1 - issued))})`,
    );
    fade('replacement', u(0.52, 0.59));
    fade('freshTag', u(0.78, 0.86));
    move('apiDoor', `skewY(${-12 * door}) scale(${1 - 0.8 * door} 1)`);
    fade('apiLight', u(0.19, 0.23) - u(0.48, 0.52) + u(0.77, 0.81));
    fade('base', u(1, 1.07));
    const pair = store(e(1.02, 1.22));
    const swivel = e(1.23, 1.49);
    fade('board', 1 - u(1, 1.08));
    fade('vault', u(1, 1.05));
    move('safe', `skewY(${-14 * (1 - swivel)}) scale(${0.18 + 0.82 * swivel} 1)`);
    move('pair', at(pair.x, pair.y) + ` scale(${small ? 0.63 : 1.03})`);
    fade('pair', u(1, 1.02) * (1 - u(1.23, 1.36)));
    fade('away', u(0.01, 0.15) * (1 - u(1, 1.08)));
    fade('street', 1 - u(3, 3.06));
    fade('shop', u(3, 3.06));
    fade('desk', 1 - u(3.24, 3.29));

    // The same clasp which resists the pull travels with the whole wrist on the next tap.
    const p = e(2.055, 2.25) - e(3, 3.14);
    const arm = steer(p);
    move('base', at(small ? 0 : 93 * (1 - p), 0));
    const pull = Math.sin(Math.PI * u(1.24, 1.87)) * (13 + 5 * Math.sin(28 * u(1.24, 1.87)));
    const lift = (1 - spring(u(1, 1.23))) * 115;
    move('arm', at(arm.x, arm.y + lift));
    fade('arm', u(1.04, 1.17));
    move('elbow', `rotate(${-7 - 33 * p})`);
    move('clasp', at(-pull, pull * 0.22));
    const reach = e(1, 1.23);
    const held = t < 1 ? access : pair;
    const hx = Math.min(held.x + (small ? 56 : 94), (small ? 318 : 610) - 230 * u(1, 1.105)),
      hy = held.y + 16 + 65 * grab;
    const grip = e(2, 2.08);
    const hx2 = arm.x - k * (157 + pull + (small ? 2 : 57) * grip),
      hy2 = arm.y + pull * 0.2 - 79 * grip;
    move(
      'thief',
      at(hx + (hx2 - hx) * e(1, 1.115), hy + (hy2 - hy) * reach) +
        ` rotate(${180 * (1 - reach) + 23 * grip}) scale(1 ${reach * 2 - 1})`,
    );
    fade('thief', 1 - u(0.23, 0.28) + u(1.12, 1.22) - u(3, 3.075));
    fingers(u(0, 1) + u(1.13, 1.63) + u(2, 2.42), grab + u(1, 1.4) + p, 1);
    fade('beep', u(2.245, 2.28) * (1 - u(3, 3.11)));
    const beep = u(2.245, 2.78);
    fade('waves', Math.sin(beep * Math.PI) ** 2);
    move('waves', `translate(0 ${-39 * beep})`);

    const post = flight(e(3.055, 3.32));
    const tug = e(3.085, 3.208) - e(3.21, 3.43);
    const tx = arm.x - 101 * k,
      ty = arm.y + 44 * k;
    const ribbon = `M${tx} ${ty}q-24 ${145 * tug} ${((small ? 70 : 700) - tx) * tug} ${((small ? 496 : 468) - ty) * tug}`;
    set(get('ribbon'), 'd', ribbon);
    set(get('seam'), 'd', ribbon);
    fade('posting', u(3.025, 3.065));
    move('form', at(post.x, post.y) + ` rotate(${-12 * (1 - e(3, 3.24))})`);
    fade('cookieTag', u(3.26, 3.34));
    fade('denied', u(3.285, 3.33));

    const reveal = u(4, 4.04);
    fade('lobby', Number(reveal < 1));
    fade('fake', reveal);
    const sent = e(4.17, 4.39);
    fade('typed', u(4.05, 4.135));
    move('typed', `translate(${-42 * (1 - e(4.05, 4.15))} 0) scale(${0.25 + 0.75 * e(4.05, 4.15)} 1)`);
    fade('typing', 1 - u(4.53, 4.59));
    const code = relay(sent);
    move('code', at(code.x, code.y));
    fade('code', u(4.15, 4.19) * (1 - u(4.4, 4.45)));
    const first = e(4.36, 4.43) - e(4.54, 4.62);
    const second = e(4.75, 4.85);
    fade('intruder', 1 - u(4.615, 4.64));
    fade('real', u(4.65, 4.7));
    fade('right', first + second);
    move('open', `skewY(${-14 * (first + second)}) scale(${1 - 0.88 * (first + second)} 1)`);
    const key = offer(e(4.68, 4.78));
    move('key', at(key.x, key.y));
    fade('key', u(4.65, 4.69) * (1 - u(4.78, 4.83)));
    fade('wrong', u(4.56, 4.61));
    fade('result', u(4.57, 4.63));
  };
}
