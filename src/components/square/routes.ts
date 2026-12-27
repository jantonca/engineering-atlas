import { rng } from './art/brush.js';
import { browsers, racks } from './counts.ts';
import { ease } from './motion.ts';
import { finish, pose, type Plan } from './paint.ts';
import { crossing, pickups } from './pickup.ts';

export const starts = [0, .1, .34, .47, .71];
export const testSlot = 5;

type Place = { x: number; y: number; w: number };
const distance = (a: Place, b: Place) => Math.hypot(b.x - a.x, b.y - a.y);
const mix = (a: number, b: number, p: number) => a + (b - a) * p;

// Put the borrowers at the stands they left. Fill the remaining places
// from the nearest stream of people, once, before choosing either camera.
export function membership(plan: Plan) {
  const ids = plan.crowd.map((_, id) => id);
  const result = pickups.reduce((groups, { id, rack }) => {
    groups[rack].push(id);
    return groups;
  }, racks.map(() => [] as number[]));
  const free = ids.filter(id => !pickups.some(p => p.id === id));
  for (const i of [2, 1, 0]) {
    const score = ({x, y}: Place) => i === 2 ? y - .19 * x : x;
    free.sort((a, b) => score(plan.crowd[a]) - score(plan.crowd[b]));
    result[i].push(...free.splice(0, racks[i].total - racks[i].wet - result[i].length));
  }
  return result;
}

// Loose, staggered rows follow the paving. Keep a little air around each rim.
function rows(total: number, columns: number, cx: number, top: number, dx: number, dy: number, slope: number) {
  const random = rng(total);
  const places: Place[] = [];
  const lines = Math.ceil(total / (columns - .75));
  for (let row = 0; row < lines; row++) {
    const edge = row === 0;
    const count = row === lines-1 ? total - places.length
      : Math.round(total/lines + (edge ? -1.7 : .45) + .45*Math.sin(row));
    const sway = .45 * Math.sin(row * 1.5) + (row % 2 ? .22 : -.22);
    for (let i = 0; i < count; i++) {
      const x = cx + (i - (count - 1) / 2 + sway + random(-.14, .14)) * dx;
      const y = top + (row + random(-.19, .19) + .41*Math.sin(i*.65 + row*.31)) * dy + (x - cx) * slope;
      places.push({x, y, w: Math.min(dx, 1.31 * dy) * random(.76, .99)});
    }
  }
  // Nudge close neighbours apart by their projected rim distance, not
  // their shoes. This keeps even the shorter visitors countable.
  for (let pass = 0; pass < 5; pass++) {
    for (let i = 1; i < total; i++) for (let j = 0; j < i; j++) {
      const a = places[i], b = places[j];
      const x = b.x - a.x;
      if (Math.abs(x) > dx) continue;
      const y = b.y - a.y - .8*(b.w-a.w);
      const d = Math.hypot(x, 1.35*y);
      const push = Math.max(0, (.47*(a.w+b.w)-d) / (2*d));
      a.x -= x * push;
      a.y -= y * push;
      b.x += x * push;
      b.y += y * push;
    }
  }
  return places;
}

function assembly(phone: boolean) {
  const answers = browsers[1].total;
  const [near, left, far] = racks.map(r => r.total - r.wet);
  return phone ? [
    rows(near, 9, 1026, 987, 68, 57, -.16),
    rows(left, 9, 375, 759, 62, 55, -.13),
    rows(far, 13, 864, -156, 65, 50, -.1),
    rows(answers, 18, 601, -340, 57, 52, -.09),
  ] : [
    rows(near, 7, 1350, 503, 48, 44, -.14),
    rows(left, 12, 347, 695, 49, 34, -.1),
    rows(far, 15, 842, 158, 45, 36, -.12),
    rows(answers, 23, 571, 130, 47, 32, -.128),
  ];
}

// Clip a stride against the sides of a stand in coordinates parallel to
// its rail. Walk around the nearer end when the direct route is blocked.
export function crosses(a: Place, b: Place, [x, y, s, n, height]: number[]) {
  let lo = 0, hi = 1;
  const along = (p: Place) => p.y - y + (p.x - x) * .28 * height;
  const margin = s * 9 + 5;
  for (const [start, end, min, max] of [
    [a.x, b.x, x - margin, x + n * 27 * s + margin],
    [along(a), along(b), -margin, margin],
  ]) {
    if (start === end) {
      if (start < min || start > max) return false;
    } else {
      const u = (min - start) / (end - start);
      const v = (max - start) / (end - start);
      lo = Math.max(lo, Math.min(u, v));
      hi = Math.min(hi, Math.max(u, v));
    }
  }
  return hi >= lo;
}

function detour(a: Place, b: Place, rack: number[]) {
  const [x, y, s, n, height] = rack;
  const side = (p: Place) => Math.sign(p.y - y + .28 * height * (p.x - x));
  const gap = 22 * s + 14 + Math.abs(Math.sin(a.x*.7))*40;
  const corner = (u: number, face: number) => ({ x: u, y: y - .28 * height * (u - x) + face * gap, w: a.w });
  const choices = [x - gap, x + n * s * 27 + gap].map(u => {
    const entry = corner(u, side(a));
    const exit = corner(u, side(b));
    return { entry, exit, cost: distance(a, entry) + distance(b, exit) };
  });
  const {entry, exit} = choices[0].cost < choices[1].cost ? choices[0] : choices[1];
  return [entry, exit].filter((p, i) => i === 0 || distance(p, entry) > 0);
}

export function path(from: Place, to: Place, rails: number[][]) {
  let points = [from, to];
  for (const rack of rails) {
    points = points.flatMap((p, i) => {
      const next = points[i+1];
      return next && crosses(p, next, rack) ? [p, ...detour(p, next, rack)] : [p];
    });
  }
  const lengths = points.slice(1).map((p, i) => distance(points[i], p));
  const length = lengths.reduce((sum, d) => sum + d, 0);
  return (p: number) => {
    const travel = length * p;
    let d = travel, i = 0;
    while (i < lengths.length - 1 && d > lengths[i]) d -= lengths[i++];
    const a = points[i], b = points[i + 1];
    const f = d / (lengths[i] || 1);
    const w = mix(from.w, to.w, p);
    // The length of a stride changes continuously with the apparent height.
    const phase = (from.w === w ? travel / w : travel * Math.log(w/from.w) / (w-from.w)) / .6;
    return { x: mix(a.x,b.x,f), y: mix(a.y,b.y,f), w, phase,
      dx: b.x - a.x, dy: b.y - a.y, moving: p > 0 && p < 1 };
  };
}

// Match bodies to nearby gaps, preserving the coat and canopy of each id.
function closest(places: Place[], origin: Place) {
  let index = 0;
  for (let i = 1; i < places.length; i++) {
    if (distance(places[i], origin) < distance(places[index], origin)) index = i;
  }
  return places.splice(index, 1)[0];
}

export function routes(plan: Plan, phone: boolean) {
  const height = phone ? 1 : 1.16;
  const rails = plan.racks.map(([x,y,s,n], i) => [
    x, i === 0 ? 590 + (y-590)*height : phone && i === 2 ? y-440 : y, s, n, i ? 1 : height,
  ]);
  const places = assembly(phone);
  const groups = membership(plan);
  const journeys = groups.flatMap((ids, rack) => ids.map(id => {
    const person = crossing({ ...plan.crowd[id], id }, plan.racks, height);
    const initial = pose(person, finish, height);
    const first = { x: initial.x, y: initial.y - (phone && person.y <= 240 ? 440 : 0), w: person.w };
    const byRack = closest(places[rack], first);
    const split = rack ? byRack : { ...byRack, x: byRack.x + (phone ? 0 : 42), y: byRack.y + (phone ? 129 : 0) };
    const browser = closest(places[3], split);
    const gather = path(first, byRack, rails);
    const part = path(byRack, split, rails);
    const merge = path(split, browser, rails);
    const delay = (id * .618 % 1) * .11;
    return { id, rack, initial, first, byRack, split, browser,
      at(beat: number, t: number) {
        const p = ease(t, delay, .53 + delay);
        if (beat < 1) return gather(0);
        if (beat === 1) return gather(p);
        if (beat === 2 && !rack) return part(p);
        if (beat === 2) return gather(1);
        return merge(beat === 3 ? p : 1);
      } };
  }));
  return { journeys, rails, height };
}
