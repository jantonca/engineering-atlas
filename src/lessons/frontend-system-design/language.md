<h3 id="keep-the-market-when-the-language-changes">Keep the US offer</h3>

An Arabic-speaking shopper in Chicago still gets the **US offer**. Keep market and language distinct in the URL or cache key when they affect public HTML. Offer a language switch that keeps the selected product. Use the language preference as a starting point and honour an explicit choice on the next visit.

<h3 id="give-the-translator-the-whole-sentence">Translate the whole sentence</h3>

Store “two lamps” as one message with a quantity. Arabic has a distinct form for two. Joining a number to a translated singular noun can produce the wrong phrase. Format the supplied USD amount using the chosen **locale**. Changing the symbols or decimal separators does not convert currencies.

### Check the reading order

1. **Set direction.** Set the document language and base direction. Use logical spacing such as inline start. Isolate mixed-direction identifiers so surrounding punctuation stays in place.
2. **Follow the order.** Keep the DOM in meaningful reading order. Try the checkout with a keyboard, longer labels and a screen reader that can pronounce the selected language.
3. **Read the messages.** Have a fluent reviewer check the buying and error messages.

Sources checked 30 November 2026. [W3C guidance on right-to-left documents](https://www.w3.org/International/questions/qa-html-dir), [ECMAScript internationalisation API](https://tc39.es/ecma402/), [ICU guidance on translating messages](https://unicode-org.github.io/icu/userguide/format_parse/messages/).
