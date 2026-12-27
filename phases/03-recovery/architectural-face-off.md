# Can a reader recover from a dead link? · Choose a design

An old newsletter sends customers to /old/lagoon. Some clients read a 404 body. Others stop or try an index.

| Alternative | What you gain | Cost or failure to look for |
|---|---|---|
| Bare 404 | Simple, truthful status | No guidance for a reader that can recover |
| 404 with specific recovery links | A client can recover in one more request | Requires maintaining relevant destinations |
| Add an optional llms.txt index | A small curated route map | Not every client consults it and links can rot |

**Decision question** · When is a direct redirect appropriate, and why preserve a real 404 for this deliberately ambiguous old URL?

**Before coding** · Predict requests to reach K01 via a direct recovery link versus via the index. Run `npm run probe -- 03 http://127.0.0.1:3000`. Trace T02 with and without reading error bodies. Count redirects and failed requests.

Record the leading alternative and its strongest objection in [your decision record](../../templates/decision.md). You may combine designs if you isolate the variable you intend to test.

[Next · Build](prompts.md)
