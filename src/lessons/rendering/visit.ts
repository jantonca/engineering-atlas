type BrowserView = 'blank' | 'shell' | 'content';
type Beat = {
  label: string; note: string; screen: BrowserView;
  cargo?: string; direction?: 'out' | 'back' | 'roundtrip';
};
interface Route { id: string; label: string; station: string; firstHTML: number; beats: Beat[] }

const navigate: Beat = { label: 'Navigate', note: 'The browser requests /docs/uploads.', screen: 'blank', cargo: 'GET', direction: 'back' };
const content: Beat = { label: 'First HTML', note: 'The response contains the heading and endpoint. Both are readable before client JavaScript runs.', screen: 'content' };

export const visits: Route[] = [
  { id: 'build', label: 'Prerender', station: 'CDN', firstHTML: 3, beats: [
    { label: 'Build', note: 'The build renders the docs from a versioned API schema. A shared copy is at the CDN.', screen: 'blank' },
    navigate,
    { label: 'Cache hit', note: 'The edge serves the existing HTML. The origin does no rendering on this visit.', screen: 'blank', cargo: 'HTML', direction: 'out' },
    content,
  ] },
  { id: 'request', label: 'Request SSR', station: 'Origin', firstHTML: 4, beats: [
    { label: 'Before request', note: 'The server has a template and access to the current schema. No HTML is cached for this route.', screen: 'blank' },
    navigate,
    { label: 'Render', note: 'The origin reads the schema and renders the document. The browser waits.', screen: 'blank' },
    { label: 'Send HTML', note: 'The origin sends the document containing the rendered endpoint.', screen: 'blank', cargo: 'HTML', direction: 'out' },
    content,
  ] },
  { id: 'client', label: 'Client render', station: 'App server', firstHTML: 3, beats: [
    { label: 'Before request', note: 'The server has an app shell, a JavaScript bundle and a schema API.', screen: 'blank' },
    navigate,
    { label: 'Send shell', note: 'The server sends a loading state and a script reference.', screen: 'blank', cargo: 'HTML', direction: 'out' },
    { label: 'First HTML', note: 'The browser shows the shell. The heading and endpoint are missing from the response.', screen: 'shell' },
    { label: 'Load JS', note: 'The browser fetches and runs the app bundle.', screen: 'shell', cargo: 'JS', direction: 'roundtrip' },
    { label: 'Read API', note: 'The running app requests the schema. The API returns the endpoint data.', screen: 'shell', cargo: 'JSON', direction: 'roundtrip' },
    { label: 'Render DOM', note: 'The browser renders the heading and endpoint from the API response.', screen: 'content' },
  ] },
];
