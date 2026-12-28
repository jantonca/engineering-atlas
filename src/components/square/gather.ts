import { ease } from './motion.ts';
import { tester } from './counts.ts';
import { routes, path, starts, testSlot } from './routes.ts';
import { slotAt } from './pickup.ts';
import { finish, scene, stand, visitors, walker, wide, tall, type Draw, type Plan } from './paint.ts';

type Window = typeof wide;
export function time(p: number, startsAt = starts) {
  const beat = startsAt.findLastIndex(start => p >= start);
  const t = (p - startsAt[beat]) / ((startsAt[beat+1] ?? 1) - startsAt[beat]);
  return { beat, t };
}

const pullBack = { x: 48, y: -715, w: 1368, h: 2350 };
export function camera(a: Window, b: Window, p: number) {
  return { x: a.x + (b.x-a.x)*p, y: a.y + (b.y-a.y)*p,
    w: a.w + (b.w-a.w)*p, h: a.h + (b.h-a.h)*p };
}

type Step = ReturnType<ReturnType<typeof path>>;
export function stride(draw: Draw, place: Step, reverse: boolean, height: number, rest = 5) {
  const { x, y, dx, dy, phase, w, moving } = place;
  const s = w / 80;
  const flip = (dx < 0 ? -1 : 1) * (reverse ? -1 : 1);
  const angle = Math.atan2(dy, Math.abs(dx)) * 180 / Math.PI * (reverse ? -1 : 1);
  const degrees = [0, 18, 36, 60, 90].reduce((a,b) => Math.abs(angle) - a > b - Math.abs(angle) ? b : a);
  const key = degrees <= 18 ? 'legs' + (degrees ? Math.sign(angle) : 0) : 'step' + degrees * Math.sign(angle);
  const f = moving ? (Math.round(20 * phase) * (reverse ? -1 : 1) % 20 + 20) % 20 : rest;
  draw((moving ? key : 'legs0') + '-' + f, x, y, s, 1, flip, height);
  return flip;
}

function trial(plan: Plan, rails: number[][], height: number) {
  const [x, y, s] = plan.group[tester];
  const from = { x, y: 590 + (y - 590)*height, w: 80*s };
  const slot = slotAt(rails[1], testSlot, 1);
  const to = {x: slot.x + 20, y: slot.y + 23, w: 55};
  const walk = path(from, to, rails);
  return (draw: Draw, t: number, reverse: boolean) => {
    const p = walk(ease(t, 0, .34));
    const pull = ease(t, .64, .735);
    const spread = ease(t, .735, .85);
    const k = p.w / from.w;
    const dip = Math.sin(ease(t,.345,.43)*Math.PI) + Math.sin(ease(t,.59,.69)*Math.PI);
    draw('testerEcho', p.x, p.y, k, .83);
    draw('shadow', p.x, p.y, k);
    if (spread) draw('echo2', p.x, p.y, p.w/80, .69*spread);
    if (p.moving) {
      const facing = stride(draw, p, reverse, height);
      draw('tester', p.x, p.y, k, 1, -facing, height);
    } else {
      draw('soaked'+tester, p.x, p.y, k, 1, 1, height - .06*dip);
    }
    if (t >= .64 && !spread) {
      draw('folded', slot.x + pull*7, slot.y + pull*14 - Math.sin(Math.PI*pull)*12, slot.s);
    }
    if (spread) {
      const frame = Math.floor(spread*10);
      const key = frame === 10 ? 'open2' : 'unfold2-'+frame;
      draw(key, p.x - 13 + 11*spread, p.y - (32 + 8*spread)*height, p.w/80, 1, 1, height);
    }
  };
}

export const closeView = (phone: boolean) => phone
  ? {x: 108, y: 425, w: 241, h: 417}
  : {x: 69, y: 482, w: 427, h: 235};

export function gather(plan: Plan, phone: boolean) {
  const opening = scene(plan, phone);
  const { journeys, rails, height } = routes(plan, phone);
  const check = trial(plan, rails, height);
  const overview = phone ? pullBack : wide;
  const close = closeView(phone);

  return (draw: Draw, project: (view: Window) => void, progress: number, reverse: boolean) => {
    const { beat, t } = time(progress);
    if (!beat) {
      project(phone ? tall : wide);
      opening(draw, finish, false);
      return;
    }
    const test = beat === 4 ? t : 0;
    const view = beat === 1 && phone ? camera(tall, overview, ease(t, 0, .61))
      : camera(overview, close, ease(test, 0, .34));
    project(view);
    if (phone) draw('square', 0, -740, 1/.7);
    draw('wet', 0, 0);

    const crowd = journeys.map(j => ({initial: j.initial, id: j.id, ...j.at(beat, t)}))
      .filter(p => p.x > view.x-p.w && p.y > view.y-p.w && p.x < view.x+view.w+p.w && p.y < view.y+view.h+1.4*p.w)
      .sort((a,b) => a.y-b.y);
    for (const { x, y, w, id } of crowd) {
      draw('shadow', x, y, w/80);
      if (y >= view.y) draw('echo'+id%5, x, y, w/80, .48 + .044*(id%8));
    }
    for (let y = view.y; y < view.y+view.h; y += 256) {
      for (let x = view.x; x < view.x+view.w; x += 512) draw('rings', x, y, 1, .55);
    }
    rails.forEach((rack,i) => stand(draw, rack, i, rack[4], 1, finish, i === 1 && test >= .64 ? testSlot : -1));
    visitors(draw, plan, finish, height, 1, test ? tester : -1);
    for (const person of crowd) {
      const {x,y,w,id,initial,phase,moving} = person;
      if (beat === 1 && !moving && t < .4) {
        walker(draw, { ...initial, x, y }, finish);
        continue;
      }
      const s = w/80;
      const step = stride(draw, person, reverse && moving, height);
      const facing = moving ? step : Math.sign(initial.p.walk);
      const bob = moving ? -1.2 * Math.cos(phase * 4*Math.PI) : 0;
      draw('cross'+initial.p.coat, x, y + bob*s, s, 1, facing, height);
      const lift = beat === 1 ? ease(t, .1, .35) : 1;
      draw('open'+id%12, x + s*(id%3-1)*5, y + (bob-58-6*lift)*s*height, s*(1-.06*lift), 1, 1, height);
    }
    if (test) check(draw, test, reverse);
    for (let y = view.y; y < view.y+view.h; y += 512) {
      for (let x = view.x; x < view.x+view.w; x += 512) draw('rain',x,y,1,.73);
    }
  };
}
