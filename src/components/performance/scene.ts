import { beats, motion, scrollScene } from '../../scripts/scenes';

export function theatreScene(name: string, render: (scene: HTMLElement, progress: number, step: number, range: { start: number; end: number }) => void) {
  const scene = document.querySelector<HTMLElement>(`[data-performance-scene="${name}"]`);
  if (!scene) return;
  const captions = [...scene.querySelectorAll<HTMLElement>('.beats > li')];
  const starts = captions.map((caption) => Number(caption.dataset.start));
  const setBeat = beats(scene.querySelector('.beats'), starts);
  const views = [...scene.querySelectorAll<HTMLElement>('[data-scene-view]')];
  const cues = [...scene.querySelectorAll<HTMLElement>('[data-cue]')];
  let previous = -1;

  scrollScene(scene, (progress) => {
    const step = starts.findLastIndex((start) => progress >= start);
    if (step !== previous) {
      scene.dataset.step = String(step);
      setBeat(progress);
      views.forEach((view) => { view.hidden = Number(view.dataset.sceneView) !== step; });
      cues[previous]?.removeAttribute('aria-current');
      cues[step]?.setAttribute('aria-current', 'step');
      if (motion()) captions.forEach((caption, i) => { caption.inert = i !== step; });
      previous = step;
    }
    render(scene, progress, step, { start: starts[step], end: starts[step + 1] ?? 1 });
  });
}

/** Move an SVG prop in its parent’s coordinates, including any viewBox and nested transforms. */
export function followPath(prop: SVGGElement, path: SVGPathElement, progress: number) {
  const pathToScreen = path.getScreenCTM();
  const parentToScreen = (prop.parentElement as unknown as SVGGraphicsElement).getScreenCTM();
  if (!pathToScreen || !parentToScreen) return;
  const point = path.getPointAtLength(path.getTotalLength() * progress);
  const anchor = point.matrixTransform(pathToScreen).matrixTransform(parentToScreen.inverse());
  prop.setAttribute('transform', `translate(${anchor.x} ${anchor.y})`);
  prop.dataset.pathProgress = String(progress);
}
