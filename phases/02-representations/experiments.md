# 02 · Experiment

Predict the byte reduction and number of product facts preserved. Run `npm run probe -- 02 http://127.0.0.1:3000`. Compare both decoded bodies for K01 and K03 in both request orders. If counting tokens, name the tokenizer.

**Core** · Should content be simplified at the origin or at consumption time? Which failure costs more than a few extra bytes? Run one controlled pair using your chosen design and the cheapest counterexample or control. Use the same starting data for each run. Record failures. A single pair is a smoke test.

**Extended** · Build the strongest competing option from the [face-off](architectural-face-off.md). Alternate A/B and B/A, resetting state between trials. Run at least three trials per task and variant. Compare raw counts before summarizing. Keep inconclusive outcomes.

For task IDs, see [benchmark prompts](../../evaluation/benchmark-tasks.json). For direct checks, attach command output to the [experiment record](../../templates/experiment.md). For agent runs, follow [scoring](../../evaluation/README.md).

[Open the change request after recording the baseline](change-request.md)
