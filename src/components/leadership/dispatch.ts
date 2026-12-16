import { part, easeInOut, easeOut } from '../../scripts/scenes';
import { rig, at, show, set, write } from './scene';

export function dispatch(svg: SVGSVGElement) {
  const { get, all, path, small } = rig(svg);
  const cold = path('cold'),
    post = path('post'),
    road = path('van');
  const shutters = all('shutter'),
    nights = all('night');
  const move = (key: string, pose: string) => set(get(key), 'transform', pose);
  return (p: number) => {
    const step = (a: number, b: number) => part(p, a, b);
    const close = step(4.54, 4.84);
    const pause = small ? 0.449 : 0.64;
    const card = post(pause * easeOut(step(3, 3.2)) + (1 - pause) * easeInOut(step(3.39, 3.62)));
    const frost = cold(step(0, 0.46));
    const van = road(step(1.28, 1.77) ** 2);
    move('frost-post', frost);
    show(get('frost-post'), p < 0.46);
    shutters.forEach((el, i) => {
      const start = small ? [0.4, 0.22, 0.06][i] : [0.08, 0.23, 0.36][i];
      const drop = step(start, start + 0.16);
      show(el, drop > 0);
      set(el, 'transform', `scale(1 ${easeOut(drop)})`);
    });
    write(shutters[2].lastElementChild!, close > 0.6 ? 'Feed ✓' : 'Hold');
    move('van', van);
    const gate = step(0.13, 0.42) - step(1.12, 1.28);
    show(get('barrier'), gate > 0);
    move('barrier', `rotate(${(1 - gate) * -87} -108 4)`);
    const attach = step(1, 1.32);
    show(get('trade-book'), attach > 0 && close < 0.91);
    move('trade-book', at(0, 76 * (1 - attach) + 400 * close ** 2));
    move('union', at(-26 * (attach - close), 0));
    const swing = (t: number) => Math.sin(12 * t) * (1 - t) ** 2;
    const turn = easeInOut(close);
    move(
      'string',
      `translate(0 ${(1 - easeOut(attach)) * 370}) rotate(${(small ? 11 : 15) * swing(step(1.04, 1.81)) - 6 * swing(step(4.47, 4.88))})`,
    );
    show(get('string'), attach > 0);
    move('tag', `scale(${Math.abs(Math.cos(Math.PI * turn))} 1)`);
    show(get('front'), turn < 0.32);
    show(get('closed'), turn > 0.68);
    const fault = step(2, 2.21) - step(3, 3.16);
    move('needle', `rotate(${58 - 124 * easeInOut(fault)})`);
    const minutes = Math.floor(10 * step(2.08, 2.49));
    write(get('minutes'), `${p >= 3 ? 0 : minutes} min`);
    const ring = step(2.52, 2.87);
    move('alarm', `rotate(${15 * Math.sin(26 * ring) * (1 - ring)})`);
    show(get('ring'), ring > 0 && ring < 1);
    set(get('oncall'), 'opacity', step(2.52, 2.64) - step(3, 3.11));
    move('mail', card);
    show(get('mail'), p > 3 && p < 3.61);
    write(get('day'), `Day ${Number(p >= 3.65) + Number(p >= 3.75)}`);
    move('heated', at(0, 39 * (1 - easeOut(step(3.75, 3.86)))));
    nights.forEach((pair, i) => {
      const t = step(4 + i * 0.146, 4.23 + i * 0.146);
      set(pair, 'transform', at(0, i * 90 + 350 * (1 - easeOut(t))));
    });
  };
}
