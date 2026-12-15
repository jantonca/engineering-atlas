import { easeInOut, part } from '../../scripts/scenes';
import { plan } from './desk';
import { at, clockwork, rig, set, spring } from './scene';

export function deskMotion(svg: SVGSVGElement) {
  const { get, fade, move, path, small } = rig(svg);
  const { center, face, font, scale, slotScale } = plan(small);
  const entry = path('entry'),
    raw = path('raw'),
    inlet = path('inlet'),
    outlet = path('outlet');
  const walk = path('walk'),
    refuse = path('refuse');
  const crack = get('frame').querySelector('[data-crack]')!;
  const fingers = clockwork(get('hand'));
  const letters = [...get('letters').children].map((letter) => ({
    letter,
    x: Number(letter.getAttribute('x')),
    y: Number(letter.getAttribute('y')),
  }));
  const palm = walk(0);
  const lastToken = small ? [70, 67] : [888, 274];

  // Time is in beats, with a hold at the end of each for the settled result.
  return (t: number) => {
    const u = (a: number, b: number) => part(t, a, b);
    const ease = (a: number, b: number) => easeInOut(u(a, b));
    const span = (a: number, b: number, c: number, d: number) => u(a, b) * (1 - u(c, d));
    const strike = t < 4 ? 2.24 : 4.4;
    const hit = u(strike, strike + 0.13) - spring(u(strike + 0.19, strike + 0.37));
    const drop = spring(u(strike + 0.13, strike + 0.45));
    const approval = t < 4 ? 2.46 : 4.57;
    const clean = ease(approval, approval + 0.22);
    const second = t >= 3;
    const assemble = second ? 3.17 : 1.18;
    const build = u(assemble, assemble + 0.29);
    const climb = ease(1.57, 1.86);
    const hand = walk(second ? 0 : climb);
    const tap = u(4.08, 4.25);
    const bounce = spring(u(4.25, 4.56));
    const recoil = Math.sin(u(4.25, 4.4) * Math.PI);
    const direct = t < 4 ? raw(ease(assemble - 0.18, assemble + 0.01)) : refuse(Math.max(0, tap ** 2 - bounce));
    const onPress = ease(2, 2.24);
    const note = t < 1 ? entry(ease(0, 0.38)) : t >= 2 && t < 3 ? inlet(onPress) : direct;
    const issued = outlet(clean);
    const rawFeed = (t >= 1 && t < 2) || (t >= 3 && t < 4) ? u(assemble - 0.034, assemble + 0.04) : 0;
    const cleanFeed = u(approval + 0.18, approval + 0.26);
    // Feed under the lip without scaling the type on the paper.
    set(get('mask'), 'height', 68 * (1 - rawFeed));

    move('note', at(note.x, note.y) + ` rotate(${t < 1 ? -12 * (1 - ease(0, 0.38)) : -8 * recoil})`);
    fade(
      'note',
      1 -
        u(0.27, 0.45) +
        span(1, 1.04, 1.16, 1.24) +
        span(2, 2.05, 2.28, 2.38) +
        span(3, 3.05, 3.14, 3.25) +
        u(4, 4.07),
    );
    fade('legacy', span(3, 3.14, 4, 4.1));
    fade('current', 1 - span(3, 3.14, 4, 4.1));
    fade('plain', span(0.33, 0.54, 2, 2.12) + span(3.13, 3.32, 4, 4.12));
    fade('bold', span(2.66, 2.8, 3, 3.13) + u(4.76, 4.86));

    // Each glyph pivots around its own baseline and converges on a joint or a frame corner.
    fade('letters', span(0.3, 0.56, 1.38, 1.48) + span(3.15, 3.23, 3.39, 3.46));
    letters.forEach(({ letter, x, y }, i) => {
      const stagger = i / (letters.length - 1);
      const flight = part(build, stagger * 0.38, 0.62 + stagger * 0.38);
      const snap = spring(flight);
      const landX = i < 10 ? center - scale * (100 - i * 8) : palm.x + scale * (i - 16) * 6;
      const dy = (face - y + scale * (((i % 3) - 1) * 17)) * snap - Math.sin(flight * Math.PI) * font * 2;
      const rise = 1 - spring(u(0.25 + stagger * 0.22, 0.51 + stagger * 0.22));
      set(
        letter,
        'transform',
        at((landX - x) * snap, dy + rise * font * 1.7) +
          ` rotate(${flight * (i % 2 ? 1 : -1) * 240} ${x} ${y})`,
      );
    });
    const built = span(assemble + 0.15, assemble + 0.28, second ? 4 : 2, second ? 4.12 : 2.14);
    fade('frame', built);
    const failure = u(assemble + 0.26, assemble + 0.37);
    set(crack, 'opacity', failure);
    fade('hand', built);
    const land = spring(u(assemble + 0.16, assemble + 0.36));
    move(
      'hand',
      at(hand.x, hand.y - 22 * (1 - land)) + ` rotate(${second ? 0 : Math.sin(climb * Math.PI * 8) * 9})`,
    );
    fingers(second ? 0 : u(1.48, 1.7), second ? 0 : climb, build);
    fade('read', span(1.77, 1.88, 2, 2.12));
    move('scan', at(0, -21 + 49 * u(1.8, 1.98)));

    move('die', at(0, 39 * hit));
    fade('retry', span(4.34, 4.44, 4.5, 4.59));
    fade('waste', span(strike + 0.11, strike + 0.24, strike + 0.76, strike + 0.88));
    move('waste', at(0, 23 + 100 * drop) + ` rotate(${24 * (drop - 1)})`);
    move(
      'clean',
      at(issued.x, issued.y) +
        ` scale(${small ? 0.75 : 1}) scale(1 ${1 - 0.89 * cleanFeed}) rotate(${-12 * Math.sin(clean * Math.PI)})`,
    );
    fade('clean', span(approval - 0.05, approval + 0.02, approval + 0.19, approval + 0.26));
    fade('stamp', +(t >= 4));
    const token = spring(u(3.21, 3.58));
    move('token', at(lastToken[0], lastToken[1] - 80 * (1 - token)));
    fade('token', span(3.22, 3.42, 4, 4.13));
    fade('block', span(3.47, 3.56, 4, 4.12));
    const ring = u(3.48, 3.92);
    move('bell', `rotate(${Math.sin(ring * Math.PI * 8) * 12 * (1 - ring)})`);
    fade('ring', span(3.48, 3.58, 4, 4.08));

    const close = spring(u(4, 4.19)) - ease(4.61, 4.71) + spring(u(4.77, 4.94));
    move('shutter', at(-88, (recoil * 5) / slotScale) + ` scale(${Math.max(0.001, close)} 1) translate(88 0)`);
    fade('shutter', part(close, 0, 0.15));
    fade('error', u(4.37, 4.51));
    fade('seal', u(4.8, 4.89));
  };
}
