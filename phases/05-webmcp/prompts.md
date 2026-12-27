# 05 · Coding-agent handoff

Start a clean conversation for the reviewer if possible. Supply the decision and the diff. Keep the answer key out of the implementation context.

### Mentor
> Read AGENTS.md and phases/05-webmcp/architectural-face-off.md. Which part of your form maps cleanly to the task, and which constraints need explicit validation? Ask me to defend one option and name a result that would change my mind. Wait for my answer.

### Engineer
~~~text
Read project/brief.md and workspace/records/05/decision.md.
Add one switchable, read-only WebMCP search path. For a form, use named controls, toolname and tooldescription. For JavaScript, feature-detect document.modelContext, register find_keyboards and validate the inputs. Share the existing search operation, show results and retain a usable UI without the API. Consult the current browser docs. Test with a stand-in before browser testing.
Work only in workspace/. Keep unrelated behavior unchanged.
Show the diff, exact test commands, observed output and remaining uncertainty.
~~~

### Follow-up prompt for the coding agent

> Write one regression test that changes the shopper’s layout from US to UK after registration. Keep the same budget and switch type. Capture the inputs passed to catalog search and compare the rendered IDs with the result the caller receives. Respect my decision about missing and conflicting inputs. Show the failing trace before fixing anything. Keep the official benchmark unchanged.

### Reviewer
> Inspect the changes independently. Try this case first. Force an unsupported registration or rejected call. Report the failure, preserve manual search and avoid a false success indicator. Explain how a plausible implementation could pass the happy path and still fail here. Report findings without editing the test oracle.

[Next · Verify](acceptance-criteria.md)
