# 09 · Coding-agent handoff

Start a clean conversation for the reviewer if possible. Supply the decision and the diff. Keep the answer key out of the implementation context.

### Mentor
> Read AGENTS.md and phases/09-release/architectural-face-off.md. Which client needs which interface, and how much additional complexity can your actual evidence justify? Ask me to defend one option and name a result that would change my mind. Wait for my answer.

### Engineer
~~~text
Read project/brief.md and workspace/records/09/decision.md.
Create a reproducible comparison using existing modes and the same catalog. Keep raw failures. Diagram how a separately configured MCP client could reuse search outside the page. Extended track: implement a local read-only MCP server with a maintained SDK, reuse the same operation, and verify listing and invocation in a real client. Keep untested routes out of the empirical ranking.
Work only in workspace/. Keep unrelated behavior unchanged.
Show the diff, exact test commands, observed output and remaining uncertainty.
~~~

### Reviewer
> Inspect the changes independently. Try this case first. Compare only equivalent authority. Do not rank a read-only server on cart approval or treat planned capabilities as measured. Explain how a plausible implementation could pass the happy path and still fail here. Report findings without editing the test oracle.

[Next · Verify](acceptance-criteria.md)
