### Choose a stop condition before shifting traffic

The original version failed on 990 of 99,000 attempts (1%). The new version failed on 60 of 1,000 (6%). With a pre-agreed limit of twice the original failure rate after 1,000 attempts per group, pause expansion. Compare device, market and payment mix before attributing the difference to the release. Use the same denominator and observation window for both groups.

### Roll back without losing accepted orders

Track order creation and confirmation display separately by attempt ID and client version. Old tabs still need compatible API responses and script assets after rollback. Route new attempts to the old version. Reconcile in-flight attempts with the order service before enabling another submit. Verify that confirmation delivery recovers as well as the order success rate. [Google SRE on canaries](https://sre.google/workbook/canarying-releases/) · [Guide 07 on release evidence](/testing-and-quality/#release)
