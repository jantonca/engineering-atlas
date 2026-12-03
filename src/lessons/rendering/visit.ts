// Each beat is a point a reader can inspect. Travel is diagram time, not measured latency.
type BrowserView = 'blank' | 'shell' | 'poster';
type Beat = {
  label: string;
  note: string;
  screen: BrowserView;
  cargo?: string;
  direction?: 'out' | 'back' | 'roundtrip';
};
interface Route {
  id: string;
  label: string;
  station: string;
  firstHTML: number;
  beats: Beat[];
}

const open: Beat = {
  label: 'Open link', note: 'The browser asks for /shows/moon-tide.',
  screen: 'blank', cargo: 'GET', direction: 'back',
};
const show: Beat = {
  label: 'First HTML', note: 'The browser can draw Moon Tide from the response. The show title needs no JavaScript.',
  screen: 'poster',
};

export const visits: Route[] = [
  {
    id: 'build', label: 'Build time', station: 'CDN archive', firstHTML: 3,
    beats: [
      { label: 'Before visit', note: 'The build already produced the show page. A saved copy is waiting at the CDN.', screen: 'blank' },
      open,
      { label: 'Send copy', note: 'The CDN sends the saved show HTML without asking the origin to render it.', screen: 'blank', cargo: 'HTML', direction: 'out' },
      show,
    ],
  },
  {
    id: 'request', label: 'Request time', station: 'Origin press', firstHTML: 4,
    beats: [
      { label: 'Before visit', note: 'The origin has the show record and a template. This visit has no page yet.', screen: 'blank' },
      open,
      { label: 'Render', note: 'The origin reads the current listing and renders HTML while the browser waits.', screen: 'blank' },
      { label: 'Send page', note: 'The newly rendered show HTML travels back to the visitor.', screen: 'blank', cargo: 'HTML', direction: 'out' },
      show,
    ],
  },
  {
    id: 'client', label: 'In the browser', station: 'App server', firstHTML: 3,
    beats: [
      { label: 'Before visit', note: 'The app shell and script are ready to serve. The listing is available from the show API.', screen: 'blank' },
      open,
      { label: 'Send shell', note: 'The first response contains a loading shell and a reference to the app script.', screen: 'blank', cargo: 'HTML', direction: 'out' },
      { label: 'First HTML', note: 'The shell is on screen. The show title and poster are still missing.', screen: 'shell' },
      { label: 'Load app', note: 'The browser requests the script. The server sends the app code.', screen: 'shell', cargo: 'JS', direction: 'roundtrip' },
      { label: 'Load show', note: 'The running app asks the API for the show. The listing data comes back.', screen: 'shell', cargo: 'DATA', direction: 'roundtrip' },
      { label: 'Draw show', note: 'The app uses the data to draw Moon Tide. The visitor can finally read the listing.', screen: 'poster' },
    ],
  },
];
