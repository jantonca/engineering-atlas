export const taps = 240;
export const wet = 24;
export const answers = taps - wet;

export function people(server: boolean) {
  return Array.from({ length: server ? answers : taps }, (_, id) => id);
}

export const racks = [
  { name: 'Near rack', total: 80, wet },
  { name: 'Left rack', total: 90, wet: 0 },
  { name: 'Far rack', total: 70, wet: 0 },
];
export const nearDry = racks[0].total - racks[0].wet;
export const browsers = [
  { name: 'In-app browser', total: wet, wet },
  { name: 'Other browsers', total: answers, wet: 0 },
];

// For this example each person makes one eligible attempt. Empty racks
// are counted separately. A different traffic total changes the allowance.
export const days = 30;
export const volume = 60_000;
export const target = 99;
export const allowed = 100 - target;
export const seconds = 10;
export const quick = 4;
export const late = 14;
export const budget = volume * allowed / 100;
export const callPercent = 2;
export const threshold = budget * callPercent / 100;
export const evenRate = days * 24 * callPercent / 100;
export const showerMinutes = 40;
export const recentMinutes = 5;

function sample(misses: number, attempts: number) {
  const percent = misses * 100 / attempts;
  return { misses, attempts, percent, rate: percent / allowed,
    spent: misses * 100 / budget, remaining: budget - misses };
}
export const shower = sample(wet, taps);
export const slow = sample(60, 6000);
export const quiet = sample(1, 1);
export const call = (hour: number, recent: number) => hour >= threshold && recent > 0;
export const onTime = (elapsed: number) => elapsed <= seconds;

export const spans = [
  { name: 'Page', seconds: .1 },
  { name: 'Server', seconds: .3 },
  { name: 'Rack', seconds: 3.4 },
  { name: 'Lock', seconds: .2 },
];
export const checkedTaps = 12;
