export const tester = 8;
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
