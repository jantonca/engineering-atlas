### What can shoppers share?

In this shop, a description can be ten minutes old. Price and stock can change in seconds. Ask the shop how quickly it must remove a recalled product or change an offer.

Cache the **public page** at the CDN, the network that serves copies near shoppers. Keep a separate copy for each product, market and language. The browser asks for price and stock separately from the page.

The chart shows another option. The server sends the description first, then streams the offer. If the offer includes a member discount, keep the full response out of the shared cache. Other shoppers can still share the public description. [How HTTP caching works](/web-platform-foundations/#http-caching).
