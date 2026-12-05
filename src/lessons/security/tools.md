### Choose a control

Maturity describes the feature listed. Adoption is unknown where the sources give no comparable usage data.

<details class="tool-notes">
<summary>Sign-in and delegated access</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Decision'">

| Tool | Use it for | Decision |
|---|---|---|
| OAuth 2.0 <span class="rv-label">Adoption unknown · Maturity Stable</span> | Grant another client scoped access to an API on a user’s behalf. | Use authorization code with PKCE, which binds the code exchange to the client that started it. Limit the access token’s scope and lifetime. [OAuth security best practice](https://www.rfc-editor.org/rfc/rfc9700.html) |
| OAuth 2.1 <span class="rv-label">Adoption unknown · Maturity Draft</span> | Track the proposed update to OAuth. | For a production decision today, use the published OAuth specifications and security guidance. [IETF draft](https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/) |
| OpenID Connect (OIDC) <span class="rv-label">Adoption unknown · Maturity Stable</span> | Sign in through an identity provider. OIDC adds an ID token to OAuth. | Validate the ID token for your app. The API still checks tenant membership and resource permissions. [OIDC Core](https://openid.net/specs/openid-connect-core-1_0.html) |
| Passkeys <span class="rv-label">Adoption Growing · Maturity Stable</span> | Sign in with a public-key credential tied to the site. | Plan for device loss and account recovery. Passkey use rose among services in FIDO’s 2026 index. [FIDO Passkey Index](https://fidoalliance.org/passkey-index-2026/) |
| Auth0 and Clerk <span class="rv-label">Adoption unknown · Maturity Stable</span> | Use managed sign-in. Auth0 offers hosted login flows. Clerk includes prebuilt account screens. | Check recovery, data location and the cost of moving accounts. [Auth0](https://auth0.com/docs/get-started/authentication-and-authorization-flow) · [Clerk](https://clerk.com/docs) |
| Better Auth <span class="rv-label">Adoption unknown · Maturity Stable</span> | Run authentication in a TypeScript app with your own data store. | Your team owns updates and operations. A managed provider can take on some of that work. [Better Auth](https://better-auth.com/docs/introduction) |

</div>
</details>

<details class="tool-notes">
<summary>Browser controls and security reviews</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Decision'">

| Tool | Use it for | Decision |
|---|---|---|
| CSP script restrictions <span class="rv-label">Adoption unknown · Maturity Stable</span> | Restrict which scripts may execute in a page. | Start with safe rendering. Enforce CSP as a second layer. [W3C CSP Level 2](https://www.w3.org/TR/CSP2/) |
| Trusted Types <span class="rv-label">Adoption unknown · Maturity Draft</span> | Enforce a policy at browser APIs that accept HTML or script. | Use plain text wherever possible. Review each policy and check browser support before relying on enforcement. [W3C Working Draft](https://www.w3.org/TR/trusted-types/) |
| OWASP Top 10 (2025) <span class="rv-label">Adoption unknown · Maturity Stable</span> | Identify web risks such as broken access control during design review. | Turn each relevant risk into a check for this product. [OWASP Top 10](https://top10.owasp.org/2025/) |
| OWASP Top 10 for LLM Applications (2026) <span class="rv-label">Adoption unknown · Maturity Stable</span> | Review prompt injection, sensitive data disclosure and excessive tool permissions. | Trace what enters the model and which tools it can call. Use the web list for HTTP and browser risks. [OWASP GenAI](https://genai.owasp.org/top-10-for-llm-applications-2026/) |

</div>
</details>

<details class="tool-notes">
<summary>Package publishing and dependency review</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Decision'">

| Tool | Use it for | Decision |
|---|---|---|
| npm trusted publishing <span class="rv-label">Adoption unknown · Maturity Stable</span> | Give a selected CI workflow short-lived publishing credentials. | Protect the workflow and review who can change it. [Trusted publishing](https://docs.npmjs.com/trusted-publishers/) |
| npm provenance <span class="rv-label">Adoption unknown · Maturity Stable</span> | Verify the link between package, build and source. | Inspect the code separately. A provenance record can describe a harmful build accurately. [Provenance](https://docs.npmjs.com/generating-provenance-statements/) |
| Socket <span class="rv-label">Adoption unknown · Maturity Stable</span> | Flag package behaviour such as a new install script or network access. | Investigate what the flagged code does in your build. [Socket alerts](https://docs.socket.dev/docs/what-to-do-with-socket-alerts) |
| Snyk Open Source <span class="rv-label">Adoption unknown · Maturity Stable</span> | Find known vulnerabilities in direct and indirect dependencies. | A new harmful change may have no advisory yet. Read the diff as well. [Snyk Open Source](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-open-source) |

</div>
</details>
