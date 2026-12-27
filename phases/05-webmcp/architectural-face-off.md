# Can the agent discover a page tool? · Choose a design

The filters already work for shoppers. Expose one read-only operation and determine whether an agent can discover and choose it.

| Alternative | What you gain | Cost or failure to look for |
|---|---|---|
| Annotate the search form | Named controls supply inputs and the UI remains familiar | The available schema follows the form and client support can vary |
| Register a JavaScript tool | Explicit schema, errors and structured output | You own registration and cleanup |
| Keep the ordinary UI as control | Available to existing users | The agent must interpret and manipulate the controls |

### Who supplies the layout?

- **Form.** Try `toolname="find_keyboards"` and a precise `tooldescription` on your existing form. Give the layout control a label and a name. Inspect the submitted fields. Does your client preserve the selected value when the agent omits it? Keep the normal submit path. Reserve `toolautosubmit` for operations you have decided are safe to run automatically.
- **JavaScript.** Read the current layout inside `execute`, pass it to the same search operation the form uses, then render the matches and return their IDs, prices and URLs. Declare what happens if the agent supplies a different layout. Keep credentials out of the result.
- **Explicit filters.** Require the caller to supply layout for this operation. This can make replay simpler. How will the caller know Nora’s choice, and what happens if it changed?

Use a secure context such as localhost in development or HTTPS in production. Check the [draft](https://webmachinelearning.github.io/webmcp/) for JavaScript and [Chrome’s implementation](https://developer.chrome.com/docs/ai/webmcp) for experimental form support. A client may support only one path. For example, the reference lab listed JavaScript alone in one rehearsal.

**Decision question** · Which part of your form maps cleanly to the task, and which constraints need explicit validation?

**Before coding** · Predict which variant will be listed and selected on T03. Compare the phase 04 UI with a single enabled tool variant. Record API present, registration outcome, listing, invocation and correctness independently. Try a forced invocation in a separate diagnostic run.

Record the leading alternative and its strongest objection in [your decision record](../../templates/decision.md). You may combine designs if you isolate the variable you intend to test.

[Next · Build](prompts.md)
