// Cumulative cohorts. Each shopper has had the full 24-hour payment window.
export const readings = [
  { day: 2, perGroup: 1000, paidA: 200, paidB: 245 },
  { day: 7, perGroup: 5000, paidA: 1000, paidB: 1050 },
  { day: 14, perGroup: 10000, paidA: 2000, paidB: 2020 },
];
export const finalReading = readings[readings.length - 1];
export const repeatedEventsB = 180;
export const count = (n: number) => n.toLocaleString('en-US');
export const signed = (n: number, digits = 1) => (n > 0 ? '+' : '') + n.toFixed(digits).replace('-', '−');

// Large-sample, two-sided interval for two independent shopper proportions.
export function difference({ perGroup, paidA, paidB }: (typeof readings)[number]) {
  const a = paidA / perGroup;
  const b = paidB / perGroup;
  const points = 100 * (b - a);
  const margin = 1.96 * 100 * Math.sqrt((a * (1 - a) + b * (1 - b)) / perGroup);
  return { points, low: points - margin, high: points + margin };
}
