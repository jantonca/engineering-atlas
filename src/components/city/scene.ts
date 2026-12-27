import { beats, motion, scrollScene } from '../../scripts/scenes';

// Keep the picture and controls in normal flow if they cannot fit together.
export function cityScene(track: HTMLElement, starts: number[], draw: (p: number, still: boolean) => void) {
  const caption = beats(track.querySelector('.beats'), starts);
  const compact = matchMedia('(prefers-reduced-motion: reduce), (max-height: 540px), (max-width: 760px) and (max-height: 720px)');
  let progress = 0;

  function layout() {
    const still = !motion() || compact.matches;
    track.classList.toggle('still', still);
    if (still) draw(1, true);
    else {
      caption(progress);
      draw(progress, false);
    }
  }

  compact.addEventListener('change', layout);
  layout();
  scrollScene(track, p => {
    progress = p;
    if (track.classList.contains('still')) return;
    caption(p);
    draw(p, false);
  });
}
