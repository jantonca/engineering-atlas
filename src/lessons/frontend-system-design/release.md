### Decide what stops the release

For this example, pause if the new version fails more than twice as often after 1,000 attempts on each version. The new checkout fails six times as often. Pause and check where those failures happened. Did both groups use similar devices and payment methods? If only a few shoppers have tried the new version, gather more evidence before expanding.

Track both **“order created”** and **“confirmation shown”** by version and market. Match them by attempt ID. If the order exists but the screen went blank, the shopper still needs help. Keep payment details out of the logs.

### Practise the way back

Keep the old route and its API contract working while old tabs are open. Introduce new response fields before clients require them. Keep versioned assets available long enough for those tabs. When a release fails, route new attempts back to the old checkout, reconcile in-flight attempts, and check that confirmations recover. Rolling back the frontend cannot undo an accepted order. Guide 12 covers release flags and rollback in depth.

Source checked 30 November 2026. [Google SRE, Canarying releases](https://sre.google/workbook/canarying-releases/).
