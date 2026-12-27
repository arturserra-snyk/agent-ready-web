# 01 · Experiment

Compare task T01 before and after the edit. Count correct ID, price, availability and source path out of four. Run `npm run probe -- 01 http://127.0.0.1:3000`. Keep the URL constant. This measures retrievability, never search ranking.

**Core** · Which representation is authoritative, and what can a local experiment actually tell you about GEO? Run one controlled pair using your chosen design and the cheapest counterexample or control. Use the same starting data for each run. Record failures. A single pair is a smoke test.

**Extended** · Build the strongest competing option from the [face-off](architectural-face-off.md). Alternate A/B and B/A, resetting state between trials. Run at least three trials per task and variant. Compare raw counts before summarizing. Keep inconclusive outcomes.

For task IDs, see [benchmark prompts](../../evaluation/benchmark-tasks.json). For direct checks, attach command output to the [experiment record](../../templates/experiment.md). For agent runs, follow [scoring](../../evaluation/README.md).

[Open the change request after recording the baseline](change-request.md)
