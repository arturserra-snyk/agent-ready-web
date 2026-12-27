# 04 · Experiment

Predict the winning route on T01 and T03. Start at the same catalog URL. Record route, correct answers, actions and time. Use `npm run demo` to learn the report format, then score your own observations. Separate human rehearsals from agent trials.

**Core** · Which tasks can be scored fairly across these clients? What counts as a successful answer? Run one controlled pair using your chosen design and the cheapest counterexample or control. Use the same starting data for each run. Record failures. A single pair is a smoke test.

**Extended** · Build the strongest competing option from the [face-off](architectural-face-off.md). Alternate A/B and B/A, resetting state between trials. Run at least three trials per task and variant. Compare raw counts before summarizing. Keep inconclusive outcomes.

For task IDs, see [benchmark prompts](../../evaluation/benchmark-tasks.json). For direct checks, attach command output to the [experiment record](../../templates/experiment.md). For agent runs, follow [scoring](../../evaluation/README.md).

[Open the change request after recording the baseline](change-request.md)
