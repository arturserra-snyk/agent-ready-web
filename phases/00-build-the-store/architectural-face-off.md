# What arrives before JavaScript? · Choose a design

Nora needs a keyboard she can actually buy. Ship the smallest usable catalog, filters and stable product URLs. No tools yet.

| Alternative | What you gain | Cost or failure to look for |
|---|---|---|
| Static detail pages | Simple hosting and immediately readable HTML | Stock can become stale between builds |
| Server rendering | Fresh stock in the first response | Every page depends on a working service |
| Client rendering | Easy interactive state and sorting | A plain HTTP reader may get only a shell |

**Decision question** · Where should the initial catalog and product facts come from, and which state belongs in the browser?

**Before coding** · Predict how many of the six detail pages expose a name and price before scripts run. Compare `npm run probe -- 00 http://127.0.0.1:3000` with the rendered pages. Replace the port throughout with your own. Log the difference even if intentional.

Record the leading alternative and its strongest objection in [your decision record](../../templates/decision.md). You may combine designs if you isolate the variable you intend to test.

[Next · Build](prompts.md)
