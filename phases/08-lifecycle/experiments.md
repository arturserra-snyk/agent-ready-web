# 08 · Experiment

Predict active tool counts through enter, leave and return. Run T11 twice, once with immediate resolution and once with a delayed handler. Log stale UI updates separately from registry state.

**Core** · Who owns registration, and what happens to calls already running when the owner goes away? Run one controlled pair using your chosen design and the cheapest counterexample or control. Use the same starting data for each run. Record failures. A single pair is a smoke test.

**Extended** · Build the strongest competing option from the [face-off](architectural-face-off.md). Alternate A/B and B/A, resetting state between trials. Run at least three trials per task and variant. Compare raw counts before summarizing. Keep inconclusive outcomes.

For task IDs, see [benchmark prompts](../../evaluation/benchmark-tasks.json). For direct checks, attach command output to the [experiment record](../../templates/experiment.md). For agent runs, follow [scoring](../../evaluation/README.md).

[Open the change request after recording the baseline](change-request.md)
