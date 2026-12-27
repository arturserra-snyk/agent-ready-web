# Can an answer cite the right product? · Choose a design

Support keeps receiving links to category pages without the selected filters. A shopper needs a stable source for a price and availability claim.

| Alternative | What you gain | Cost or failure to look for |
|---|---|---|
| Visible detail HTML and ordinary links | Readable without script execution | Facts can be hard to extract if headings are ambiguous |
| Add Product metadata to the same page | Explicit fields for consumers that understand them | Stale duplicate values create conflicting evidence |
| Add a short answer near the product heading | Makes qualifiers easier to quote | Handwritten summaries can drift from inventory |

**Decision question** · Which representation is authoritative, and what can a local experiment actually tell you about GEO?

**Before coding** · Compare task T01 before and after the edit. Count correct ID, price, availability and source path out of four. Run `npm run probe -- 01 http://127.0.0.1:3000`. Keep the URL constant. This measures retrievability, never search ranking.

Record the leading alternative and its strongest objection in [your decision record](../../templates/decision.md). You may combine designs if you isolate the variable you intend to test.

[Next · Build](prompts.md)
