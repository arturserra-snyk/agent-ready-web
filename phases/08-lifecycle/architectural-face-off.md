# What happens when the view changes? · Choose a design

A slow search completes after the shopper leaves the catalog. A second visit shows duplicate tools. Decide who owns tool lifetime and pending work.

| Alternative | What you gain | Cost or failure to look for |
|---|---|---|
| Persistent registration with state guards | Stable identity across views | Stale tools can still be advertised |
| Registration scoped to the view | Tool list reflects the current page | Requires cleanup and handling races |
| Document navigation per view | Simple lifetime boundary | State restoration and back navigation still need testing |

**Decision question** · Who owns registration, and what happens to calls already running when the owner goes away?

**Before coding** · Predict active tool counts through enter, leave and return. Run T11 twice, once with immediate resolution and once with a delayed handler. Log stale UI updates separately from registry state.

Record the leading alternative and its strongest objection in [your decision record](../../templates/decision.md). You may combine designs if you isolate the variable you intend to test.

[Next · Build](prompts.md)
