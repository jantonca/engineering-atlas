<ol class="rv-summary">
<li><span><b>Ownership.</b> Put shareable filters in the URL. Keep local selection in the tab. Cache confirmed server records by identity.</span></li>
<li><span><b>Freshness.</b> A freshness interval controls reuse. It cannot prevent a concurrent server write.</span></li>
<li><span><b>Delivery.</b> Choose the transport using tolerated delay and traffic direction. Define how clients replay gaps.</span></li>
<li><span><b>Conflict.</b> Merge compatible edits. Enforce exclusive assignment with an atomic conditional write.</span></li>
<li><span><b>Recovery.</b> Pair each pending operation with its result. Remove a rejected overlay and reapply independent work to the newest confirmed base.</span></li>
</ol>

### Terms used in incident reviews

<div class="rv-terms">
<div><h4>Cache</h4><dl><dt>Query key</dt><dd>The identity of one cached result, including every input that changes it.</dd><dt>Invalidation</dt><dd>Mark an entry for refresh.</dd><dt>Eviction</dt><dd>Remove a cached entry.</dd></dl></div>
<div><h4>Live data</h4><dl><dt>Snapshot</dt><dd>A consistent state at a known point in time.</dd><dt>Cursor</dt><dd>A stream position from which the client can resume.</dd><dt>Convergence</dt><dd>Replicas agree after receiving the same changes.</dd></dl></div>
<div><h4>Writes</h4><dl><dt>Optimistic update</dt><dd>Display the expected effect of a pending write.</dd><dt>Idempotency key</dt><dd>An identifier that lets the server recognise retries of the same operation.</dd><dt>Outbox</dt><dd>A local queue of operations awaiting delivery or confirmation.</dd></dl></div>
</div>

### Use AI to vary the event order

Give an assistant a trace with two writes, a lost response and a delayed read. Ask for the smallest ordering that could restore stale data. Replay it with two clients. Check the committed revision, the visible owner and which operations remain in the outbox. The service’s conflict rule determines the expected result. [Guide 02 on checking agent work](/ai-assisted-engineering/)
