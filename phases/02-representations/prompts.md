# 02 · Coding-agent handoff

Start a clean conversation for the reviewer if possible. Supply the decision and the diff. Keep the answer key out of the implementation context.

### Mentor
> Read AGENTS.md and phases/02-representations/architectural-face-off.md. Should content be simplified at the origin or at consumption time? Which failure costs more than a few extra bytes? Ask me to defend one option and name a result that would change my mind. Wait for my answer.

### Engineer
~~~text
Read project/brief.md and workspace/records/02/decision.md.
Serve HTML and Markdown from one product URL using Accept. Keep ordinary browsers working. Return truthful Content-Type and Vary. Include product ID, title, switch, layout, USD price, availability and a link back to the catalog in Markdown. Test representation selection.
Work only in workspace/. Keep unrelated behavior unchanged.
Show the diff, exact test commands, observed output and remaining uncertainty.
~~~

### Reviewer
> Inspect the changes independently. Try this case first. Try a product name containing a pipe and a newline in a temporary unit test. Preserve the label and its price association. Explain how a plausible implementation could pass the happy path and still fail here. Report findings without editing the test oracle.

[Next · Verify](acceptance-criteria.md)
