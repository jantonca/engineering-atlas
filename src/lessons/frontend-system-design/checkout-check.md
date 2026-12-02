### What if the order changes?

At checkout, check the buyer, variant and price before accepting the order. If the price changed, show the new total and ask the buyer to accept it.

**What if the confirmation gets lost?** Look up the original order. Use the **same attempt ID** if the shopper retries, so the server can recognise the order it already took.

Sources checked 30 November 2026. [HTTP caching, RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html), [HTTP idempotent methods, RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2), [Stripe’s example of an idempotency key](https://docs.stripe.com/api/idempotent_requests).
