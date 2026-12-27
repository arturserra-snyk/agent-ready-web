# 03 · A requirement changed

The index now contains an obsolete path. Break just that path locally. Verify that a test catches the failure and the ordinary path still reaches K01.

Before patching, replay the affected acceptance check and save the result. Predict which layer should absorb the change. Make the smallest adjustment in a separate commit and rerun the original case as well. If the design already handles the change, demonstrate that with evidence. Restore the canonical fixture afterward.

[Return to the checkpoint](README.md)
