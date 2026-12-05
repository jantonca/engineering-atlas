<details class="tool-notes">
<summary>Which tool fits the test?</summary>

<div class="rv-table" style="--c2:'When it helps';--c3:'What to check'">

| Tool | When it helps | What to check |
|---|---|---|
| PostHog <span class="rv-label">Adoption uncertain · Maturity stable</span> | Use existing product events and flags in one experiment. | Log exposure when a shopper reaches the checkout. A flag read on the home page includes people who never see it. [PostHog experiments](https://posthog.com/docs/experiments/creating-an-experiment) |
| Statsig <span class="rv-label">Adoption growing · Maturity stable</span> | Its warehouse-native product can analyse groups assigned by another system. | Check the plan and the cost of running queries in your warehouse. [Statsig Warehouse Native](https://docs.statsig.com/statsig-warehouse-native/introduction) |
| GrowthBook <span class="rv-label">Adoption uncertain · Maturity stable</span> | Join assignments to payments in your own warehouse. | Your team must map shopper IDs and define a reliable assignment query. [GrowthBook data sources](https://docs.growthbook.io/app/datasources) |
| Optimizely Web Experimentation <span class="rv-label">Adoption uncertain · Maturity stable</span> | Let a team test page variants with a visual editor. | A late edit can briefly show the original page. Test what shoppers see on a slow load. [Optimizely on flicker](https://docs.optimizely.com/web-experimentation/docs/6P2o-fix-flashing-or-flickering-variation-content) |
| Amplitude Experiment <span class="rv-label">Adoption uncertain · Maturity stable</span> | Connect a feature exposure to later behaviour in Amplitude. | Check event order when sending custom exposure events. A missing variant property can exclude shoppers. [Amplitude event tracking](https://amplitude.com/docs/feature-experiment/under-the-hood/event-tracking) |
| Google Analytics 4 <span class="rv-label">Adoption uncertain for experiments · Maturity stable</span> | Report a partner tool’s variants against existing analytics events. | You need a separate A/B tool to assign shoppers and serve each checkout. [Google’s integration guide](https://support.google.com/analytics/answer/13468470?hl=en) |

</div>

Maturity refers to the capability listed. Statsig reports growth in experiments and feature gates together. The other sources do not establish how widely teams use each tool for experiments. [Statsig usage report](https://statsig.com/blog/statsig-2025-recap)

</details>
