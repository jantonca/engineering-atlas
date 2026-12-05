<h3 id="keep-the-market-when-the-language-changes">Choose a cache key for localized HTML</h3>

A US-market request can ask for Arabic copy and a USD quote. If public HTML varies by language or market, represent both in the cache key. Keep the product and market when switching language. Server and client must agree on locale and formatting inputs during hydration.

<h3 id="give-the-translator-the-whole-sentence">Translate the whole message</h3>

Pass the quantity into a translated message. Arabic has a distinct form for two. Use `Intl.NumberFormat` with the currency supplied by the pricing service. Locale controls presentation. A currency conversion requires a separate price decision.

Set the document language and base direction. Use logical spacing, isolate mixed-direction identifiers with `bdi` and retain meaningful DOM order. Verify with long labels, zero, one, two and larger quantities. Test keyboard flow and have a fluent reader check the result. [W3C on text direction](https://www.w3.org/International/questions/qa-html-dir) · [ECMA-402](https://tc39.es/ecma402/) · [ICU messages](https://unicode-org.github.io/icu/userguide/format_parse/messages/)
