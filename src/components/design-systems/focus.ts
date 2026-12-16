import { easeInOut, part } from '../../scripts/scenes';
import { at, rig, set, show, spring, write } from './scene';
import { amber, blue, contrast, copied, graphite, paper } from './palette';

export function focus(svg: SVGSVGElement) {
  const { get, all, small } = rig(svg);
  const dusk = get('dusk'),
    lights = all('light'),
    lamps = all('headlight');
  const surfaces = all('surface'),
    faces = all('face'),
    rings = all('ring'),
    ratios = all('ratio'),
    readings = all('reading'),
    verdicts = all('verdict'),
    knobs = all('knob');
  const hook = get('hook'),
    consoles = all('console'),
    screens = get('screens');
  const coin = get('flip'),
    colour = get('face-colour'),
    mode = get('mode'),
    name = get('mode-name'),
    emblem = get('emblem');
  const copy = get('copy'),
    chain = get('chain'),
    book = get('book'),
    swatch = get('swatch'),
    hex = get('hex'),
    chip = get('blue');
  const press = get('press'),
    die = get('die'),
    plates = get('outputs');
  const slot = get('slot');
  const board = get('board'),
    draft = get('draft'),
    ink = get('ink'),
    pin = get('pin');
  const threads = all('thread');
  const moon = emblem.getAttribute('d')!;
  const sun = 'M-9-9a9 9 0 1 0 18 0a9 9 0 1 0-18 0';
  const size = small ? 1 : 1.33;
  const base = small ? 475 : 80;
  const px = small ? 190 : 540,
    py = small ? 129 : 13;
  return (beat: number) => {
    const t = (a: number, b: number) => part(beat, a, b);
    const ease = (a: number, b: number) => easeInOut(t(a, b));
    const bounce = (a: number, b: number) => spring(t(a, b));
    const night = (beat >= 1.13 && beat < 2.1) || beat >= 4.36;
    const retuned = beat >= 2.23;
    const linked = beat >= 4.46;
    const day = retuned ? blue : copied;
    const shade = ease(1, 1.32) - ease(2, 2.17) + ease(4.23, 4.46);
    set(dusk, 'transform', at((shade - 1) * (small ? 496 : 1210), 0));
    lights.forEach((l) => set(l, 'opacity', shade));
    lamps.forEach((l) => set(l, 'fill', night ? '#fff6b4' : '#28415d'));

    // Pass edge-on before swapping faces. Both sides carry the same name.
    const angle = bounce(1.09, 1.47) - bounce(2.07, 2.34) + bounce(4.32, 4.7);
    const flip = Math.PI * angle;
    set(
      coin,
      'transform',
      `rotate(${Math.sin(flip) * 7}) scale(${Math.max(0.035, Math.abs(Math.cos(flip)))} 1)`,
    );
    set(colour, 'fill', night ? amber : day);
    set(mode, 'fill', night ? graphite : paper);
    set(emblem, 'd', night ? moon : sun);
    write(name, night ? 'Night' : 'Day');

    // One detent moves focus to the light setting and back. The measured ring
    // sits entirely on the flat background, clear of the control and the bezel.
    const turn = ease(1.29, 1.49) - ease(1.65, 1.84);
    rings.forEach((ring, i) => {
      const local = i === 1 && !linked;
      const value = local ? copied : night ? amber : day;
      const bg = night ? graphite : paper;
      const failed = night && local;
      set(surfaces[i], 'fill', bg);
      set(faces[i], 'color', night ? paper : graphite);
      set(ring, 'stroke', value);
      set(ring, 'transform', at(0, i * turn * (small ? 34 : 47)));
      set(knobs[i], 'transform', `rotate(${-57 * (1 - bounce(i * 0.18, i * 0.18 + 0.27)) + i * turn * 47})`);
      set(readings[i], 'color', failed ? '#ff9595' : '#90ffb5');
      set(verdicts[i], 'd', failed ? 'M-5-5L5 5M5-5L-5 5' : 'M-5 0l4 4 7-9');
      write(ratios[i], contrast(value, bg));
    });
    const drop = ease(4.15, 4.31);
    show(copy, drop < 1);
    set(copy, 'transform', at(small ? drop * 270 : 0, drop * 275) + `rotate(${drop * 42})`);

    const enter = ease(3, 3.21),
      exit = ease(4, 4.19);
    const stamping = enter - exit;
    const descend = t(3.22, 3.39);
    const lift = ease(3.41, 3.56);
    const output = bounce(3.4, 3.78);
    const travel = descend ** 2 - lift;
    const feed = ease(3.1, 3.24);
    const close = ease(3.24, 3.38);

    const ty = base + (py + size * 187 - base) * feed;
    show(press, stamping > 0);
    // On the phone the press and the two dashboards share a sliding bench.
    // Keep their edges apart so the press never wipes over the readings.
    const offset = 380 * stamping;
    const origin = small ? at(px + 380 - offset, py) : at(px, py + (1 - stamping) * 540);
    set(press, 'transform', origin + ` scale(${size})`);
    set(die, 'transform', at(0, 64 * travel));
    set(plates, 'transform', at(0, 189 + output * 108));
    if (!small) set(hook, 'transform', at(540, 211 - 345 * stamping));
    consoles.forEach((part, i) => {
      // Sliding avoids laying out scaled SVG text on every frame.
      const dx = small ? -offset : (i ? 125 : -125) * stamping;
      set(part, 'transform', at(Number(part.dataset.x) + dx, Number(part.dataset.y)));
    });
    show(book, close < 1);
    set(slot, 'y', -55 + close * 111);
    set(book, 'transform', at(px, ty) + ` scale(${size})`);
    const flipChip = Math.PI * bounce(2.19, 2.54);
    set(swatch, 'transform', `scale(${Math.abs(Math.cos(flipChip))} 1)`);
    set(screens, 'fill', day);
    set(chip, 'fill', day);
    write(hex, day);

    const appear = bounce(2, 2.22) * (1 - ease(3, 3.09));
    show(chain, appear > 0);
    set(chain, 'transform', at(0, -(1 - appear) * (small ? 158 : 565)));
    const studio = ease(4, 4.21);
    show(board, studio > 0);
    set(board, 'transform', at(small ? -offset : (1 - studio) * 720, 0));
    set(draft, 'fill', night ? graphite : paper);
    set(ink, 'stroke', night ? amber : blue);
    set(pin, 'fill', night ? amber : blue);
    const run = {
      day: (1 - ease(1, 1.1) + ease(2, 2.12)) * (1 - enter),
      night: ease(1.07, 1.24) * (1 - ease(2, 2.13)),
      mile: ease(0, 0.23) * (small ? 1 - ease(3, 3.055) + ease(4.16, 4.24) : 1 - enter + exit),
      design: ease(4.18, 4.3),
      wren: ease(4.3, 4.46),
    };
    for (const thread of threads) {
      const length = run[thread.dataset.thread as keyof typeof run];
      show(thread, length > 0);
      set(thread, 'stroke-dashoffset', 1 - length);
    }
  };
}
