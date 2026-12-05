### Which tool answers your question?

Maturity applies to the feature listed. Adoption is unknown where published figures do not establish how widely teams use it.

<details class="tool-notes">
<summary>Collect and investigate browser signals</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'When to choose it'">

| Tool | Use it for | When to choose it |
|---|---|---|
| OpenTelemetry JS in the browser <span class="rv-label">Adoption Unknown · Maturity Experimental</span> | Instrument operations and export spans to a compatible backend. | Choose it for portable traces across services. Budget time to test browser instrumentation, which is experimental even though JS tracing is stable. A managed browser SDK can be simpler for a small team. [JavaScript status](https://opentelemetry.io/docs/languages/js/#status-and-releases) |
| Sentry <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Link a browser error to its trace and session replay. | Start here when a developer needs to see what happened before a crash. Use error details alone if the team cannot safely capture a checkout replay. [Session Replay](https://docs.sentry.io/product/session-replay/) |
| Datadog Browser RUM <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Compare actions, errors and views across browser sessions. | Useful if frontend and operations teams already investigate in Datadog. Check sampling before using session counts for an SLO. [Browser monitoring](https://docs.datadoghq.com/real_user_monitoring/application_monitoring/browser/) |
| Grafana Faro <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Collect frontend errors, performance signals and traces for Grafana. | Fits a team that already uses Grafana dashboards and wants browser context. A focused error tracker needs less setup for one crashing view. [Frontend Observability](https://grafana.com/docs/grafana-cloud/observe-and-act/monitor-applications/frontend-observability/) |
| Honeycomb <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Group events by release and browser, then inspect an affected trace. | Choose it for open-ended questions across many attributes. A counter and alert can cover one known failure. [Investigating in Honeycomb](https://docs.honeycomb.io/investigate) |

</div>
</details>

<details class="tool-notes">
<summary>Reach the responder and coordinate the incident</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'When to choose it'">

| Tool | Use it for | When to choose it |
|---|---|---|
| PagerDuty <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Reach the person on call and escalate an unacknowledged page. | Choose it when cover changes by shift. Route slow follow-up work to the backlog. [Escalation policies](https://docs.pagerduty.com/incident-management/schedules/escalation-policies) |
| incident.io <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Build a shared timeline of decisions, updates and recovery. | Useful when several responders need the same record. A named lead and a shared document can handle a small incident. [Incident timelines](https://incident.io/changelog/tell-the-full-story-with-your-incident-timeline) |

</div>
</details>
