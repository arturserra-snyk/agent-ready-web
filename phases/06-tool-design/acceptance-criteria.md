# 06 · Acceptance checks

Repeat each check from a known state. For each one, record input, expected outcome, observed outcome and a reproducible command or trace. Turn at least one check into an automated regression test in your project.

- [ ] T03 returns only K01. T04 returns no matches. A negative budget produces an actionable error.
- [ ] For T05 compare ordered IDs. Verify every detail URL matches its returned ID.
- [ ] Try an unknown field and a wrongly typed price. Confirm validation catches both before changing visible results.

**Exit criterion** · Keep a before-and-after trace, a schema example and a decision that considers correctness as well as action count.

The course tests validate the harness. They cannot certify these product checks. Mark unavailable capabilities as unverified.

**Optional executable checks** · Connect [your app adapter](../../evaluation/adapter.md) and run `npm run contract -- 06`.

[Next · Experiment](experiments.md)
