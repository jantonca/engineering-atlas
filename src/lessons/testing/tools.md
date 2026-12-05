### Choose a tool

Adoption and maturity describe different things. Vitest and Playwright gained users in the 2025 State of JS survey. “Unknown” means the sources below give no comparable adoption figure for that tool or feature. Maturity refers to the feature listed. [Survey results](https://2025.stateofjs.com/en-US/libraries/)

<details class="tool-notes">
<summary>Test code and service boundaries</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'When to use something else'">

| Tool | Use it for | When to use something else |
|---|---|---|
| Vitest <span class="rv-label">Adoption Growing · Maturity Stable</span> | Run fast checks on job state transitions. | To test the export workflow across browser engines, use Playwright. [Vitest guide](https://vitest.dev/guide/) |
| Testing Library <span class="rv-label">Adoption unknown · Maturity Stable</span> | Find Retry by role and name. Assert the pending state after activation. | A simulated DOM cannot show whether a fixed footer covers a control. Use a browser interaction. [Guiding principles](https://testing-library.com/docs/guiding-principles/) |
| Mock Service Worker (MSW) <span class="rv-label">Adoption unknown · Maturity Stable</span> | Intercept the client’s HTTP request and return a controlled provider error. | A matching fake can hide a changed provider. Add contract verification or a sandbox check. [MSW documentation](https://mswjs.io/docs/) |
| Storybook interaction tests <span class="rv-label">Adoption unknown · Maturity Stable</span> | Exercise a component in a named state, such as a failed background job. | Use a browser journey when the risk spans pages and services. [Interaction tests](https://storybook.js.org/docs/writing-tests/interaction-testing) |
| Pact <span class="rv-label">Adoption unknown · Maturity Stable</span> | Record consumer expectations and verify the provider satisfies them. | Use a workflow test for side effects such as persisting a job or generating a file. [How Pact works](https://docs.pact.io/getting_started/how_pact_works) |

</div>
</details>

<details class="tool-notes">
<summary>Inspect pixels, browsers and devices</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Limits and alternatives'">

| Tool | Use it for | Limits and alternatives |
|---|---|---|
| Playwright <span class="rv-label">Adoption Growing · Maturity Stable</span> | Run the export workflow in Chromium, Firefox and WebKit with fresh browser state. | Its WebKit build differs from shipping Safari. Recheck device-specific faults on the affected model. [Supported browsers](https://playwright.dev/docs/browsers) |
| Playwright screenshots <span class="rv-label">Adoption unknown · Maturity Stable</span> | Compare a narrow viewport against an approved image in a repeatable environment. | Font and platform changes can alter pixels. Use text assertions for the underlying value. [Visual comparisons](https://playwright.dev/docs/test-snapshots) |
| Chromatic <span class="rv-label">Adoption unknown · Maturity Stable</span> | Review changed component images with the team and approve intended changes. | For a few fixed browser screenshots, the existing Playwright suite may be enough. [Chromatic documentation](https://www.chromatic.com/docs/) |
| BrowserStack <span class="rv-label">Adoption unknown · Maturity Stable</span> | Check a failing flow on a specific supported browser or device. | Local browser runs give faster feedback on each edit. [BrowserStack Playwright guide](https://www.browserstack.com/docs/automate/playwright) |

</div>
</details>
