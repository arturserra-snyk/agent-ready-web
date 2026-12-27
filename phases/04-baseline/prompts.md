# 04 · Coding-agent handoff

Start a clean conversation for the reviewer if possible. Supply the decision and the diff. Keep the answer key out of the implementation context.

### Mentor
> Read AGENTS.md and phases/04-baseline/architectural-face-off.md. Which tasks can be scored fairly across these clients? What counts as a successful answer? Ask me to defend one option and name a result that would change my mind. Wait for my answer.

### Engineer
~~~text
Read project/brief.md and workspace/records/04/decision.md.
Build a small local trace recorder or test driver. Log the initial URL, observations, actions, final evidence and elapsed time. Preserve unsuccessful attempts. Keep UI-only mode free of page tools. Document any missing telemetry.
Work only in workspace/. Keep unrelated behavior unchanged.
Show the diff, exact test commands, observed output and remaining uncertainty.
~~~

### Reviewer
> Inspect the changes independently. Try this case first. Omit cost from one trial. Verify the group reports unknown cost rather than silently counting it as free. Explain how a plausible implementation could pass the happy path and still fail here. Report findings without editing the test oracle.

[Next · Verify](acceptance-criteria.md)
