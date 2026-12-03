<ol class="rv-summary">
<li><span><b>First visit.</b> Build a public poster once. Render private booking details per visitor. Draw frequent seat changes in the browser.</span></li>
<li><span><b>First tap.</b> HTML can show the picker before its handlers are ready. Keep the interactive boundary small and name what crosses it.</span></li>
<li><span><b>First share.</b> Read the fetched HTML and check that the show’s public title, URL and image are there.</span></li>
<li><span><b>Next release.</b> Split a team’s deployment only when the team can change its part while older neighbours still work.</span></li>
</ol>

### Words to explain out loud

<div class="rv-terms">
<div><h4>Time and place</h4><dl><dt>Prerendering</dt><dd>Produce HTML ahead of an incoming visit.</dd><dt>Edge</dt><dd>A distributed location where a request can be served or code can run.</dd><dt>Streaming</dt><dd>Send parts of one response as they become ready.</dd></dl></div>
<div><h4>Code and data</h4><dl><dt>Hydration</dt><dd>Connect client logic to HTML already on screen.</dd><dt>Server Component</dt><dd>A React component whose implementation runs in the server environment.</dd><dt>Island</dt><dd>A part of an otherwise static page with its own client behaviour or deferred server rendering.</dd></dl></div>
<div><h4>Ownership</h4><dl><dt>Micro-frontend</dt><dd>An independently deliverable part of a frontend with a team responsible for it.</dd><dt>Runtime integration</dt><dd>Connect independently built pieces when the application runs.</dd></dl></div>
</div>

### Tools and when to choose them

Adoption labels are estimates for the relevant ecosystem. Survey respondents describe their own use. Feature-level adoption is marked unknown where the available evidence covers only the framework. Sources checked **3 December 2026**. [State of JS framework survey](https://2025.stateofjs.com/en-US/libraries/meta-frameworks/)

<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Trade-off or alternative'">

| Tool | Use it for | Trade-off or alternative |
|---|---|---|
| React 19 Server Components <span class="rv-label">Adoption unknown · Maturity Stable</span> | Run a data-heavy or dependency-heavy component on the server. Transmit its result. | Static templates can handle a plain poster. Framework authors must track changes to React’s bundler integration. [React reference](https://react.dev/reference/rsc/server-components) |
| React Actions <span class="rv-label">Adoption unknown · Maturity Stable</span> | Coordinate pending state, results and errors for a seat reservation. | An ordinary form posting to a server route may be enough. An Action can run on the client. [React 19](https://react.dev/blog/2024/12/05/react-19) |
| React Compiler <span class="rv-label">Adoption unknown · Maturity Stable</span> | Optimise repeat rendering during the build by adding memoization automatically. | A slow database lookup needs work on the data path. The compiler cannot move it closer to the reader. [Compiler release](https://react.dev/blog/2025/10/07/react-compiler-1) |
| Next.js App Router <span class="rv-label">Adoption Growing · Maturity Stable</span> | Combine server and client components. With Cache Components enabled, cache the public listing with a lifetime and stream uncached work behind a Suspense fallback. | Check the app’s cache configuration. Define how a cancellation expires the saved result. A static generator is simpler for a programme that changes only on publish. [Next.js caching](https://nextjs.org/docs/app/getting-started/caching) |
| React Router framework mode <span class="rv-label">Adoption unknown · Maturity Stable</span> | Choose SSR, client rendering or prerendered routes. Route loaders and actions keep reads and writes close to the route. | Pick the library mode if routing alone is enough. Remix v2 apps have an upgrade path into React Router v7. [Rendering modes](https://reactrouter.com/start/framework/rendering) · [Remix upgrade path](https://reactrouter.com/7.18.7/upgrading/remix) |
| TanStack Start <span class="rv-label">Adoption New · Maturity Stable</span> | Use typed routes and server functions with streaming SSR. | Use TanStack Router alone when the server already provides all the APIs and the client draws the app. [TanStack Start](https://tanstack.com/start/latest/docs/framework/react/overview) |
| Astro islands <span class="rv-label">Adoption Growing · Maturity Stable</span> | Publish HTML with selected client widgets. A server island can fetch a private fragment separately. | A workspace with shared live state across most of the screen may suit one client app better. [Astro islands](https://docs.astro.build/en/concepts/islands/) |
| Module Federation <span class="rv-label">Adoption unknown · Maturity Stable</span> | Load a remote module from an independently built frontend. | Use a package for build-time sharing or link two routes when the parts can run on separate pages. [webpack](https://webpack.js.org/concepts/module-federation/) |
| Open Graph tags <span class="rv-label">Adoption Standard · Maturity Stable</span> | Give a preview reader the public title, type, image and URL. | Use a plain link for a private booking. Keep personal details out of a share card. [Open Graph](https://ogp.me/) |
| Event structured data and sitemaps <span class="rv-label">Adoption unknown · Maturity Stable</span> | Describe a visible event and help search engines discover its URL. | Start with crawlable links and useful HTML. A sitemap cannot repair an empty preview. [Structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) · [Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) |

</div>

### What AI changes in a rendering review

An assistant can sketch several component boundaries from the same page. Give it the import tree and ask which modules would reach the browser if it moved the client boundary up. Check its prediction against the built bundles. A convincing diagram can miss a large formatter imported by a parent.

Try a second prediction. Ask which details two visitors will share after the first booking page enters the cache. Check the public HTML and repeat the request with two separate test accounts. A correct screenshot from one account tells you little about what the next visitor receives. [Guide 02 on checking agent work](/ai-assisted-engineering/)
