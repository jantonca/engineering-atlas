export function busyFor(ms: number) {
  const end = performance.now() + ms;
  while (performance.now() < end) {
    // Deliberate CPU work for the opt-in input demo.
  }
}

export function laterTask() {
  return new Promise<void>(resolve => setTimeout(resolve, 0));
}
