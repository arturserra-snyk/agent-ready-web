# 05 · A requirement changed

The browser exposes an API but the client lists no form tools. Isolate a minimal form from your app, compare it with a JS registration and document which layer you can actually rule out.

Before patching, replay the affected acceptance check and save the result. Predict which layer should absorb the change. Make the smallest adjustment in a separate commit and rerun the original case as well. If the design already handles the change, demonstrate that with evidence. Restore the canonical fixture afterward.

[Return to the checkpoint](README.md)
