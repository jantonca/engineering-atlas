### Choose a tool by the state it owns

Adoption describes how widely teams use a tool. Maturity describes how stable it is. More React survey respondents report using Zustand and TanStack Query. **Unknown** means the sources give too little information to judge. Sources checked **3 December 2026**. [State management survey](https://2025.stateofreact.com/en-US/libraries/state-management/) · [Data loading survey](https://2025.stateofreact.com/en-US/libraries/data-loading/)

<details class="tool-notes">
<summary>State inside the browser</summary>

<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Trade-off or alternative'">

| Tool | Use it for | Trade-off or alternative |
|---|---|---|
| TanStack Query <span class="rv-label">Adoption Growing · Maturity Stable</span> | Share a cached server response. Use a query key for each distinct result and set how long it stays fresh. | A draft belongs to its editor. Copying it into the query cache lets a background refresh overwrite unfinished work. [Query defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults) |
| Zustand <span class="rv-label">Adoption Growing · Maturity Stable</span> | Keep a small shared client store. Each view can subscribe to the fields it uses. | For a menu open in one component, local state is enough. [Zustand](https://zustand.docs.pmnd.rs/) |
| Jotai <span class="rv-label">Adoption unknown · Maturity Stable</span> | Split client state into atoms. A derived atom can calculate a total from the items the user selected. | A direct calculation in the component is simpler when only one view needs the total. [Jotai](https://jotai.org/) |
| Redux Toolkit <span class="rv-label">Adoption Standard in Redux apps · Maturity Stable</span> | Describe changes with actions and reducers. Inspect the sequence that led several views to the wrong state. | A small store has less setup. If the app already uses Redux, its optional RTK Query can own the server cache. [Redux Toolkit](https://redux.js.org/toolkit/introduction/getting-started) |
| XState <span class="rv-label">Adoption unknown · Maturity Stable</span> | Define which events can move a submission from pending to accepted, rejected or ready to retry. | A boolean is enough to track whether a menu is open. A state machine helps when you need to rule out a change, such as retrying a submission that already succeeded. [XState](https://stately.ai/docs/xstate/v5) |
| Preact Signals <span class="rv-label">Adoption unknown · Maturity Stable</span> | Derive a value from signals and update the views that read it. | Use a query cache to decide when to refresh data from a server. Native JavaScript signals are a separate Stage 1 proposal with **Draft** maturity. [Preact Signals](https://preactjs.com/guide/v11/signals/) · [TC39 proposal](https://github.com/tc39/proposal-signals) |

</div>

</details>

<details class="tool-notes">
<summary>Changes across a connection</summary>

<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Trade-off or alternative'">

| Tool | Use it for | Trade-off or alternative |
|---|---|---|
| Server-sent events <span class="rv-label">Adoption unknown · Maturity Stable</span> | Stream text events from a server to a browser. EventSource reconnects and can send the last event ID. | The server must keep enough history to replay a gap. Periodic HTTP reads are simpler if a delay is acceptable. [HTML standard](https://html.spec.whatwg.org/multipage/server-sent-events.html) |
| WebSocket <span class="rv-label">Adoption unknown · Maturity Stable</span> | Send frequent messages in both directions on one connection, such as cursor positions in a shared editor. | The application decides how to recover missed edits. An event stream plus ordinary HTTP writes may suit a mostly read-only view. [WebSockets standard](https://websockets.spec.whatwg.org/) |
| Zero <span class="rv-label">Adoption unknown · Maturity Stable</span> | Sync a query result into the browser for fast local reads. The server checks optimistic writes. | Cached reads continue offline. Writes can queue during a short reconnect, but Zero rejects new writes once disconnected. An offline editor needs another way to save drafts. [Connection states](https://zero.rocicorp.dev/docs/connection) · [Core release status](https://zero.rocicorp.dev/docs/status) |
| Electric Sync (ElectricSQL) <span class="rv-label">Adoption unknown · Maturity Stable</span> | Stream a selected set of Postgres rows, called a *shape*, to local clients over HTTP. | Writes go through your own API. Use ordinary reads when refreshing a single record is enough. [Electric Sync](https://electric.ax/docs/sync/) · [Write patterns](https://electric.ax/docs/sync/guides/writes) |

</div>

</details>

<details class="tool-notes">
<summary>A document with several writers</summary>

<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Trade-off or alternative'">

| Tool | Use it for | Trade-off or alternative |
|---|---|---|
| Yjs <span class="rv-label">Adoption unknown · Maturity Stable</span> | Let editors change shared text and merge their updates. Choose a provider to carry updates between peers. | For a form submitted as one unit, a version check and a review of conflicting fields can be simpler. [Yjs](https://docs.yjs.dev/) |
| Automerge <span class="rv-label">Adoption unknown · Maturity Stable</span> | Keep editable local documents and merge concurrent changes after time offline. | Two users can set the same field to different values. Automerge picks a consistent visible value and lets the app inspect the alternatives. The product still needs a rule for that field. [Conflict rules](https://automerge.org/docs/reference/documents/conflicts/) |
| Liveblocks Sync <span class="rv-label">Adoption unknown · Maturity Stable for Storage</span> | Use a hosted service to persist a shared document and deliver changes to other people in the room. | Choose a self-hosted provider when you need to operate the service yourself. [Liveblocks Sync](https://liveblocks.io/docs/products/sync) · [Storage release](https://liveblocks.io/docs/api-reference/upgrading/1.0) |
| PartyServer <span class="rv-label">Adoption unknown · Maturity uncertain (pre-1.0)</span> | Build a room on Cloudflare Durable Objects. Broadcast updates and add Y-PartyServer for shared Yjs documents. | You run the Worker and own the room logic. Liveblocks provides managed rooms. [Cloudflare libraries](https://github.com/cloudflare/partykit) · [Package version](https://raw.githubusercontent.com/cloudflare/partykit/main/packages/partyserver/package.json) |
| PartyKit hosted platform <span class="rv-label">Adoption unknown · Maturity Retired</span> | Recognise the former host in older examples. Its announced shutdown date was 23 October 2026. | Start new rooms with PartyServer on your own Cloudflare account. The shutdown notice distinguished existing Workers in customer accounts from PartyKit-hosted projects. [Shutdown notice](https://blog.partykit.io/posts/hosted-platform-shutdown) · [Migration guide](https://docs.partykit.io/guides/migrate-to-partyserver/) |

</div>

</details>
