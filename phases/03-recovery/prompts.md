# 03 · Coding-agent handoff

Start a clean conversation for the reviewer if possible. Supply the decision and the diff. Keep the answer key out of the implementation context.

### Mentor
> Read AGENTS.md and phases/03-recovery/architectural-face-off.md. When is a direct redirect appropriate, and why preserve a real 404 for this deliberately ambiguous old URL? Ask me to defend one option and name a result that would change my mind. Wait for my answer.

### Engineer
~~~text
Read project/brief.md and workspace/records/03/decision.md.
Add a useful 404 body and a small optional llms.txt index according to the brief. Provide real links for HTML and Markdown readers. Keep the catalog independently navigable. Test each destination.
Work only in workspace/. Keep unrelated behavior unchanged.
Show the diff, exact test commands, observed output and remaining uncertainty.
~~~

### Reviewer
> Inspect the changes independently. Try this case first. Request an unrelated missing product. Never present it as an existing item or invent stock. Explain how a plausible implementation could pass the happy path and still fail here. Report findings without editing the test oracle.

[Next · Verify](acceptance-criteria.md)
