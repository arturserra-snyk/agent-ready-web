# What does success cost before WebMCP? · Choose a design

The team thinks browser automation is expensive. Establish a baseline with no page tools before optimizing.

| Alternative | What you gain | Cost or failure to look for |
|---|---|---|
| HTTP-only retrieval | Small observable responses | Cannot assume page scripts or form interaction |
| Browser using the UI | Can render and use controls | Actions and page context may accumulate |
| Deterministic scripted replay | Reproducible regression signal | Does not measure model choice |

**Decision question** · Which tasks can be scored fairly across these clients? What counts as a successful answer?

**Before coding** · Predict the winning route on T01 and T03. Start at the same catalog URL. Record route, correct answers, actions and time. Use `npm run demo` to learn the report format, then score your own observations. Separate human rehearsals from agent trials.

Record the leading alternative and its strongest objection in [your decision record](../../templates/decision.md). You may combine designs if you isolate the variable you intend to test.

[Next · Build](prompts.md)
