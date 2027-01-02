import { beats, motion, rise, scrollScene } from '../../scripts/scenes';
import { watchLayout } from '../../scripts/reading-position';

// Keep the picture and controls in normal flow if they cannot fit together.
const compact = matchMedia('(prefers-reduced-motion: reduce), (max-height: 540px), (max-width: 760px) and (max-height: 720px)');
const scenes = new Map<HTMLElement, { starts: number[]; layout: (still: boolean) => void }>();

watchLayout(compact, (still, item) => {
  // The live picture doubles as the Try it control. Preserve the current
  // frame beside its caption before the control draws its final state.
  if (still && item?.matches('.caption')) {
    const frame = item.closest('.stage')!.querySelector<HTMLElement>('.frame')!;
    const picture = frame.cloneNode(true) as HTMLElement;
    picture.inert = true;
    picture.style.visibility = '';
    picture.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    item.append(picture);
  }
  if (!still) {
    document.querySelector('.city-scene .caption .frame')?.remove();
    if (!motion()) {
      document.documentElement.classList.add('motion');
      rise();
    }
  }
  const jump = document.activeElement?.matches('.city-scene .jump');
  for (const scene of scenes.values()) scene.layout(still);
  if (jump && item) {
    item.tabIndex = -1;
    item.focus({ preventScroll: true });
  }
}, track => scenes.get(track)!.starts);

export function cityScene(track: HTMLElement, starts: number[], draw: (p: number, still: boolean) => void) {
  const caption = beats(track.querySelector('.beats'), starts);
  let registered = false;

  function layout(still: boolean) {
    track.classList.toggle('still', still);
    if (still) draw(1, true);
    if (!registered && motion()) {
      registered = true;
      scrollScene(track, p => {
        if (track.classList.contains('still')) return;
        caption(p);
        draw(p, false);
      });
    }
  }

  scenes.set(track, { starts, layout });
  if (motion() && !compact.matches) {
    caption(0);
    draw(0, false);
  }
  layout(!motion() || compact.matches);
}
