// Map a point through screen space so a route can live in a different SVG group
// from its moving piece. The parent may have its own translation or viewBox.
export function svgTraveller(path: SVGPathElement, object: SVGGraphicsElement) {
  const length = path.getTotalLength();
  const parent = object.parentElement as SVGGraphicsElement | null;
  return {
    point(fraction: number) {
      return path.getPointAtLength(length * fraction);
    },
    place(fraction: number) {
      const screen = this.point(fraction).matrixTransform(path.getScreenCTM()!);
      const local = screen.matrixTransform(parent!.getScreenCTM()!.inverse());
      object.setAttribute('transform', `translate(${local.x} ${local.y})`);
      object.dataset.fraction = String(fraction);
      return local;
    },
  };
}
