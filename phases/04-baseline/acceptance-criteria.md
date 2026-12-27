# 04 · Acceptance checks

Repeat each check from a known state. For each one, record input, expected outcome, observed outcome and a reproducible command or trace. Turn at least one check into an automated regression test in your project.

- [ ] Run T01 and T03 twice, resetting state. Compare observed IDs with the catalog after each run.
- [ ] Record a wrong-item attempt and a timeout in a separate synthetic file. Confirm both stay in the scorer denominator.
- [ ] Omit cost from one trial. Verify the group reports unknown cost rather than silently counting it as free.

**Exit criterion** · Commit a reproducible baseline and state which conclusions remain unsupported. Without an agent label the baseline manual or scripted.

The course tests validate the harness. They cannot certify these product checks. Mark unavailable capabilities as unverified.

[Next · Experiment](experiments.md)
