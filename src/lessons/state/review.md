<ol class="rv-summary">
<li><span><b>Ownership.</b> A show link belongs in the URL. Preview playback belongs to this desk. The station owns the running order.</span></li>
<li><span><b>Freshness.</b> A timer sets how long a desk trusts its copy. A write can make the copy wrong before the timer ends.</span></li>
<li><span><b>Delivery.</b> Poll for occasional reads, stream a listen-only feed, or open a socket for frequent traffic both ways. Decide how to recover missed changes.</span></li>
<li><span><b>Conflict.</b> Merge edits to the shared cue. Claim the single slot with an atomic check at the station.</span></li>
<li><span><b>Recovery.</b> Keep confirmed data and pending writes separate. After a rejection, remove that write and reconcile the remaining edits against the current version.</span></li>
</ol>

### Words for a studio handover

<div class="rv-terms">
<div><h4>A copy</h4><dl><dt>Query key</dt><dd>The identity of one cached result, including inputs that change its meaning.</dd><dt>Invalidation</dt><dd>Mark a result as needing a fresh read.</dd><dt>Eviction</dt><dd>Remove an entry from the cache.</dd></dl></div>
<div><h4>A connection</h4><dl><dt>Snapshot</dt><dd>The complete state for a chosen scope at one point in time.</dd><dt>Cursor</dt><dd>A position in a stream from which to resume.</dd><dt>Presence</dt><dd>Temporary information such as a producer’s cursor or online status.</dd></dl></div>
<div><h4>A write</h4><dl><dt>Optimistic update</dt><dd>A local preview of a write that still needs confirmation.</dd><dt>Idempotency key</dt><dd>An identifier the server uses to recognise retries of the same operation.</dd><dt>Convergence</dt><dd>Replicas reach the same state after they receive the same changes.</dd></dl></div>
</div>

### What AI changes in a sync review

An assistant can turn one bug report into several event sequences. Give it a trace with a lost acknowledgement, a reconnect and two pending edits. Ask it to reorder the arrivals and predict both screens after each step. Run those sequences with two clients. Check the station log for one accepted write and inspect the outbox for unrelated edits that should survive.

An assistant can draft a merge rule. The producers still decide whether conflicting edits should combine, replace each other or wait for a human. The answer can differ for two fields in the same document. [Guide 02 on checking agent work](/ai-assisted-engineering/)
