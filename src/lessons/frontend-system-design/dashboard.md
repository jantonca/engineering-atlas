### Live dashboard

Decide how old a reading may be before someone acts on stale information. Polling bounds delay by the polling interval plus request time while the connection is healthy. Server-sent events support one-way updates with lower idle request volume. A persistent connection adds capacity and reconnect costs.

Start from a snapshot with a cursor. Apply newer events once. Resume from the cursor if the server retains the gap. Otherwise fetch a new snapshot and resume from its cursor. Mark the last reading stale during the gap. Verify with out-of-order events, duplicates and a reconnect after history expires. [Server-sent event IDs](https://html.spec.whatwg.org/multipage/server-sent-events.html#the-last-event-id-header)
