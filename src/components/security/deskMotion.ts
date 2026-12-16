import { easeInOut, part } from '../../scripts/scenes';
import { plan } from './desk';
import { at, clockwork, rig, set, spring } from './scene';

export function deskMotion(svg: SVGSVGElement) {
  const { get, fade, move, path, small } = rig(svg);
  const { center, face, font, scale, slotScale, top, pressScale } = plan(small);
  const entry = path('entry'),
    raw = path('raw'),
    inlet = path('inlet'),
    outlet = path('outlet');
  const walk = path('walk');
  const crack = get('frame').querySelector('[data-crack]')!;
  const fingers = clockwork(get('hand'));
  const letters = [...get('letters').children].map((letter) => ({
    letter,
    x: Number(letter.getAttribute('x')),
    y: Number(letter.getAttribute('y')),
  }));
  const palm = walk(0);
  // Time is in beats, with a hold at the end of each for the settled result.
  return (t: number) => {
    const u = (a: number, b: number) => part(t, a, b);
    const ease = (a: number, b: number) => easeInOut(u(a, b));
    const span = (a: number, b: number, c: number, d: number) => u(a, b) * (1 - u(c, d));
    // Establish the object in the first quarter, then animate its consequence.
    const second = t >= 3;
    const assemble = second ? 3 : 1;
    const build = u(assemble + 0.07, assemble + 0.235);
    const climb = ease(1.34, 1.72);
    const hand = walk(second ? 0 : climb);
    const strike = t < 4 ? 2 : 4.26;
    const hit = u(strike + 0.08, strike + 0.19) - spring(u(strike + 0.36, strike + 0.61));
    const drop = spring(u(strike + 0.12, strike + 0.25));
    const approval = t < 4 ? 2.33 : 4.50;
    const clean = ease(approval, approval + 0.19);
    const issued = outlet(clean);
    const feed = u(assemble + 0.095, assemble + 0.16);
    const tap = ease(4, 4.135);
    const recoil = Math.sin(u(4.13, 4.22) * Math.PI);
    const bounce = ease(4.135, 4.195);
    const toPress = t >= 2 && t < 3;
    const note =
      t < 1
        ? entry(ease(0, 0.105))
        : toPress
          ? inlet(ease(2, 2.1))
          : t >= 4
            ? raw(tap * (1 - bounce))
            : raw(ease(assemble, assemble + 0.1));
    const rejected = entry(1 - ease(4.195, 4.25));
    const squash = Math.max(0.09, 1 - hit);
    const feedH = t < 4 && !toPress ? feed : 0;
    set(get('mask'), 'height', 68 * (1 - feedH));
    const pin = span(0.085, 0.14, 1, 1.025);
    fade('pin', pin);
    // The folded card shows the hatching as it passes under the die, never squashed type.
    fade('written', +!toPress);
    fade('folded', +toPress);
    const pinAt = entry(1);
    const y = note.y + feedH * 60 * slotScale;
    move(
      'note',
      at(note.x + (rejected.x - pinAt.x) * bounce, y + (rejected.y - pinAt.y) * bounce) +
        ` rotate(${t < 1 ? -12 * (1 - pin) : -10 * recoil}) scale(${toPress ? 0.65 : 1} ${toPress ? squash * 0.55 : 1})`,
    );
    fade('note', 1 - u(1.145, 1.16) + span(2, 2.02, 2.15, 2.2) + span(3, 3.02, 3.14, 3.16) + u(4, 4.03));
    const inside = span(assemble + 0.12, assemble + 0.15, assemble + 0.17, assemble + 0.23);
    fade('inside', inside);
    move('inside', at(center, top + 22 + (face - top - 22) * u(assemble + 0.12, assemble + 0.22)));
    fade('legacy', span(3.23, 3.28, 4, 4.02));
    fade('current', span(1.23, 1.28, 3, 3.02) + u(4.77, 4.85));
    fade('plain', span(0.1, 0.2, 1.09, 1.16));
    fade('bold', span(1.18, 1.24, 3, 3.08) + span(3.18, 3.24, 4, 4.07) + u(4.71, 4.8));
    fade('letters', span(0.08, 0.19, 1.19, 1.24) + span(3.05, 3.1, 3.19, 3.24));
    letters.forEach(({ letter, x, y }, i) => {
      const stagger = i / (letters.length - 1);
      const flight = part(build, stagger * 0.38, 0.62 + stagger * 0.38);
      const snap = spring(flight);
      const landX = i < 10 ? center - scale * (100 - i * 8) : palm.x + scale * (i - 16) * 6;
      const dy = (face - y + scale * (((i % 3) - 1) * 17)) * snap - Math.sin(flight * Math.PI) * font * 2;
      const rise = 1 - spring(u(0.05 + stagger * 0.085, 0.135 + stagger * 0.085));
      set(
        letter,
        'transform',
        at((landX - x) * snap, dy + rise * font * 1.7) +
          ` rotate(${flight * (i % 2 ? 1 : -1) * 240} ${x} ${y})`,
      );
    });
    const built = span(assemble + 0.145, assemble + 0.225, second ? 4 : 2, second ? 4.12 : 2.14);
    fade('frame', built);
    const failure = u(assemble + 0.21, assemble + 0.25);
    set(crack, 'opacity', failure);
    fade('hand', built);
    const land = spring(u(assemble + 0.145, assemble + 0.25));
    move(
      'hand',
      at(hand.x + 7 * Math.sin(44 * u(3.23, 3.47)) * (1 - u(3.4, 3.47)), hand.y - 22 * (1 - land)) +
        ` rotate(${second ? 0 : Math.sin(climb * Math.PI * 8) * 9})`,
    );
    fingers(second ? 0 : u(1.22, 1.52), second ? 0 : climb, build);
    fade('read', span(1.66, 1.73, 2, 2.12));
    move('scan', at(0, -21 + 49 * u(1.75, 1.89)));

    move('die', at(0, 39 * hit));
    fade('retry', span(4.27, 4.33, 4.4, 4.44));
    fade('waste', span(strike + 0.125, strike + 0.205, strike + 1, strike + 1.04));
    move('waste', at(0, 22 + 63 * drop) + ` rotate(${19 * (drop - 1)})`);
    move(
      'clean',
      at(issued.x, issued.y + u(approval + 0.19, approval + 0.25) * 25) +
        ` scale(${pressScale + (slotScale - pressScale) * clean} ${slotScale * (1 - 0.95 * u(approval + 0.19, approval + 0.25))})`,
    );
    fade('clean', span(approval - 0.09, approval, approval + 0.21, approval + 0.25));
    fade('stamp', +(t >= 4));
    fade('token', u(0.07, 0.21) * (1 - u(4, 4.09)));
    fade('nonce', u(3, 3.14));
    fade('engraving', u(3, 3.14));
    move('nonce', at(0, -63 * (1 - spring(u(3, 3.24)))));

    move('tick', `rotate(${u(0, 3) * 360 + u(3, 4) * 720})`);
    fade('block', span(3.225, 3.25, 4, 4.04));
    const ring = u(3.47, 3.86);
    move('bell', `rotate(${Math.sin(ring * Math.PI * 8) * 15 * (1 - ring)})`);
    fade('ring', span(3.47, 3.51, 4, 4.04));
    const close = spring(u(4, 4.14)) - ease(4.6, 4.69) + spring(u(4.75, 4.89));
    move('shutter', at(204 * (close - 1), 3 * recoil));
    fade('error', u(4.214, 4.25));
  };
}
