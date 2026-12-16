### Pick a tool for the question

Adoption describes how widely teams use a tool. Maturity describes how stable it is. **Adoption unknown** means the sources do not show how many teams use it. Checked **3 December 2026**.

<details class="tool-notes">
<summary>Measurement and diagnosis</summary>

<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Limits and alternatives'">

| Tool | Use it for | Limits and alternatives |
|---|---|---|
| Chrome DevTools Performance <span class="rv-label">Adoption unknown · Maturity Stable</span> | Record a local visit with screenshots, requests and main-thread work. | To find out how often a delay happens, collect field data. [Performance panel](https://developer.chrome.com/docs/devtools/performance/overview) |
| DevTools AI assistance <span class="rv-label">Adoption unknown · Maturity Experimental</span> | Ask about a task that took a long time in your recording. | Inspect the events yourself and repeat the run. Availability depends on account and settings. [AI assistance](https://developer.chrome.com/docs/devtools/ai-assistance) |
| Lighthouse <span class="rv-label">Adoption unknown · Maturity Stable</span> | Run the same tests automatically on each build. | The default page-load test ends before the filter interaction. Its Total Blocking Time metric shows how much long tasks blocked the main thread during loading. Field INP measures actual interactions. [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview) |
| PageSpeed Insights <span class="rv-label">Adoption unknown · Maturity Stable</span> | See a Lighthouse lab report beside CrUX field measurements for a URL. | Check whether the field results cover this page or the whole site. Some pages have too few visits to show results. [Report details](https://developers.google.com/speed/docs/insights/v5/about) |
| Chrome UX Report (CrUX) <span class="rv-label">Adoption unknown · Maturity Stable</span> | Track eligible Chrome visits to public sites over time. | It covers a subset of visitors. Collect your own measurements to study routes that require sign-in or to compare two releases. [CrUX](https://developer.chrome.com/docs/crux) |
| web-vitals <span class="rv-label">Adoption unknown · Maturity Stable</span> | Collect field measurements and useful attribution in your own app. | You decide where to send the measurements and how to combine them. Browser API support varies by metric. Avoid sending raw account or record identifiers. [Library and support](https://github.com/GoogleChrome/web-vitals) |
| WebPageTest <span class="rv-label">Adoption unknown · Maturity Stable</span> | Compare repeat runs, filmstrips and request waterfalls at a chosen location and connection. | A local trace is quicker for stepping through your filter handler. Check whether field measurements show the same delay. [WebPageTest](https://docs.catchpoint.com/v1/docs/webpagetest-instant-test) |

</div>
</details>

<details class="tool-notes">
<summary>Browser features and delivery choices</summary>

<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Limits and alternatives'">

| Technique | Use it for | Limits and alternatives |
|---|---|---|
| Fetch Priority <span class="rv-label">Adoption Growing · Maturity Stable</span> | Ask the browser to give the main image a higher download priority. | The browser first needs to find the image URL. Making everything high priority weakens the hint. [Fetch Priority](https://web.dev/articles/fetch-priority) |
| AVIF <span class="rv-label">Adoption Growing · Maturity Stable</span> | Make the LCP image smaller while preserving detail. | Compare a correctly sized AVIF, WebP and JPEG on target devices. The browser still needs time to decode and display the image. [Image format choices](https://web.dev/articles/choose-the-right-image-format) |
| Speculation Rules <span class="rv-label">Adoption unknown · Maturity Draft for prerendering</span> | Fetch a page before a navigation begins. Some browsers can also prepare the page for display in advance. | If a different route is opened, that download is wasted. Preparing the page also takes processing time. Keep ordinary links working and choose pages that are safe to open in advance. [Speculative navigation](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/improve-next-page-load-performance) · [Prerendering draft](https://wicg.github.io/nav-speculation/prerendering.html) |
| View Transitions <span class="rv-label">Adoption unknown · Maturity Draft (Level 1)</span> | Connect the previous and next views with a visual transition. | Animation can clarify what changed while the actual response remains slow. Keep a direct update for reduced motion and unsupported navigation modes. [Level 1 specification](https://www.w3.org/TR/css-view-transitions-1/) · [Same-document support](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available) |

</div>

Adoption labels for Fetch Priority and AVIF reflect trends in public pages measured by HTTP Archive. [Web Almanac performance chapter](https://almanac.httparchive.org/en/2025/performance)

</details>
