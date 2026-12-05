### What if the response is lost after commit?

A client timeout leaves the outcome unknown. Keep the attempt ID across a retry. The server must bind that ID to the caller and payload, persist the resulting order, and coordinate concurrent duplicates. A different payload needs a new attempt. Define how long a key remains valid.

Look up the original attempt before inviting another purchase. If the price has changed, show the new total and request acceptance. Verify by dropping the first response after commit, retrying with the same key and counting the resulting orders. [HTTP idempotency](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) · [Stripe’s idempotency contract](https://docs.stripe.com/api/idempotent_requests)
