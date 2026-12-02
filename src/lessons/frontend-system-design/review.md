<ol id="summary" class="review-register" aria-label="Five design decisions">
  <li><a href="#brief">Reservation</a><p>Identify the shopper, the action and the promise that costs the most to break. Only checkout can reserve the last unit.</p></li>
  <li><a href="#request">Request path</a><p>Trace the first useful read, the freshest required value and the server that accepts the write. Account for a timeout after submission.</p></li>
  <li><a href="#language">Languages and markets</a><p>Set language, market, currency and direction deliberately. Test a real order in both reading directions.</p></li>
  <li><a href="#release">Release</a><p>Compare the new checkout with the original. Name a stop condition and a way to recover accepted work.</p></li>
  <li><a href="#transfer">Offline recovery</a><p>Show the age of a dashboard reading. For a document, explain how edits survive disconnection and converge after reconnecting.</p></li>
</ol>

<details class="review-entry" id="key-terms">
<summary>Key terms</summary>

- **Source of truth.** The system allowed to decide a value. The stock service can reserve the last lamp. A cached page can only report what it last saw.
- **Critical path.** The chain of work that must finish before a particular result. The price is on the checkout path. It need not hold up the catalog.
- **Cache key.** The request details a cache uses to choose a stored response. Include the market and language when either changes the content.
- **Idempotency key.** An identifier the server uses to recognise a retry of the same operation.
- **Locale.** A language and formatting preference, sometimes with a region. The shop supplies the currency separately.
- **Canary.** A small group exposed to a new version while others still use the original. Compare the same outcome in both groups.

</details>

<details class="review-entry" id="trade-offs">
<summary>Trade-offs</summary>

<div class="rv-table" style="--c2: 'Choose it when'; --c3: 'Cost to check'">

| Design choice | Choose it when | Cost to check |
|---|---|---|
| Cache public HTML | Many visitors see identical content and a bounded delay is acceptable. | Can the key mix languages, markets or people? Can you remove urgent content? |
| Wait for the offer on the server | The first useful screen requires the quote, and the service is reliably fast. | One slow dependency can delay the whole response. |
| Load the offer separately | People can browse while one field loads. | Reserve its space, show partial errors and handle late replies from an older selection. |
| Start with polling | Readers tolerate the interval and the server can handle repeated reads. | A quiet dashboard still makes requests. Streaming needs connection capacity and a recovery plan. |
| Save against a revision | Conflicting edits are rare and people can resolve them. | Frequent concurrent editing may justify the complexity of a shared merge model. |

</div>

</details>

<details class="review-entry" id="current-tools">
<summary>Current tools</summary>

Choose a stack after you know what is public, what is personal, when each value must arrive and who can change it. For the example shop, a cached catalog plus a small offer component is enough. If most of the page becomes personal, request-time rendering becomes more attractive.

**Use** describes the available adoption evidence. **Maturity** describes the core feature discussed here. The framework percentages come from 10,281 answers to Stack Overflow’s 2026 web-framework question. Its cloud-platform question had 10,889 answers. Those figures describe respondents, not a share of all teams or of a provider’s individual services. Sources and labels checked 30 November 2026.

<div class="rv-table" style="--c2: 'Design role'; --c3: 'When to choose another option'">

| Tool | Design role | When to choose another option |
|---|---|---|
| [Next.js](https://nextjs.org/docs) <span class="rv-label">Use: 20.6% of framework respondents · Maturity: Stable core</span> | Render public and personalised parts of a React application on the server and add client interactions where needed. | A static catalog with one interactive offer may need less client code and fewer caching decisions with Astro. |
| [React Router](https://reactrouter.com/home) <span class="rv-label">Use: team share unverified · Maturity: Stable core</span> | Framework mode ties reads and form submissions to routes. Data mode fits an app that already owns its build. | Choose simpler declarative routing if another layer already handles data. |
| [TanStack Start](https://tanstack.com/blog/tanstack-start-1-0) <span class="rv-label">Use: 235 survey write-ins · Maturity: Stable core</span> | Type-safe routes and server functions connect a typed app to its server. Version 1.0 reached stable in October 2026. | Keep an existing React Router stack if a migration would buy little beyond a different API. |
| [Astro](https://docs.astro.build/en/concepts/islands/) <span class="rv-label">Use: 6.2% of framework respondents · Maturity: Stable core</span> | Ship catalog HTML and hydrate only the parts that need interaction. | An editor whose whole screen shares live state may fit an application framework better. |
| [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) <span class="rv-label">Use: Cloudflare platform 24.6% · Maturity: Stable core</span> | Serve cached assets and run a Worker where a request needs logic. | An existing CDN is enough if you only serve files. |
| [Vercel CDN](https://vercel.com/docs/cdn) <span class="rv-label">Use: Vercel platform 10.7% · Maturity: Stable core</span> | Serve assets and framework routes using the build output and cache policy. | Keeping the origin and CDN you already operate can simplify ownership. |
| [Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html) <span class="rv-label">Use: team share unverified · Maturity: Stable core</span> | Put a distribution in front of an origin. Choose which headers, cookies and query strings identify a cached variant. | A managed framework host can own more of this configuration. |
| [Browser Intl](https://tc39.es/ecma402/) <span class="rv-label">Use: team share unverified · Maturity: Stable number and date formatting</span> | Format the provided currency, amount or date for a locale. | For translated sentences, add a message catalog. |
| [ICU MessageFormat](https://unicode-org.github.io/icu/userguide/format_parse/messages/) <span class="rv-label">Use: team share unverified · Maturity: Stable classic syntax</span> | Let a translator arrange placeholders and choose the plural forms in a whole message. | Plain translated text works for a fixed heading. |
| [i18next](https://www.i18next.com/principles/fallback) <span class="rv-label">Use: team share unverified · Maturity: Stable core</span> | Look up messages by key and define what happens if a translation is missing. | Use Intl alone when only a number or date needs formatting. |
| [FormatJS](https://formatjs.github.io/docs/intl-messageformat/) <span class="rv-label">Use: team share unverified · Maturity: Stable core</span> | Format ICU messages with values supplied by the application. | A few fixed labels may need only a small dictionary. |

</div>

Adoption sources, checked 30 November 2026. TanStack Start was a write-in option in [State of JS 2025](https://2025.stateofjs.com/en-US/libraries/meta-frameworks/#meta_frameworks_others). [Stack Overflow framework responses](https://survey.stackoverflow.co/2026/technology/data/web-framework), [cloud platform responses](https://survey.stackoverflow.co/2026/technology/data/cloud-plat).

</details>

<details class="review-entry" id="what-ai-has-changed">
<summary>What AI has changed</summary>

A design review can now start with a working prototype. For example, v0 can generate a UI with server endpoints and connect it to a database. Give a prototype two fixtures for the lamp, one with stock available and one with the stock service unavailable. Ask a reviewer to buy the lamp in each case. This makes a missing failure state visible before the team builds the integration.

A prototype can also conceal a bad contract. Try two shoppers buying the last unit at once. A convincing confirmation on both screens proves little until the order service records exactly one successful reservation. Guide 02 covers [how to review generated work](/ai-assisted-engineering/#check). Source checked 30 November 2026. [v0, building full-stack apps](https://v0.app/docs/full-stack-apps).

</details>
