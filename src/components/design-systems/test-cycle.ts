import { part, easeInOut } from '../../scripts/scenes';
import { at, rig, set, show, write } from './scene';
import { position } from './rig';

export function testCycle(svg: SVGSVGElement) {
  const { get, all, small, path } = rig(svg);
  const { x, y, s, phoneX, phoneY } = position(small);
  const bench = get('bench'),
    card = get('card'),
    cables = all('cable'),
    pins = all('pin-line'),
    roll = get('roll'),
    result = get('result');
  const probes = all('probe'),
    checks = all('check'),
    bars = all('light-bar'),
    wave = get('wave'),
    flash = get('flash'),
    snap = get('snap');
  const web = get('web'),
    shell = get('shell'),
    name = get('car-name'),
    state = get('state'),
    arc = get('arc'),
    wires = get('wires');
  const extra = get('extra'),
    hot = get('hot'),
    cut = get('cut'),
    haptic = get('haptic');
  const compare = get('comparison'),
    phone = get('handset'),
    handles = all('handle'),
    switches = all('switch');
  const yard = get('yard'),
    profile = get('saved'),
    walker = get('walker'),
    legs = all('leg'),
    save = path('save'),
    read = path('read'),
    value = get('value'),
    latch = get('latch'),
    locked = get('locked');
  const pass = 'M-6 0l4 5 9-11',
    fail = 'M-6-6L6 6M-6 6L6-6';
  return (b: number) => {
    const e = (a: number, z: number) => easeInOut(part(b, a, z));
    const swap = e(2, 2.18),
      native = e(3, 3.23),
      morning = part(b, 3.96, 4.24) ** 2 * (3 - 2 * part(b, 3.96, 4.24));
    show(bench, morning < 1);
    set(bench, 'transform', at(-morning * (small ? 380 : 1080), 0));
    const cardX = small ? 190 : 831 - 76 * native,
      cardY = small ? 427 : 256;
    const cardScale = small ? 1 : 1.02;
    // Move the card, keeping the printed type at one size through the slide.
    set(card, 'transform', at(cardX, cardY) + ` scale(${cardScale})`);
    const harness = small
      ? 'M34 276Q11 276 11 331Q11 350 44 350 M345 271Q371 274 371 330Q371 350 339 350'
      : `M590 266Q655 407 ${cardX - 147} 309M${cardX + 135} 317Q982 409 ${1021 - native * 35} ${463 - native * 157}`;
    cables.forEach((c) => set(c, 'd', harness));
    pins.forEach((pin, i) => {
      const slide = e(0.12 * i, 0.12 * i + 0.21);
      set(pin, 'transform', at((1 - slide) * -26, 0) + ` scale(${slide} 1)`);
    });
    const isArc = b >= 2.09;
    set(web, 'transform', at(180 + Math.sin(Math.PI * swap) * 420 - 405 * native, 132));
    write(name, isArc ? 'Oriel Arc' : 'Vantry Mile');
    set(shell, 'fill', isArc ? 'var(--oriel)' : 'var(--vantry)');
    show(arc, isArc);
    show(wires, isArc && b < 3.02);
    const broken = b >= 2.4 && b < 2.72;
    const pulse = (a: number, z: number) => Math.sin(Math.PI * part(b, a, z));
    const travel = [
      pulse(1.02, 1.19) + pulse(2.18, 2.29) + pulse(3.27, 3.48),
      pulse(1.22, 1.41) + pulse(2.3, 2.48) + pulse(2.69, 2.86),
      pulse(1.45, 1.64),
      pulse(1.65, 1.82) + pulse(3.53, 3.76),
    ];
    const spoken = (b >= 1.68 && b < 2) || (b >= 3.55 && b < 4);
    show(wave, spoken);
    show(flash, pulse(1.69, 1.83) + pulse(2.15, 2.28) > 0.1);
    show(snap, (b >= 1.73 && b < 2.04) || b >= 2.2);
    const checked =
      b >= 3
        ? [3.4, Infinity, Infinity, 3.62]
        : b >= 2
          ? [2.24, 2.38, Infinity, Infinity]
          : [1.11, 1.31, 1.54, 1.73];
    probes.forEach((p, i) => {
      const move = travel[i];
      set(p, 'transform', at(0, -move * 13) + (i === 1 ? ` rotate(${move * 47})` : ''));
      const active = b >= checked[i],
        error = i === 1 && broken;
      set(bars[i], 'stroke', active ? (error ? '#ff7569' : '#63ffd5') : '#4c5d70');
      set(checks[i], 'stroke', error ? '#ff7569' : '#63ffd5');
      set(checks[i], 'd', active ? (error ? fail : pass) : '');
    });
    // Each input starts a fresh example with the same off state.
    const reset = (a: number) => e(a, a + 0.042);
    const count =
      reset(1.07) -
      reset(1.19) +
      reset(1.27) -
      reset(1.41) +
      reset(1.5) -
      reset(2) +
      reset(2.2) -
      reset(2.27) +
      reset(2.33) +
      reset(2.4) -
      reset(2.71) -
      reset(3) +
      reset(3.33);
    set(roll, 'transform', at(0, -40 * count));
    set(result, 'transform', at(76, 0) + ' scale(1.55)');
    set(result, 'd', count < 0.9 ? '' : broken ? fail : pass);
    set(result, 'stroke', broken ? '#ff8063' : '#79ffaf');
    const on = 1 - Math.abs(1 - count);
    write(state, on > 0.5 ? 'Switch · On' : 'Switch · Off');
    handles.forEach((handle, i) => {
      const v = i ? e(3.31, 3.42) : on;
      set(handle, 'cx', 34 * v - 17);
      set(switches[i], 'fill', v > 0.5 ? (i ? '#35af62' : '#057e76') : '#5d6978');
    });
    const fall = e(2.59, 2.72),
      reconnect = e(2.6, 2.73);
    show(extra, isArc && fall < 1 && b < 3);
    set(hot, 'stroke', b >= 2.35 ? '#ffeb74' : '#ff574d');
    set(hot, 'stroke-width', b >= 2.35 ? 7 : 4);
    set(extra, 'transform', at(0, fall * 362) + `rotate(${fall * 32} 220 216)`);
    set(haptic, 'd', `M102 189Q131 ${213 + reconnect * 16} ${139 + 119 * reconnect} ${203 - 14 * reconnect}`);
    show(cut, b >= 2.5 && b < 2.66);
    set(cut, 'transform', at(228, 216 - 244 * (1 - e(2.5, 2.59) + e(2.61, 2.66))));
    show(compare, native > 0);
    set(
      compare,
      'transform',
      at((small ? 102 : 987) + 450 * (1 - native), small ? 139 : 250) + ` scale(${small ? 1 : 1.1})`,
    );
    const sx = x + s * (small ? 252 : 180),
      sy = y + s * 132;
    set(
      phone,
      'transform',
      at(
        sx + (phoneX - sx) * morning,
        sy + (phoneY - sy) * morning - 38 * Math.sin(morning * Math.PI) - 420 * (1 - native),
      ) + ` scale(${s})`,
    );
    show(yard, morning > 0);
    set(yard, 'transform', at((small ? 380 : 1080) * (1 - morning), 0));
    set(value, 'transform', b < 4.48 ? save(e(4.24, 4.39)) : read(e(4.48, 4.64)));
    show(value, b >= 4.24);
    show(profile, b >= 4.39);
    const walk = e(4.61, 4.84),
      stride = Math.sin(walk * Math.PI * 6);
    set(
      walker,
      'transform',
      at((small ? 270 : 905) + walk * (small ? 68 : 119), (small ? 464 : 414) - Math.abs(stride) * 4),
    );
    legs.forEach((leg, i) => set(leg, 'transform', `rotate(${(i ? 1 : -1) * (11 + stride * 19)} 0 -33)`));
    set(latch, 'd', `M-14-8V-27a14 14 0 0 1 28 0v${19 * e(4.66, 4.77)}`);
    show(locked, b >= 4.77);
  };
}
