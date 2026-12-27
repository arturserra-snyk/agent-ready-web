# 08 · Coding-agent handoff

Start a clean conversation for the reviewer if possible. Supply the decision and the diff. Keep the answer key out of the implementation context.

### Mentor
> Read AGENTS.md and phases/08-lifecycle/architectural-face-off.md. Who owns registration, and what happens to calls already running when the owner goes away? Ask me to defend one option and name a result that would change my mind. Wait for my answer.

### Engineer
~~~text
Read project/brief.md and workspace/records/08/decision.md.
Connect tool lifetime to the active catalog. For imperative tools pass an AbortSignal to registration where supported. Handle partial failure and rapid re-entry. For a form remove its tool annotations or unmount it. Cancel or ignore stale work separately. Add deterministic delayed-promise tests.
Work only in workspace/. Keep unrelated behavior unchanged.
Show the diff, exact test commands, observed output and remaining uncertainty.
~~~

### Reviewer
> Inspect the changes independently. Try this case first. Leave before a deferred search resolves. Release it and assert no stale results, cart changes or duplicate handlers. Explain how a plausible implementation could pass the happy path and still fail here. Report findings without editing the test oracle.

[Next · Verify](acceptance-criteria.md)
