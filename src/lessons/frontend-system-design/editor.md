### Shared editor

A fresh snapshot can erase queued edits. Persist each pending change with an operation ID and its base revision. Keep it until the server acknowledges it. On reconnect, authenticate again, fetch missed changes and reconcile the pending operations. Retrying a previously accepted operation must have the same effect as submitting it once.

If conflicts are rare, conditional saves against a revision plus a merge prompt may suffice. Concurrent typing usually needs an operation-based merge model such as OT or a CRDT. Choose one only if its conflict and undo semantics fit the document. Test concurrent inserts, duplicate delivery, a stale base revision and access revoked while offline. Keep unsent work identifiable.
