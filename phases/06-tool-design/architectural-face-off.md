# Should a tool mirror the controls? · Choose a design

A shopper describes an outcome in a sentence. Product wants fewer failed searches when the UI changes.

| Alternative | What you gain | Cost or failure to look for |
|---|---|---|
| One tool per control | Can express arbitrary UI sequences | Order, partial state and redesigns become client concerns |
| One typed search operation | Predictable filters and reusable validation | The caller must translate natural language |
| A free-text recommendation operation | Can absorb vague requests | Interpretation, ranking and explanations become harder to reproduce |

**Decision question** · Which arguments express customer intent and which merely expose your current layout?

**Before coding** · Predict calls and retries for T03–T06. Run each with the current design and an alternative adapter over the same search function. Compare matched IDs, error recovery and the number of intermediate states.

Record the leading alternative and its strongest objection in [your decision record](../../templates/decision.md). You may combine designs if you isolate the variable you intend to test.

[Next · Build](prompts.md)
