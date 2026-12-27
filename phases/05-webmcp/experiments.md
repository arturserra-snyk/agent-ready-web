# 05 · Experiment

Predict which variant will be listed and selected on T03. Compare the phase 04 UI with a single enabled tool variant. Record API present, registration outcome, listing, invocation and correctness independently. Try a forced invocation in a separate diagnostic run.

**Core** · Which part of your form maps cleanly to the task, and which constraints need explicit validation? Run one controlled pair using your chosen design and the cheapest counterexample or control. Use the same starting data for each run. Record failures. A single pair is a smoke test.

**Extended** · Build the strongest competing option from the [face-off](architectural-face-off.md). Alternate A/B and B/A, resetting state between trials. Run at least three trials per task and variant. Compare raw counts before summarizing. Keep inconclusive outcomes.

For task IDs, see [benchmark prompts](../../evaluation/benchmark-tasks.json). For direct checks, attach command output to the [experiment record](../../templates/experiment.md). For agent runs, follow [scoring](../../evaluation/README.md).

[Open the change request after recording the baseline](change-request.md)
