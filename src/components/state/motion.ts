import { part } from '../../scripts/scenes';

/** Anchor an HTML object at the rendered position of a point in an SVG. */
export function pathMotion(object: HTMLElement, path: SVGGeometryElement) {
  const overlay = object.parentElement!;
  const length = path.getTotalLength();
  return (fraction: number) => {
    const matrix = path.getScreenCTM();
    if (!matrix) return;
    const bounds = overlay.getBoundingClientRect();
    const point = path.getPointAtLength(length * fraction).matrixTransform(matrix);
    const zoom = overlay.currentCSSZoom ?? 1;
    const x = (point.x - bounds.left) / zoom - overlay.clientLeft;
    const y = (point.y - bounds.top) / zoom - overlay.clientTop;
    object.dataset.position = String(fraction);
    object.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
}

export function scenePaths(diagram: HTMLElement) {
  const movements = [...diagram.querySelectorAll<HTMLElement>('[data-motion-path]')].map(object => ({
    move: pathMotion(object, diagram.querySelector<SVGPathElement>(object.dataset.motionPath!)!),
    from: Number(object.dataset.from),
    to: Number(object.dataset.to),
  }));
  return (progress: number) => {
    for (const { move, from, to } of movements) move(part(progress, from, to));
  };
}
