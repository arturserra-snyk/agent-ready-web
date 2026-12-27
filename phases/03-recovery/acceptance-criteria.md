# 03 · Acceptance checks

Repeat each check from a known state. For each one, record input, expected outcome, observed outcome and a reproducible command or trace. Turn at least one check into an automated regression test in your project.

- [ ] The stale URL returns HTTP 404. Following its K01 link ends on a 200 page with the right ID.
- [ ] Follow stale URL → index → K01. Check every hop. Direct catalog navigation also works.
- [ ] Request an unrelated missing product. Never present it as an existing item or invent stock.

**Exit criterion** · Draw both routes with status codes and identify which client behavior each assumes.

The course tests validate the harness. They cannot certify these product checks. Mark unavailable capabilities as unverified.

[Next · Experiment](experiments.md)
