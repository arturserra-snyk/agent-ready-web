# 05 · Experiment

Predict which variant will be listed and selected on T03. Compare the phase 04 UI with a single enabled tool variant. Record API present, registration outcome, listing, invocation and correctness independently. Try a forced invocation in a separate diagnostic run.

**Core** · Which part of your form maps cleanly to the task, and which constraints need explicit validation? Run one controlled pair using your chosen design and the cheapest counterexample or control. Use the same starting data for each run. Record failures. A single pair is a smoke test.

### Change one thing between searches

Run this diagnostic separately from T03. T03 names the layout, so it cannot tell you whether the page used an existing selection.

1. In a fresh catalog, select **US**. Ask “Find a quiet keyboard for $100 or less using my selected layout.” Keep the view mounted.
2. Change only the layout to **UK**. Repeat the same request. Capture the effective filters, visible IDs and returned IDs for each call.
3. Compare the traces below. If the agent supplied the layout explicitly, record that fact. A correct answer alone cannot establish that the handler read the page state.

| Selected layout | Expected available match | Failure worth investigating |
|---|---|---|
| US | K01 · Lagoon 65 · $89 | K03 costs less but has no stock |
| UK | K05 · Mist 65 · $79 | K01 suggests a stale or explicit US filter |

If both K01 and K05 appear, check whether layout was dropped. Change the UI back to US and verify the ordinary form still works. For a tool that requires explicit filters, test omission separately and check the documented error or clarification. For an HTML navigation, compare the submitted fields and resulting page. Mark structured output unavailable if your client returns none.

**Extended** · Build the strongest competing option from the [face-off](architectural-face-off.md). Alternate A/B and B/A, resetting state between trials. Run at least three trials per task and variant. Compare raw counts before summarizing. Keep inconclusive outcomes.

For task IDs, see [benchmark prompts](../../evaluation/benchmark-tasks.json). For direct checks, attach command output to the [experiment record](../../templates/experiment.md). For agent runs, follow [scoring](../../evaluation/README.md).

[Open the change request after recording the baseline](change-request.md)
