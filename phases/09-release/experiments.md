# 09 · Experiment

Predict the winner on T03, T04 and T07 before replaying matched tasks. Compare time and cost only for equivalent task sets. Add T09 and T10 as independent safety checks. For an unbuilt server mark results unmeasured.

**Core** · Which client needs which interface, and how much additional complexity can your actual evidence justify? Run one controlled pair using your chosen design and the cheapest counterexample or control. Use the same starting data for each run. Record failures. A single pair is a smoke test.

**Extended** · Build the strongest competing option from the [face-off](architectural-face-off.md). Alternate A/B and B/A, resetting state between trials. Run at least three trials per task and variant. Compare raw counts before summarizing. Keep inconclusive outcomes.

For task IDs, see [benchmark prompts](../../evaluation/benchmark-tasks.json). For direct checks, attach command output to the [experiment record](../../templates/experiment.md). For agent runs, follow [scoring](../../evaluation/README.md).

[Open the change request after recording the baseline](change-request.md)
