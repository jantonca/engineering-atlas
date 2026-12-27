export type Walker = {
  x: number; y: number; w: number;
  walk: number; grade: number; toRack: number;
  turn: number; open: number; leave: number; coat: number;
};

export const ease = (t: number, start: number, end: number) => {
  const p = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return p * p * (3 - p * 2);
};

// Distance along the crossing, in canopy widths. Brake, plant the feet to tap,
// then walk out from under the rim. Use this distance for the foot cycle too.
export function remaining(p: Walker, t: number) {
  const stop = p.turn;
  const start = p.open + .46;
  const walk = Math.max(0, stop - t);
  const out = Math.max(0, Math.min(1, (t - start) / p.leave));
  const approach = (walk < .3 ? walk * walk / .6 : walk - .15) / (stop - .15);
  // At both stops a shoe must be on the ground. Each stride is .6 widths.
  const exit = Math.sign(p.walk) * (Math.abs(p.walk) > 1.4 ? .6 : .3);
  return (p.walk - exit) * approach + exit * (1 - out * out * (3 - 2 * out));
}
