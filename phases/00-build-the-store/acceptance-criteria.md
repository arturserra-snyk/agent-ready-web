# 00 · Acceptance checks

Repeat each check from a known state. For each one, record input, expected outcome, observed outcome and a reproducible command or trace. Turn at least one check into an automated regression test in your project.

- [ ] Load the catalog and count six IDs. K03 is sold out but its detail page loads.
- [ ] Use only the keyboard to choose silent, US and $100. K01 is the only available match. Clear the filters.
- [ ] Run limits $88, $89 and $0 with silent US. Expect none, K01 and none. Reject negative and fractional limits.
- [ ] Reload /products/K01 directly in a fresh tab. Confirm the right product still appears.

**Exit criterion** · Show the working UI, one automated boundary test and a table of initial versus rendered facts. A missing initial fact becomes an explicit phase 01 requirement.

The course tests validate the harness. They cannot certify these product checks. Mark unavailable capabilities as unverified.

[Next · Experiment](experiments.md)
