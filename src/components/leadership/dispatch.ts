import { part, easeInOut, easeOut } from '../../scripts/scenes';
import { rig, at, set, show, write } from './scene';

export function dispatch(svg: SVGSVGElement) {
  const { get, all, path, small } = rig(svg);
  const cold = path('cold'),
    post = path('post'),
    road = path('van');
  const shutters = all('shutter'),
    pages = all('page');
  const tickets = all('match'),
    routes = tickets.map((_, i) => path('match' + i)),
    ticks = all('tick');
  const move = (key: string, pose: string) => set(get(key), 'transform', pose);
  return (p: number) => {
    const step = (a: number, b: number) => part(p, a, b);
    const slide = (a: number, b: number) => easeInOut(step(a, b));
    const frost = cold(step(0, 0.44));
    const paused = small ? 0.18 : 0.5;
    const card = post(paused * easeOut(step(3.08, 3.55)) + (1 - paused) * slide(3.63, 3.745));
    const van = road(step(1.3, 1.77) ** 2 - slide(2, 2.36) + step(4.68, 4.875) ** 2);
    const pairs = routes.map((route, i) => {
      const start = 4 + 0.166 * Math.floor(i / 2);
      const t = step(start, start + 0.145);
      return { pos: route(easeOut(t)), visible: t > 0, check: step(start + 0.134, start + 0.186) };
    });
    move('frost-post', frost);
    show(get('frost-post'), p < 0.44);
    shutters.forEach((el, i) => {
      const start = 0.095 + i * 0.14,
        t = step(start, start + 0.16);
      show(el, t > 0);
      set(el, 'transform', `scale(1 ${easeOut(t)})`);
    });
    const close = step(4.52, 4.73);
    write(shutters[2].lastElementChild!, close > 0.6 ? 'Feed ✓' : 'Hold');
    move('van', van);
    move('cargo', at(870 * slide(3.79, 3.996), 0));
    const gate = step(0.18, 0.42) - step(1.12, 1.28);
    show(get('barrier'), gate > 0);
    move('barrier', `rotate(${(1 - gate) * -87} -108 4)`);
    const attach = step(1, 1.29),
      remove = step(4.64, 4.81);
    show(get('trade-book'), attach > 0 && remove < 1);
    move('trade-book', `${at(84 * (1 - attach), -136 * (1 - attach) + 521 * remove ** 2)} rotate(${-23 * remove})`);
    show(get('mark'), p >= 4);
    set(get('mark'), 'cx', 54 * (step(4.14, 4.18) + step(4.303, 4.343) - 1));
    const swing = (t: number) => Math.sin(12 * t) * (1 - t) ** 2;
    const turn = easeInOut(close);
    move(
      'string',
      `translate(0 ${(1 - easeOut(attach)) * 370}) rotate(${(small ? 11 : 15) * swing(step(1.04, 1.81)) - 5 * swing(step(4.49, 4.87))})`,
    );
    show(get('string'), attach > 0);
    move('tag', `scale(${Math.abs(Math.cos(Math.PI * turn))} 1)`);
    show(get('front'), turn < 0.32);
    show(get('closed'), turn > 0.68);
    const fault = slide(2, 2.18) - slide(3, 3.13);
    move('needle', `rotate(${58 - 124 * fault})`);
    const minutes = Math.floor(10 * step(2.05, 2.38));
    write(get('minutes'), `${p >= 3 ? 0 : minutes} min`);
    const ring = step(2.39, 2.88);
    move('alarm', `rotate(${21 * Math.sin(22 * ring) * (1 - ring)})`);
    show(get('ring'), ring > 0 && ring < 1);
    set(get('oncall'), 'opacity', step(2.39, 2.46) - step(3, 3.11));
    // Turn the card edge-on just enough to fit through the brass slot.
    move('mail', card + ` scale(${1 - 0.19 * slide(3.63, 3.69)} 1)`);
    show(get('mail'), p > 3 && p < 3.745);
    pages.forEach((sheet, i) => {
      const turn = i === 0 ? 0 : step(3.742 + 0.042 * (2 - i), 3.8 + 0.042 * (2 - i));
      show(sheet, turn < 1);
      set(sheet, 'transform', `translate(${-68 * turn} ${129 * turn * turn}) rotate(${turn * 71} 0 -36)`);
    });
    const ink = step(3.838, 3.893);
    set(get('ink'), 'width', 170 * ink);
    show(get('quill'), ink > 0 && ink < 1);
    move('quill', at(-85 + 170 * ink, 51 + 5 * Math.sin(27 * ink)));
    tickets.forEach((ticket, i) => {
      show(ticket, pairs[i].visible);
      set(ticket, 'transform', pairs[i].pos);
      set(ticks[i], 'stroke-dashoffset', 1 - pairs[i].check);
    });
  };
}
