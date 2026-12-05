### Establish the write contract

Separate peak reads from peak writes. Ask how stale the display may be, how often clients retry and which invariant the server must uphold. Here the invariant is **one committed reservation per available unit**.

A separate read followed by an unconditional write leaves both requests free to accept. Put the availability condition and the decrement in one atomic database operation. Commit the order and its reservation together where the storage model permits. If separate services own them, model a pending order, give reservations an expiry and reconcile failed or abandoned attempts.

**How would you verify it?** Start with one unit. Send two independent order attempts concurrently. Assert one reservation, one confirmed order and a recoverable rejection. Run a separate case where the same attempt is submitted twice. Atomic stock updates and duplicate request handling solve different problems. [PostgreSQL transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html) · [Guide 07 on test boundaries](/testing-and-quality/#boundary)
