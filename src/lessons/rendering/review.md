<ol class="rv-summary">
<li><span><b>Cold visit.</b> Inspect first HTML, route data and script requests. Identify what blocks useful content.</span></li>
<li><span><b>Browser code.</b> Start at the client entry and trace its imports. Compare production bundles.</span></li>
<li><span><b>Shared link.</b> Read the unauthenticated HTTP response and fetch the social image independently.</span></li>
<li><span><b>Independent release.</b> Test a new remote with an older host and repeat with the remote unavailable.</span></li>
</ol>

### Words to explain out loud

<div class="rv-terms">
<div><h4>Time and place</h4><dl><dt>Prerendering</dt><dd>Produce HTML ahead of an incoming visit.</dd><dt>Edge</dt><dd>A server location near visitors that can serve a response or run code.</dd><dt>Streaming</dt><dd>Send parts of one response as they become ready.</dd></dl></div>
<div><h4>Code and data</h4><dl><dt>Hydration</dt><dd>Connect client logic to HTML already on screen.</dd><dt>Server Component</dt><dd>A React component whose implementation runs in the server environment.</dd><dt>Island</dt><dd>A part of an otherwise static page with its own client behaviour or deferred server rendering.</dd></dl></div>
<div><h4>Ownership</h4><dl><dt>Micro-frontend</dt><dd>A part of a frontend that one team owns and can release separately.</dd><dt>Runtime integration</dt><dd>Connect independently built pieces when the application runs.</dd></dl></div>
</div>

### Tools and when to choose them

The survey measures use among its respondents. Where it reports on a framework but gives no figure for a particular feature, that feature’s adoption is marked unknown. Sources checked **3 December 2026**. [State of JS framework survey](https://2025.stateofjs.com/en-US/libraries/meta-frameworks/)

<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Trade-off or alternative'">

| Tool | Use it for | Trade-off or alternative |
|---|---|---|
| React 19 Server Components <span class="rv-label">Adoption unknown · Maturity Stable</span> | Run a data-heavy or dependency-heavy component on the server. Transmit its result. | Static templates can handle public docs. Framework authors must track changes to React’s bundler integration. [React reference](https://react.dev/reference/rsc/server-components) |
| React Actions <span class="rv-label">Adoption unknown · Maturity Stable</span> | Coordinate pending state, results and errors for a form submission. | An ordinary form posting to a server route may be enough. An Action can run on the client. [React 19](https://react.dev/blog/2024/12/05/react-19) |
| React Compiler <span class="rv-label">Adoption unknown · Maturity Stable</span> | Optimise repeat rendering during the build by adding memoization automatically. | If a database lookup delays the page, inspect the query and the distance to the database. [Compiler release](https://react.dev/blog/2025/10/07/react-compiler-1) |
| Next.js App Router <span class="rv-label">Adoption Growing · Maturity Stable</span> | Combine server and client components. With Cache Components enabled, cache the public document with a lifetime and stream uncached work behind a Suspense fallback. | Check the app’s cache configuration. Define how a schema update expires the saved result. A static generator is simpler for docs that change only on publish. [Next.js caching](https://nextjs.org/docs/app/getting-started/caching) |
| React Router framework mode <span class="rv-label">Adoption unknown · Maturity Stable</span> | Choose SSR, client rendering or prerendered routes. Route loaders and actions keep reads and writes close to the route. | Pick the library mode if routing alone is enough. Remix v2 apps have an upgrade path into React Router v7. [Rendering modes](https://reactrouter.com/start/framework/rendering) · [Remix upgrade path](https://reactrouter.com/7.18.7/upgrading/remix) |
| TanStack Start <span class="rv-label">Adoption New · Maturity Stable</span> | Use typed routes and server functions with streaming SSR. | Use TanStack Router alone when the server already provides all the APIs and the client draws the app. [TanStack Start](https://tanstack.com/start/latest/docs/framework/react/overview) |
| Astro islands <span class="rv-label">Adoption Growing · Maturity Stable</span> | Publish HTML with selected client widgets. A server island can fetch a private fragment separately. | A workspace with shared live state across most of the screen may suit one client app better. [Astro islands](https://docs.astro.build/en/concepts/islands/) |
| Module Federation <span class="rv-label">Adoption unknown · Maturity Stable</span> | Load a remote module from an independently built frontend. | Use a package for build-time sharing or link two routes when the parts can run on separate pages. [webpack](https://webpack.js.org/concepts/module-federation/) |
| Open Graph tags <span class="rv-label">Adoption Standard · Maturity Stable</span> | Give a preview reader the public title, type, image and URL. | Use a plain link for a private dashboard. Keep personal details out of a share card. [Open Graph](https://ogp.me/) |
| Structured data and sitemaps <span class="rv-label">Adoption unknown · Maturity Stable</span> | Describe visible page content and help search engines discover its URL. | Start with crawlable links and useful HTML. A sitemap cannot repair missing social metadata. [Structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) · [Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) |

</div>

### Check an assistant’s prediction

Ask an assistant to predict which imports enter browser JavaScript when the docs route becomes a client module. Compare the prediction with the production bundle. Inspect HTML and serialized props with two test accounts to verify cache isolation. [Guide 02 on checking agent work](/ai-assisted-engineering/)
