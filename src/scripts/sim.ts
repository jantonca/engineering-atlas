export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const el = (tag: string, className: string, text?: string) => {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
};

/**
 * Play simulated time from 0 to `span` ms, `slow` times slower than real time.
 * Returns a stop function. With reduced motion, jumps straight to the end.
 */
export const play = (span: number, slow: number, onTime: (t: number) => void, onEnd: () => void) => {
  if (reducedMotion()) {
    onTime(span);
    onEnd();
    return () => {};
  }
  let raf = 0;
  const start = performance.now();
  const tick = (now: number) => {
    // The first frame's timestamp can be earlier than `start` (seen in Firefox), so clamp at 0.
    const t = Math.min(Math.max((now - start) / slow, 0), span);
    onTime(t);
    if (t < span) raf = requestAnimationFrame(tick);
    else onEnd();
  };
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
};

export const whenVisible = (target: Element, fn: () => void, threshold = 0.5) => {
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        fn();
      }
    },
    { threshold },
  );
  io.observe(target);
};

/**
 * When a run starts from a button, bring the part that animates into view.
 * On a phone the scene stacks, so it can sit above or below the button.
 */
export const follow = (target: Element) => {
  const r = target.getBoundingClientRect();
  const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  if (r.top >= top && r.bottom <= window.innerHeight) return;
  const fits = r.height <= window.innerHeight - top;
  target.scrollIntoView({ block: fits ? 'nearest' : 'start', behavior: reducedMotion() ? 'auto' : 'smooth' });
};
