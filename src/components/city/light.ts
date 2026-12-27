import type { Street } from './lamps';

export function smooth(value: number, start: number, end: number) {
  const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

export function opacity(node: HTMLElement | SVGElement, alpha: number) {
  const value = String(+alpha.toFixed(3));
  if (node.style.opacity !== value) node.style.opacity = value;
}

// A street's plate includes its lamps, the spill on the walls and its reflection.
export function lights(root: HTMLElement) {
  const streets = [...root.querySelectorAll<HTMLImageElement>('[data-street]')];
  const skylight = root.querySelector<SVGElement>('[data-skylight]')!;
  return (level: (street: Street, index: number) => number, sky = 1) => {
    streets.forEach((node, index) => {
      const street = node.dataset.street as Street;
      const light = level(street, index);
      opacity(node, light);
      if (street === 'climb') opacity(skylight, sky * (1 - light));
    });
  };
}
