import { ease, type Walker } from './motion.ts';

// These crossings start at a slot. Everyone else has already collected
// a folded umbrella when the shower catches them on the square.
export const pickups = [
  { id: 157, rack: 0, slot: 0, take: 1.16, side: -1, exit: 82 },
  { id: 164, rack: 0, slot: 13, take: 2.06, side: 1, exit: 91 },
  { id: 179, rack: 1, slot: 1, take: 1.32, side: -1, exit: 64 },
  { id: 186, rack: 1, slot: 4, take: 1.82, side: -1, exit: 28 },
  { id: 181, rack: 1, slot: 7, take: 2.26, side: 1, exit: 65 },
  { id: 68, rack: 2, slot: 0, take: 1.12, side: -1, exit: 42 },
  { id: 81, rack: 2, slot: 3, take: 1.56, side: -1, exit: 22 },
  { id: 70, rack: 2, slot: 6, take: 1.95, side: 1, exit: 13 },
  { id: 69, rack: 2, slot: 9, take: 2.35, side: 1, exit: 36 },
];

export function slotAt([x, y, s]: number[], slot: number, height: number) {
  const run = (14 + 27 * slot) * s;
  return { x: x + run, y: y - run * .28 * height, s };
}

export function crossing(p: Walker & {id: number}, racks: number[][], stretch: number) {
  const pickup = pickups.find(o => o.id === p.id);
  if (!pickup) return { ...p, pickup, open: Math.max(3.45, p.open) };
  const { rack, slot, take, exit, side } = pickup;
  const height = rack === 0 ? stretch : 1;
  const [x,y,s] = racks[rack];
  const place = slotAt([x,590+(y-590)*height,s],slot,height);
  return { ...p, pickup: { ...pickup, ...place, height }, w: 80 * s, walk: side, grade: .32 * side,
    turn: take - .4, open: take + .7, leave: 1.8, toRack: -side, exit };
}

export function collect(p: NonNullable<ReturnType<typeof crossing>['pickup']>, t: number) {
  const approach = 1 - ease(t, 0, p.take - .34);
  const leave = ease(t, p.take + 1.26, p.take + 3.1);
  const clear = ease(t, p.take + .28, p.take + .86);
  const stride = p.exit * leave + 15 * p.s * clear;
  return {
    x: p.x + p.side * (19 * p.s + stride + 24 * p.s * approach),
    y: p.y + (26 + 12 * approach) * p.s + stride * .32,
    phase: (stride - 24 * p.s * approach) / (48 * p.s),
  };
}
