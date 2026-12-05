### Scope each response to its request

A quote identifies the variant, market, currency and expiry. A stock read returns availability as of a point in time. Keep the description and any completed fields visible while the others load. Give the failed field a retry action and a deadline.

If the selected variant changes, cancel obsolete work where possible. Compare the response key with the current selection before committing it to UI state. Test by making the first request finish last. Count offer timeouts separately from page-load failures. [Guide 05 on state and real-time data](/state-and-real-time-data/)
