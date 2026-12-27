# Can the agent discover a page tool? · Choose a design

The filters already work for shoppers. Expose one read-only operation and determine whether an agent can discover and choose it.

| Alternative | What you gain | Cost or failure to look for |
|---|---|---|
| Annotate the search form | Named controls supply inputs and the UI remains familiar | The available schema follows the form and client support can vary |
| Register a JavaScript tool | Explicit schema, errors and structured output | You own registration and cleanup |
| Keep the ordinary UI as control | Available to existing users | The agent must interpret and manipulate the controls |

**Decision question** · Which part of your form maps cleanly to the task, and which constraints need explicit validation?

**Before coding** · Predict which variant will be listed and selected on T03. Compare the phase 04 UI with a single enabled tool variant. Record API present, registration outcome, listing, invocation and correctness independently. Try a forced invocation in a separate diagnostic run.

Record the leading alternative and its strongest objection in [your decision record](../../templates/decision.md). You may combine designs if you isolate the variable you intend to test.

[Next · Build](prompts.md)
