import { busyFor } from './thread-work';

self.addEventListener('message', () => {
  busyFor(80);
  self.postMessage(null);
}, { once: true });
