type Schedule = (track: HTMLElement) => number[];
type Position = { anchor: HTMLElement; top: number; item?: HTMLElement };

export function stepProgress(index: number, count: number, starts?: number[]) {
  if (!starts) return (index + 0.5) / count;
  return (starts[index] + (starts[index + 1] ?? 1)) / 2;
}

function readingPosition(still: boolean, schedule?: Schedule): Position | undefined {
  const middle = innerHeight / 2;
  const focus = document.activeElement;
  const rect = focus?.closest('.lesson') && focus.getBoundingClientRect();
  const here = focus && rect && rect.top >= 0 && rect.bottom <= innerHeight
    ? focus : document.elementFromPoint(innerWidth / 2, middle);
  const track = here?.closest<HTMLElement>('.track');
  const list = track?.querySelector<HTMLElement>('.beats');
  if (!track || !list) {
    // Headings and questions can change padding when the pictures stack.
    const selector = 'p, h2, h3, legend, button, input, label, summary, li, blockquote, .ref-body, .lesson > *, .lesson-end';
    const anchor = track?.querySelector<HTMLElement>('.statement')
      ?? here?.closest('.ref')?.querySelector<HTMLElement>('.ref-body')
      ?? here?.closest<HTMLElement>(selector)
      ?? document.elementFromPoint(innerWidth / 2, middle + 32)?.closest<HTMLElement>(selector)
      ?? document.elementFromPoint(innerWidth / 2, middle - 64)?.closest<HTMLElement>(selector);
    if (anchor) return { anchor, top: anchor.getBoundingClientRect().top };
    return;
  }

  const items = list.children as HTMLCollectionOf<HTMLElement>;
  let item: HTMLElement;
  if (still) {
    item = here?.closest<HTMLElement>('.beats > li')
      ?? here?.closest('.frame')?.parentElement?.querySelector<HTMLElement>('.trial')
      ?? [...items].find(li => li.getBoundingClientRect().bottom >= middle) ?? items[items.length - 1];
  } else {
    // A lazy player may not have selected a caption yet.
    const stage = track.querySelector<HTMLElement>('.stage')!;
    const box = track.getBoundingClientRect();
    const p = (parseFloat(getComputedStyle(stage).top) - box.top) / (box.height - stage.offsetHeight);
    const starts = schedule?.(track);
    const index = starts ? starts.findLastIndex(value => value <= p) : Math.floor(p * items.length);
    item = items[Math.max(0, Math.min(index, items.length - 1))];
  }
  return { anchor: track, item, top: 0 };
}

function offset({ anchor, item, top }: Position, still: boolean, schedule?: Schedule) {
  if (!item) return anchor.getBoundingClientRect().top - top;
  if (still) {
    const box = item.getBoundingClientRect();
    const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    // On short screens the caption takes priority over the top of the picture.
    const picture = item.matches('.trial') ? anchor.getBoundingClientRect().top : box.top;
    return Math.max(picture - inset, box.bottom - innerHeight + 8);
  }
  const stage = anchor.querySelector<HTMLElement>('.stage')!;
  const items = [...item.parentElement!.children];
  const progress = stepProgress(items.indexOf(item), items.length, schedule?.(anchor));
  const box = anchor.getBoundingClientRect();
  return box.top - parseFloat(getComputedStyle(stage).top) + (box.height - stage.offsetHeight) * progress;
}

export function watchLayout(reduced: MediaQueryList, change: (still: boolean, item?: HTMLElement) => void, schedule?: Schedule) {
  let still = reduced.matches;
  let width = innerWidth;
  let height = innerHeight;
  const resized = () => width !== innerWidth || height !== innerHeight;
  let position: Position | undefined;
  let restored: number | undefined;
  let focus = document.activeElement;
  // A resize changes vh-based tracks before the media query fires. Keep
  // the last position from the old viewport, including on a background tab.
  function remember() {
    if (scrollY === restored) return;
    // During resize an existing query can still describe the old viewport.
    if (still !== (resized() ? matchMedia(reduced.media) : reduced).matches) return;
    restored = undefined;
    width = innerWidth;
    height = innerHeight;
    focus = document.activeElement;
    position = readingPosition(still, schedule);
  }
  // Native scroll anchoring can fire before a pending media change.
  addEventListener('scroll', () => requestAnimationFrame(remember), { passive: true });
  // A late image or a revealed answer can move text without scrolling.
  new ResizeObserver(remember).observe(document.body);
  document.addEventListener('transitionend', event => {
    if (event.propertyName === 'translate' && event.target instanceof Element && event.target.contains(position?.anchor ?? null)) remember();
  });
  reduced.addEventListener('change', ({ matches }) => {
    if (still === matches) return;
    if (!position || !resized() && focus !== document.activeElement) {
      position = readingPosition(still, schedule);
    }
    still = matches;
    // Text already in view should not slide in again when motion resumes.
    if (!still) position?.anchor.closest('[data-rise]')?.classList.add('is-in');
    change(still, position?.item);
    if (position) {
      // Let native scroll anchoring settle before measuring the new position.
      void document.documentElement.offsetHeight;
      scrollBy({ top: offset(position, still, schedule), behavior: 'instant' });
    }
    focus = document.activeElement;
    restored = scrollY;
    width = innerWidth;
    height = innerHeight;
    dispatchEvent(new Event('resize'));
  });
}

export function sceneLayout(rise: () => void, schedule?: Schedule) {
  // Leave room for a picture above the caption, including at high browser zoom.
  const reduced = matchMedia('(prefers-reduced-motion: reduce), (max-height: 500px)');
  const root = document.documentElement.classList;
  if (reduced.matches) root.remove('motion');
  watchLayout(reduced, still => {
    if (root.toggle('motion', !still)) rise();
  }, schedule);
  return reduced;
}
