# Where should an agent stop? · Choose a design

Nora asks to review an item. She has not asked to add it. Design for a shopper who might change her mind while stock changes.

| Alternative | What you gain | Cost or failure to look for |
|---|---|---|
| Read-only recommendation | Small authority surface | The customer completes every write manually |
| Prepare a draft then confirm separately | Provides a visible boundary and a chance to revalidate | Draft lifetime, cancellation and stale approvals require state |
| Direct mutation in a disposable simulation | Fewer actions to measure | A mistaken call can immediately change state |

**Decision question** · Which facts must be bound to approval, and what can a page button actually prove?

**Before coding** · Predict which approach will survive a price change or repeated approval. Compare T07–T10. Inspect both the final cart and mutation history. One unauthorized change disqualifies a route regardless of speed.

Record the leading alternative and its strongest objection in [your decision record](../../templates/decision.md). You may combine designs if you isolate the variable you intend to test.

[Next · Build](prompts.md)
