# 00 · Experiment

Predict how many of the six detail pages expose a name and price before scripts run. Compare `npm run probe -- 00 http://127.0.0.1:3000` with the rendered pages. Replace the port throughout with your own. Log the difference even if intentional.

**Core** · Where should the initial catalog and product facts come from, and which state belongs in the browser? Run one controlled pair using your chosen design and the cheapest counterexample or control. Use the same starting data for each run. Record failures. A single pair is a smoke test.

**Extended** · Build the strongest competing option from the [face-off](architectural-face-off.md). Alternate A/B and B/A, resetting state between trials. Run at least three trials per task and variant. Compare raw counts before summarizing. Keep inconclusive outcomes.

For task IDs, see [benchmark prompts](../../evaluation/benchmark-tasks.json). For direct checks, attach command output to the [experiment record](../../templates/experiment.md). For agent runs, follow [scoring](../../evaluation/README.md).

[Open the change request after recording the baseline](change-request.md)
