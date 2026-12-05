### Tools for the delivery team

Adoption is unknown where comparable team usage is unavailable. Turbopack’s growing label reflects increased use among State of JS respondents. Maturity describes the capability listed. [2025 survey](https://2025.stateofjs.com/en-US/awards/)

<details class="tool-notes">
<summary>Build and check the change</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'When to choose it'">

| Tool | Use it for | When to choose it |
|---|---|---|
| GitHub Actions <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Run CI jobs on repository events. | Use it when code and reviews live on GitHub. Keep an existing CI service if it already meets runner and queue needs. [Workflows](https://docs.github.com/en/actions/get-started/understand-github-actions) |
| pnpm workspaces <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Link packages in one repository. | Start here for shared dependencies. Add a task runner when ordering or repeated builds cost time. [Workspaces](https://pnpm.io/workspaces) |
| Turborepo <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Order tasks and cache their outputs. | Choose it for repeated package scripts with known inputs. Skip remote caching when transfers cost more than the work. [Caching](https://turborepo.dev/docs/crafting-your-repository/caching) |
| Nx <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Use the project graph to select affected tasks. | Choose it when changes cross many projects. A few independent packages may need only workspace scripts. [Affected tasks](https://nx.dev/docs/features/ci-features/affected) |
| Vite 8 <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Serve an app in development and bundle it with Rolldown. Oxc handles transforms. | Trial it for a web app with compatible plugins. Check both dev and production output before migrating. [Vite 8 release](https://vite.dev/blog/announcing-vite8) |
| Turbopack <span class="rv-label">Adoption Growing · Maturity Stable</span> | Bundle a Next.js app for development and production. | Use it for a supported Next.js setup. Check webpack plugin requirements before switching. [Next.js documentation](https://nextjs.org/docs/app/api-reference/turbopack) |
| esbuild <span class="rv-label">Adoption Unknown · Maturity Experimental (late beta)</span> | Bundle or transform JavaScript and TypeScript. | Good for a small build script. Add a separate type check if CI must catch type errors. [Project FAQ](https://esbuild.github.io/faq/#production-readiness) |
| Biome <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Format and lint supported files in one pass. | Compare your required rules with Biome’s coverage before replacing ESLint and Prettier. [Biome](https://biomejs.dev/) |
| Oxlint <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Lint JavaScript and TypeScript. | Try it on slow lint jobs. Keep required checks that it cannot express. [Stable release](https://oxc.rs/blog/2025-06-10-oxlint-stable) |

</div>
</details>

<details class="tool-notes">
<summary>Preview, publish and control exposure</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'When to choose it'">

| Tool | Use it for | When to choose it |
|---|---|---|
| Preview deployments <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Give a branch or pull request a working URL. | Use isolated data to review behaviour. A preview cannot confirm the production rollout. [Deployment environments](https://vercel.com/docs/deployments/environments) |
| Changesets <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Record intended version bumps and changelogs beside a change. | Use it when packages ship on their own schedules. App-only deployments may need just an artifact ID. [Changesets](https://github.com/changesets/changesets) |
| Renovate <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Open dependency update pull requests. | Group related updates and cap open requests if reviews queue up. A rare update can stay manual. [Renovate](https://docs.renovatebot.com/) |
| LaunchDarkly <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Target a stable group and extend a percentage rollout. | Use managed targeting across services. A single deployment setting can cover a global on/off switch. [Rollouts](https://launchdarkly.com/docs/home/releases/percentage-rollouts) |
| Statsig <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Gate a feature by rules or rollout percentage. | Consider it when flags and experiments share a platform. A rollout alone cannot establish a product effect. [Feature gates](https://docs.statsig.com/feature-flags/overview) |
| GrowthBook <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Manage flags and experiments with a self-hosting option. | Consider it when deployment control matters. Include the cost of operating it yourself. [Feature flags](https://www.growthbook.io/products/feature-flags) |
| OpenFeature <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Give application code a shared API for flag evaluation. | Use a provider to supply the actual values. A direct SDK is simpler for a small app with one provider. [Evaluation specification](https://openfeature.dev/specification/sections/flag-evaluation/) |

</div>
</details>

<details class="tool-notes">
<summary>Find owners and measure delivery</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'When to choose it'">

| Tool | Use it for | When to choose it |
|---|---|---|
| Backstage <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Keep a catalog of services, owners and documentation. | Useful when engineers repeatedly lose time finding owners. A maintained directory can serve a small team. [Software catalog](https://backstage.io/docs/features/software-catalog/) |
| DORA <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Track delivery throughput and instability for a service. | Follow trends after a change. Workload differences make cross-team rankings misleading. [Five metrics](https://dora.dev/guides/dora-metrics/) |
| SPACE <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Examine satisfaction, performance, activity, communication and flow. | Pair a system measure with developer feedback. Activity on its own hides interruptions and support work. [SPACE paper](https://www.microsoft.com/en-us/research/publication/the-space-of-developer-productivity-theres-more-to-it-than-you-think/) |
| DX Core 4 <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Connect speed, effectiveness, quality and business impact. | Use it for a broader view of engineering work. Use a build trace to diagnose one slow job. [Framework](https://docs.getdx.com/dx-core-4/) |

</div>
</details>
