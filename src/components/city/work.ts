// Inputs come before their users in the serial build.
export const parts = {
  fade: 'Fade rule',
  clock: 'Clock',
  reader: 'Message reader',
  software: 'Lamp software',
  simulator: 'Lamp simulator',
  map: 'Street map',
  control: 'Control room',
  repair: 'Repair app',
};
export type Part = keyof typeof parts;
export const order = Object.keys(parts) as Part[];
export const minutesPerPart = 5;
export const arrows: [Part, Part][] = [
  ['fade', 'software'], ['clock', 'software'], ['reader', 'software'],
  ['software', 'simulator'], ['clock', 'control'], ['map', 'control'], ['map', 'repair'],
];

// Each step follows one more arrow. Parts reached twice still build only once.
export function affected(change: Part) {
  const steps = new Map<Part, number>([[change, 0]]);
  for (const [part, depth] of steps) {
    for (const [input, user] of arrows) {
      if (input === part && !steps.has(user)) steps.set(user, depth + 1);
    }
  }
  return { steps, count: steps.size, minutes: steps.size * minutesPerPart };
}

export function time(minutes: number) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return pad(9 + Math.floor(minutes / 60)) + ':' + pad(minutes % 60);
}

export function duration(minutes: number) {
  if (minutes === 60) return '1 hour';
  const hours = minutes >= 60 ? Math.floor(minutes / 60) + ' h ' : '';
  return hours + minutes % 60 + ' min';
}

// Separate the numerals from their units so the units stay put as the digits change.
export function waitReading(minutes: number, counting = false) {
  if (minutes === 60 && !counting) return ['1', ' hour', '', ''];
  const h = Math.floor(minutes / 60), m = minutes % 60;
  const showMinutes = !h || m > 0;
  return [h ? String(h) : '', h ? ' h' : '', showMinutes ? (h ? ' ' : '') + m : '', showMinutes ? ' min' : ''];
}

export const normalWait = 320;
export const shortWait = 60;
export const buildTime = order.length * minutesPerPart;
export const shortBuild = affected('fade').minutes;
export const jobs = ['Write the repair', 'Wait for a review', 'Review', 'Build and test', 'Install in the lamps'];

export function schedule(build = buildTime, wait = normalWait) {
  const lengths = [20, wait, 20, build, 80];
  const at = [0];
  for (const minutes of lengths) at.push(at[at.length - 1] + minutes);
  const end = at[at.length - 1];
  return { lengths, at, end, saved: buildTime - build + normalWait - wait };
}
export const day = schedule();

// The first pass through the day shows only the minutes already spent.
export function elapsed(minute: number, phase: number) {
  return Math.max(0, Math.min(day.lengths[phase], minute - day.at[phase]));
}
