export const taps = 240;
export const wet = 24;
export const answers = taps - wet;

export function people(server: boolean) {
  return Array.from({ length: server ? answers : taps }, (_, id) => id);
}
