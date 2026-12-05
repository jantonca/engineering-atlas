<ol id="summary" class="review-register" aria-label="Five design decisions">
  <li><a href="#brief">Reservation</a><p>Concurrent clients can read the same available count. Only an atomic write can reserve the unit.</p></li>
  <li><a href="#request">Request path</a><p>Show the description while price and stock load. If the order confirmation goes missing, look up the original attempt.</p></li>
  <li><a href="#language">Languages and markets</a><p>Changing the locale preserves the market and currency. Test the order in both reading directions.</p></li>
  <li><a href="#release">Release</a><p>Compare the new checkout with the original. Decide when to pause the release and how to find orders the server already accepted.</p></li>
  <li><a href="#transfer">Offline recovery</a><p>Show the age of a dashboard reading. For a document, save edits on the device and explain how the server combines them after reconnecting.</p></li>
</ol>

<details class="review-entry" id="key-terms">
<summary>Key terms</summary>

- **Source of truth.** The system allowed to decide a value. The stock service owns the reservation. A cached page can only report what it last saw.
- **Critical path.** The chain of work that must finish before a particular result. The price is on the checkout path. It need not hold up the catalog.
- **Cache key.** The request details a cache uses to choose a stored response. Include the market and language when either changes the content.
- **Idempotency key.** An identifier the server uses to recognise a retry of the same operation.
- **Locale.** A language and formatting preference, sometimes with a region. The API supplies the currency separately.
- **Canary.** A small group exposed to a new version while others still use the original. Compare the same outcome in both groups.

</details>

<details class="review-entry" id="trade-offs">
<summary>Trade-offs</summary>

<div class="rv-table" style="--c2: 'Choose it when'; --c3: 'Cost to check'">

| Design choice | Choose it when | Cost to check |
|---|---|---|
| Cache public HTML | Many visitors see the same content and the freshness limit is explicit. | Can the key mix languages, markets or people? Can you quickly remove a recalled product? |
| Wait for the offer on the server | Shoppers need a price before they can use the page, and the pricing service usually replies quickly. | One slow dependency can delay the whole response. |
| Load the offer separately | People can browse while one field loads. | Leave room for the offer. Show which field failed and ignore late replies for a previous selection. |
| Start with polling | Readers can wait until the next check and the server can handle repeated requests. | A quiet dashboard still makes requests. Streaming needs connection capacity and a recovery plan. |
| Save against a revision | Conflicting edits are rare and people can resolve them. | If people often edit together, repeated conflicts may justify a system that merges their changes automatically. |

</div>

</details>

<details class="review-entry" id="current-tools">
<summary>Current tools</summary>

A public catalog can share HTML across visitors. Personalized offers require a private response or an explicitly partitioned cache.

**Use** describes the available adoption evidence. **Maturity** describes the core feature discussed here. The framework percentages come from 10,281 answers to Stack Overflow’s 2026 web-framework question. Its cloud-platform question had 10,889 answers. These figures describe the survey respondents. A cloud platform’s percentage covers its services as a whole. Sources and labels checked 3 December 2026.

<div class="rv-table" style="--c2: 'Design role'; --c3: 'When to choose another option'">

| Tool | Design role | When to choose another option |
|---|---|---|
| [Next.js](https://nextjs.org/docs) <span class="rv-label">Use: 20.6% of framework respondents · Maturity: Stable core</span> | Render public and personalised parts of a React application on the server and add client interactions where needed. | A static catalog with one interactive offer may need less client code and fewer caching decisions with Astro. |
| [React Router](https://reactrouter.com/home) <span class="rv-label">Use: team share unverified · Maturity: Stable core</span> | Framework mode ties reads and form submissions to routes. Data mode fits an app that already owns its build. | Choose simpler declarative routing if another layer already handles data. |
| [TanStack Start](https://tanstack.com/blog/tanstack-start-1-0) <span class="rv-label">Use: 235 survey write-ins · Maturity: Stable core</span> | Type-safe routes and server functions connect a typed app to its server. Version 1.0 reached stable in October 2026. | Keep React Router if changing APIs would bring little benefit to the app. |
| [Astro](https://docs.astro.build/en/concepts/islands/) <span class="rv-label">Use: 6.2% of framework respondents · Maturity: Stable core</span> | Ship catalog HTML and hydrate only the parts that need interaction. | An editor whose whole screen shares live state may fit an application framework better. |
| [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) <span class="rv-label">Use: Cloudflare platform 24.6% · Maturity: Stable core</span> | Serve cached assets and run a Worker where a request needs logic. | An existing CDN is enough if you only serve files. |
| [Vercel CDN](https://vercel.com/docs/cdn) <span class="rv-label">Use: Vercel platform 10.7% · Maturity: Stable core</span> | Serve assets and framework routes using the build output and cache policy. | If your team already runs an origin and CDN, it may be easier to keep them. |
| [Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html) <span class="rv-label">Use: team share unverified · Maturity: Stable core</span> | Put a distribution in front of an origin. Choose which headers, cookies and query strings identify a cached variant. | A managed framework host can own more of this configuration. |
| [Browser Intl](https://tc39.es/ecma402/) <span class="rv-label">Use: team share unverified · Maturity: Stable number and date formatting</span> | Format the provided currency, amount or date for a locale. | For translated sentences, add a message catalog. |
| [ICU MessageFormat](https://unicode-org.github.io/icu/userguide/format_parse/messages/) <span class="rv-label">Use: team share unverified · Maturity: Stable classic syntax</span> | Let a translator arrange placeholders and choose the plural forms in a whole message. | Plain translated text works for a fixed heading. |
| [i18next](https://www.i18next.com/principles/fallback) <span class="rv-label">Use: team share unverified · Maturity: Stable core</span> | Look up messages by key and define what happens if a translation is missing. | Use Intl alone when only a number or date needs formatting. |
| [FormatJS](https://formatjs.github.io/docs/intl-messageformat/) <span class="rv-label">Use: team share unverified · Maturity: Stable core</span> | Format ICU messages with values supplied by the application. | A few fixed labels may need only a small dictionary. |

</div>

Adoption sources, checked 3 December 2026. TanStack Start was a write-in option in [State of JS 2025](https://2025.stateofjs.com/en-US/libraries/meta-frameworks/#meta_frameworks_others). [Stack Overflow framework responses](https://survey.stackoverflow.co/2026/technology/data/web-framework), [cloud platform responses](https://survey.stackoverflow.co/2026/technology/data/cloud-plat).

</details>

<details class="review-entry" id="what-ai-has-changed">
<summary>What AI has changed</summary>

A generated frontend can cover the successful path while a mock API accepts every write. Review its assumptions about timing and concurrency. Replace the mock with two simultaneous submissions against one unit. Drop the first successful response and retry with its attempt ID. Check the final server state as well as the UI. [Guide 02 on independent verification](/ai-assisted-engineering/#check)

</details>
