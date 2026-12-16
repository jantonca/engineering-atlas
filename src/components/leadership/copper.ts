// A shared profile for the feed, from the hut to the brass lookups.
export function pipe(d: string, route?: string) {
  return `<g ${route ? 'data-pipe' : ''} fill="none" stroke-linejoin="round" stroke-linecap="round">
   <path ${route ? `data-route="${route}"` : ''} d="${d}" stroke="#42231c" stroke-width="17"/>
   <path d="${d}" stroke="#a54a2b" stroke-width="14"/>
   <path d="${d}" stroke="#e9894e" stroke-width="9" transform="translate(-1 -1)"/>
   <path d="${d}" stroke="#ffdfa2" stroke-width="3" transform="translate(-3 -3)"/>
 </g>`;
}

export function joint(x: number, y: number, vertical = false) {
  return `<g transform="translate(${x} ${y}) rotate(${vertical ? 90 : 0})">
  <rect x="-10" y="-11" width="20" height="22" rx="3" fill="url(#verdigris)" stroke="#0b302f" stroke-width="2"/>
  <path d="M-7-11v21M7-11v21" stroke="url(#lip)" stroke-width="4"/>
 </g>`;
}
