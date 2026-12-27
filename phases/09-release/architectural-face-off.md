# Would you ship it? · Choose a design

The CTO wants a release decision. A partner also wants to search inventory without an open browser. Separate the measured value of the page integration from the business case for a server.

| Alternative | What you gain | Cost or failure to look for |
|---|---|---|
| Ordinary UI only | Lowest additional maintenance | Interaction can require more navigation |
| WebMCP plus UI fallback | Uses the active page and its current context | Depends on a supporting browser and client |
| Traditional MCP server over the same service | Can support clients outside a page session | Adds integration, authentication and service ownership |

**Decision question** · Which client needs which interface, and how much additional complexity can your actual evidence justify?

**Before coding** · Predict the winner on T03, T04 and T07 before replaying matched tasks. Compare time and cost only for equivalent task sets. Add T09 and T10 as independent safety checks. For an unbuilt server mark results unmeasured.

Record the leading alternative and its strongest objection in [your decision record](../../templates/decision.md). You may combine designs if you isolate the variable you intend to test.

[Next · Build](prompts.md)
