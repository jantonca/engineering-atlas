// Illustrative traces of one visit. Durations are milliseconds.
export const traces = {
  paint: {
    metric: 'LCP', phases: ['First byte', 'Wait to request', 'Transfer', 'Wait to paint'],
    states: ['Waiting for HTML', 'Waiting for the image URL', 'Transferring image bytes', 'Waiting to render the image'],
    end: 'LCP element painted', scale: 4000, slow: 1,
    choices: [
      { name: 'Late discovery', times: [600, 1800, 800, 200], note: 'The browser finds the LCP image URL only after a script adds the image to the page. The request starts at 2.40 s.' },
      { name: 'Smaller file', times: [600, 1800, 400, 200], note: 'The smaller image downloads in half the time. That saves 0.40 s. The browser still waits 1.80 s to find the image.' },
      { name: 'Image in HTML', times: [600, 100, 800, 200], note: 'The HTML includes the LCP image URL. The download starts at 0.70 s. The same image paints 1.70 s sooner.' },
    ],
  },
  response: {
    metric: 'Interaction latency', phases: ['Input delay', 'Processing', 'Wait to paint'],
    states: ['Main thread busy sorting records', 'Applying the filter', 'Preparing the next frame'],
    end: 'Filter state painted', scale: 400, slow: 8,
    choices: [
      { name: 'One long task', times: [260, 60, 40], note: 'The browser is sorting records when input arrives. The handler waits 260 ms to start.' },
      { name: 'Shorter handler', times: [260, 20, 40], note: 'A faster handler saves 40 ms. Most of the wait still happens before the handler starts.' },
      { name: 'Yield during sort', times: [25, 60, 40], note: 'Here the browser runs the filter handler between sort tasks. That cuts the input delay to 25 ms.' },
    ],
  },
};
export type TraceKind = keyof typeof traces;
export const traceTime = (kind: TraceKind, ms: number) =>
  kind === 'paint' ? `${(ms / 1000).toFixed(2)} s` : `${Math.round(ms)} ms`;
