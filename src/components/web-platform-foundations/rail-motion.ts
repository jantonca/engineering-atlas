/** Place a prop on the path through screen space so nested SVG transforms agree. */
export function followRail(object: SVGGraphicsElement, path: SVGPathElement, distance: number) {
  const point = path.getPointAtLength(distance);
  const pathToScreen = path.getScreenCTM();
  const objectToScreen = (object.parentElement as unknown as SVGGraphicsElement).getScreenCTM();
  if (!pathToScreen || !objectToScreen) return;
  const anchor = new DOMPoint(point.x, point.y).matrixTransform(pathToScreen).matrixTransform(objectToScreen.inverse());
  object.setAttribute('transform', `translate(${anchor.x} ${anchor.y})`);
}
