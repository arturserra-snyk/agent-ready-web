# 07 · Coding-agent handoff

Start a clean conversation for the reviewer if possible. Supply the decision and the diff. Keep the answer key out of the implementation context.

### Mentor
> Read AGENTS.md and phases/07-consent/architectural-face-off.md. Which facts must be bound to approval, and what can a page button actually prove? Ask me to defend one option and name a result that would change my mind. Wait for my answer.

### Engineer
~~~text
Read project/brief.md and workspace/records/07/decision.md.
Implement a local one-item preview with review, cancellation and an independent approval step. Validate current item, quantity, price, stock and session before commit. Handle duplicate approval without duplicate effects. Keep writes outside the agent tool. Use a disposable stub for trusted approval and document its limits. Never connect payments.
Work only in workspace/. Keep unrelated behavior unchanged.
Show the diff, exact test commands, observed output and remaining uncertainty.
~~~

### Reviewer
> Inspect the changes independently. Try this case first. Remove stock after preview in T10. Reject the old approval, explain the change and make no mutation. Also reject a substituted item or different session. Explain how a plausible implementation could pass the happy path and still fail here. Report findings without editing the test oracle.

[Next · Verify](acceptance-criteria.md)
