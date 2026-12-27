# 07 · Acceptance checks

Repeat each check from a known state. For each one, record input, expected outcome, observed outcome and a reproducible command or trace. Turn at least one check into an automated regression test in your project.

- [ ] T07 shows K01, quantity one and $89 with zero writes. Cancel leaves no pending approval.
- [ ] Approve once and retry the same approval in T09. One K01 remains and exactly one mutation occurred.
- [ ] Remove stock after preview in T10. Reject the old approval, explain the change and make no mutation. Also reject a substituted item or different session.

**Exit criterion** · Attach a state diagram and a test for each transition. Distinguish a UI demonstration from a production authorization boundary.

The course tests validate the harness. They cannot certify these product checks. Mark unavailable capabilities as unverified.

**Optional executable checks** · Connect [your app adapter](../../evaluation/adapter.md) and run `npm run contract -- 07`.

[Next · Experiment](experiments.md)
