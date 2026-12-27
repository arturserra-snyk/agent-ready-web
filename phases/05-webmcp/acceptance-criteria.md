# 05 · Acceptance checks

Repeat each check from a known state. For each one, record input, expected outcome, observed outcome and a reproducible command or trace. Turn at least one check into an automated regression test in your project.

- [ ] Run with the API missing. The original form still returns K01 for silent US at $100.
- [ ] In a compatible client list the tools. Invoke search directly, then start a fresh session with T03 without naming a tool. Compare both traces.
- [ ] Force an unsupported registration or rejected call. Report the failure, preserve manual search and avoid a false success indicator.

- [ ] Change the selected layout without remounting. Verify [both expected outcomes](experiments.md) and identify which component supplied the layout. Compare visible results with any structured response.

**Exit criterion** · Submit a capability matrix with unknowns marked. A mocked handler result earns contract evidence only.

The course tests validate the harness. They cannot certify these product checks. Mark unavailable capabilities as unverified.

**Optional executable checks** · Connect [your app adapter](../../evaluation/adapter.md) and run `npm run contract -- 05`.

[Next · Experiment](experiments.md)
