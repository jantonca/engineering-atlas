// The order follows the streets from the water up to the dome.
// The two streets that stay dark on Monday try Tuesday's repair first.
export const first = ['pass', 'cut'] as const;
export const streets = [
  ...first, 'bridge', 'shore', 'quay', 'gate', 'fountain', 'park', 'lower', 'climb', 'square', 'arc',
  'west', 'cross', 'bend', 'spine', 'market', 'east', 'terrace', 'upper', 'garden', 'steps', 'abbey', 'crown',
] as const;
export type Street = typeof streets[number];
export type Fault = 'rule' | 'clock';
export type Repair = 'flag' | 'version';
export type Message = '18:30' | 'sunset';

// The opening clock rounds minutes since 17:00. Switch on at the first frame marked 18:30.
export function openingLight(street: Street, minute: number, two: boolean) {
  return two && Math.round(minute) >= 90 && !first.some(id => id === street) ? 1 : 0;
}

export function recovery(fault: Fault, repair: Repair) {
  if (repair === 'version') return 'street by street';
  return fault === 'rule' ? 'at once' : 'dark';
}

// A release changes the flag. Nothing runs until the lamps reach 18:30.
export function rollout(street: Street, released: 0 | 2 | 8 | 24, dusk: boolean) {
  if (!dusk) return 'off';
  return streets.indexOf(street) < released ? 'fade' : 'switch';
}

export const rolloutBeats = [0, .11, .22, .34, .53, .765];

export function rolloutAt(p: number) {
  const [, release, evening, tuesdayDusk, wednesday, thursday] = rolloutBeats;
  const released = p >= thursday ? 24 : p >= wednesday ? 8 : p >= release ? 2 : 0;
  const day = released === 24 ? 'Thursday' : released === 8 ? 'Wednesday' : 'Tuesday';
  const dusk = released === 24 ? thursday + .09 : released === 8 ? wednesday + .09 : tuesdayDusk;
  const minutes = Math.floor(30 * Math.max(0, 1 + (p - dusk) / .075));
  const time = p >= dusk ? '18:30' : p >= evening ? '18:' + String(minutes).padStart(2, '0') : '14:00';
  // Even the first step of a successful fade must look different from Monday's failure.
  const glow = released === 24 ? .45 : .32;
  const fade = p < dusk ? 0 : glow + (1 - glow) * Math.min(1, (p - dusk) / .105);
  return { released, day, time, dusk, fade } as const;
}

export function understands(message: Message, updated: boolean) {
  return message === '18:30' || updated;
}
