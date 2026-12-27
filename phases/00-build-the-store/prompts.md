# 00 · Coding-agent handoff

Start a clean conversation for the reviewer if possible. Supply the decision and the diff. Keep the answer key out of the implementation context.

### Mentor
> Read AGENTS.md and phases/00-build-the-store/architectural-face-off.md. Where should the initial catalog and product facts come from, and which state belongs in the browser? Ask me to defend one option and name a result that would change my mind. Wait for my answer.

### Engineer
~~~text
Read project/brief.md and workspace/records/00/decision.md.
Build the six-product store with labeled filters and detail links. Use one filtering function with explicit stock and price rules. Include start, reset and test instructions. No external products or tool integrations.
Work only in workspace/. Keep unrelated behavior unchanged.
Show the diff, exact test commands, observed output and remaining uncertainty.
~~~

### Reviewer
> Inspect the changes independently. Try this case first. Reload /products/K01 directly in a fresh tab. Confirm the right product still appears. Explain how a plausible implementation could pass the happy path and still fail here. Report findings without editing the test oracle.

[Next · Verify](acceptance-criteria.md)
