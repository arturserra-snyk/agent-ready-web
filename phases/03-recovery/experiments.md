# 03 · Experiment

Predict requests to reach K01 via a direct recovery link versus via the index. Run `npm run probe -- 03 http://127.0.0.1:3000`. Trace T02 with and without reading error bodies. Count redirects and failed requests.

**Core** · When is a direct redirect appropriate, and why preserve a real 404 for this deliberately ambiguous old URL? Run one controlled pair using your chosen design and the cheapest counterexample or control. Use the same starting data for each run. Record failures. A single pair is a smoke test.

**Extended** · Build the strongest competing option from the [face-off](architectural-face-off.md). Alternate A/B and B/A, resetting state between trials. Run at least three trials per task and variant. Compare raw counts before summarizing. Keep inconclusive outcomes.

For task IDs, see [benchmark prompts](../../evaluation/benchmark-tasks.json). For direct checks, attach command output to the [experiment record](../../templates/experiment.md). For agent runs, follow [scoring](../../evaluation/README.md).

[Open the change request after recording the baseline](change-request.md)
