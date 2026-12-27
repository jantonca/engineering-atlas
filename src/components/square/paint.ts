import { rng } from './art/brush.js';
import { answers, people, tester } from './counts.ts';
import { collect, crossing, pickups, slotAt } from './pickup.ts';
import { ease, remaining, type Walker } from './motion.ts';

export const finish = 7;
export const wide = { x: 0, y: 0, w: 1600, h: 1000 };
export const tall = { x: 660, y: -145, w: 620, h: 1170 };
export type Draw = (key: string, x: number, y: number, scale?: number, opacity?: number, flip?: number, height?: number) => void;
type Route = ReturnType<typeof crossing>;
export type Plan = { crowd: Walker[]; group: number[][]; racks: number[][] };

export function pose(p: Route, t: number, stretch: number) {
  const spread = (t - p.open) / .48;
  if (p.pickup) return { ...collect(p.pickup, t), spread, p, stretch };
  const distance = remaining(p, t);
  const x = p.x - p.w * distance;
  const y = p.y + p.w * (.73 - p.grade * distance + (stretch - 1) * .39 * (1 - p.y / 1000));
  const phase = 2 - Math.abs(distance) / .6 + (p.id % 2) / 2;
  return { x, y, phase, spread, p, stretch };
}

export function walker(draw: Draw, { x, y, phase, spread, p, stretch }: ReturnType<typeof pose>, t: number) {
  const { w, id, grade, turn, coat } = p;
  const s = w / 80;
  const facing = p.pickup && t < turn ? p.toRack : Math.sign(p.walk);
  const bob = -1.2 * Math.cos(phase * 4 * Math.PI);
  const hold = spread < .78;
  const turning = Math.abs(spread - .78) < .16 && facing !== p.toRack;
  const body = turning ? 'turn' : p.pickup && t > turn && t < p.pickup.take ? 'tap' : 'cross';
  const feet = (Math.round(phase * 20) + 80) % 20;
  draw('legs' + Math.sign(grade * facing) + '-' + feet, x, y, s, 1, facing, stretch);
  draw(body + coat, x, y + bob * s, s, 1, hold ? p.toRack : facing, stretch);
  if (spread < 0) {
    const source = p.pickup;
    if (source && t < source.take) return;
    const pull = source ? ease(t, source.take, source.take + .38) : 1;
    const raise = ease(t, p.open - .33, p.open);
    const handX = x + p.toRack * s * (15 + 3 * raise);
    const handY = y + stretch * s * (6 - 16 * raise);
    const gripX = source ? source.x + (handX - source.x) * pull : handX;
    const gripY = source ? source.y + (handY - source.y) * pull - 15 * Math.sin(pull * Math.PI) * s : handY;
    draw('folded', gripX, gripY, s * (1 - .36 * pull + .11 * raise), 1, 1, stretch);
    return;
  }
  const frame = Math.min(10, Math.floor(spread * 11));
  const shift = (id % 3 - 1) * 5 + Math.sin(1.74 * t + id) * 1.35;
  const rise = 6 * (1 - ease(spread, 0, .68));
  const key = frame === 10 ? 'open' + id % 12 : 'unfold' + id % 12 + '-' + frame;
  draw(key, x + s * (shift + 2.4 * rise * p.toRack), y + s * (bob + rise - 58) * stretch, s, 1, 1, stretch);
}

export function stand(draw: Draw, rack: number[], index: number, height: number, wet: number, t: number, released: number | number[] = -1) {
  const [x, base, s, n] = rack;
  if (wet > 0) draw('mirror' + n, x, base, s, wet, 1, height);
  draw('rail' + n, x, base, s, 1, 1, height);
  for (let i = 0; i < n; i++) {
    if ((Array.isArray(released) ? released.includes(i) : i === released) || pickups.some(o => o.rack === index && i === o.slot && t >= o.take)) continue;
    const at = slotAt([x, base, s], i, height);
    draw('folded', at.x, at.y, s, 1, 1, height);
    if (wet) draw('glint', at.x, at.y, s, wet, 1, height);
  }
}

export function visitors(draw: Draw, plan: Plan, t: number, stretch: number, wet: number, absent = -1) {
  const project = (y: number) => 590 + (y - 590) * stretch;
  const group = people(false).slice(answers).map(id => id - answers);
  if (wet > 0) draw('tourEcho', 0, project(0), 1, wet * .83, 1, stretch);
  if (absent !== tester && wet) draw('testerEcho', plan.group[tester][0], project(plan.group[tester][1]), 1, wet * .83, 1, stretch);
  for (const id of group) {
    if (id === absent) continue;
    const [x, y, s] = plan.group[id];
    const soaked = t > 1.64 + (id * .39 % 1);
    draw('shadow', x, project(y), s);
    const weight = 1 + wet * Math.sin(t * 1.72 + id) * .015;
    draw((soaked ? 'soaked' : 'guest') + id, x, project(y), 1, 1, 1, stretch * weight);
  }
  if (t > 2.18) draw('jacket', 0, project(0), 1, 1, 1, stretch);
}

// The phone is a closer view from the same window. Leave sky reflected in
// the top slabs for the copy, and keep the tour and its rack at full size.
export function scene(plan: Plan, phone: boolean, stretch = phone ? 1 : 1.16) {
  const view = phone ? tall : wide;
  const crowd = people(true).map(id => crossing({ ...plan.crowd[id], id }, plan.racks, stretch))
    .filter(p => !phone || (p.y > 240 && p.x > 480 && p.x < 1470));
  const project = (y: number) => 590 + (y - 590) * stretch;
  const random = rng(1097);
  const drops = Array.from({ length: phone ? 65 : 145 }, () => ({
    x: view.x + random(0, view.w), y: view.y + random(0, view.h),
    at: random(),
  }));

  return (draw: Draw, t: number, server: boolean) => {
    const wet = ease(t, .88, 3.85);
    const rain = ease(t, 1.22, 3.16);
    const walkers = crowd.map(p => pose(p, t, stretch));
    if (wet < 1) draw('dry', 0, 0);
    if (wet > 0) draw('wet', 0, 0, 1, wet);

    for (const { p, x, y, spread } of walkers) {
      draw('shadow', x, y, p.w / 80);
      if (spread > 0) draw('echo' + p.id % 5, x, y, p.w / 80, (.48 + .044 * (p.id % 8)) * wet * ease(spread, 0, .82));
    }
    if (t > .85) {
      for (const {x, y, at} of drops) {
        const age = (t - .85 - at) * 1.4;
        if (age < 0) continue;
        const f = age % 1;
        if (age < 1) draw('drop', x, y, (phone ? .94 : .5) + f, 1 - f * f);
        else draw('ring', x, y, .35 + f, (1 - f) * .57);
      }
      if (rain) {
        for (let y = view.y; y < view.y + view.h; y += 256) {
          for (let x = view.x; x < view.x + view.w; x += 512) draw('rings', x, y, 1, rain * .57);
        }
      }
    }
    plan.racks.forEach(([x, y, s, n], i) => {
      if (phone && i !== 0) return;
      stand(draw, [x, i ? y : project(y), s, n], i, i ? 1 : stretch, wet, t);
    });
    if (!server) visitors(draw, plan, t, stretch, wet);
    for (const person of walkers) walker(draw, person, t);
    if (!rain) return;
    const offset = t * 936;
    for (let y = view.y + offset % 512 - 512; y < view.y + view.h; y += 512) {
      for (let x = view.x - offset * .34 % 512; x < view.x + view.w; x += 512) {
        draw('rain', x, y, 1, rain * .82);
      }
    }
  };
}
