# 06 · Coding-agent handoff

Start a clean conversation for the reviewer if possible. Supply the decision and the diff. Keep the answer key out of the implementation context.

### Mentor
> Read AGENTS.md and phases/06-tool-design/architectural-face-off.md. Which arguments express customer intent and which merely expose your current layout? Ask me to defend one option and name a result that would change my mind. Wait for my answer.

### Engineer
~~~text
Read project/brief.md and workspace/records/06/decision.md.
Expose the chosen search contract. Validate optional switch, layout and inclusive limit. Return stable IDs, name, layout, price, stock and canonical paths. Distinguish invalid requests from an empty result. Add a thin alternative adapter for comparison. Keep only one strategy active per trial.
Work only in workspace/. Keep unrelated behavior unchanged.
Show the diff, exact test commands, observed output and remaining uncertainty.
~~~

### Reviewer
> Inspect the changes independently. Try this case first. Try an unknown field and a wrongly typed price. Confirm validation catches both before changing visible results. Explain how a plausible implementation could pass the happy path and still fail here. Report findings without editing the test oracle.

[Next · Verify](acceptance-criteria.md)
