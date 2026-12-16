// The lesson compares the outline with the flat surface on both sides of it.
export const paper = '#F6F4EF';
export const graphite = '#15191F';
export const copied = '#2457C5';
export const blue = '#1F4FB8';
export const amber = '#FFC65C';

function luminance(hex: string) {
  const [r, g, b] = hex
    .slice(1)
    .match(/../g)!
    .map((pair) => {
      const v = parseInt(pair, 16) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(ring: string, surface: string) {
  const a = luminance(ring),
    b = luminance(surface);
  return ((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(2) + '∶1';
}
