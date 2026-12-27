# The dawn of the agent-ready web

**A project for engineers who build with coding agents.** A shopper wants a quiet US keyboard under $100. An assistant finds a bargain. It’s sold out. Which part of the system should have caught that?

Design a store, delegate implementation and test the result. Take responsibility for the architecture. By the end you’ll have a working application, a record of the decisions you changed your mind about, and evidence for a release recommendation.

[Project brief](project/brief.md) · [Phase 00](phases/00-build-the-store/README.md) · [20-page field guide](guide.pdf) · [Community and standards](resources/README.md)

## Start in five minutes

1. Read the [release contract](project/brief.md) and inspect the [six products](project/products.json). Choose a stack. Your application belongs in [workspace/](workspace/README.md).
2. Use Node.js 20+ from the repository root for the workshop tools. They need no package installation. Run these commands.

~~~sh
npm test
npm run demo
npm run phase -- 00
~~~

3. Open [the first decision](phases/00-build-the-store/architectural-face-off.md). Write your prediction in `workspace/records/00/decision.md`. Ask your coding agent to read [AGENTS.md](AGENTS.md) and paste the phase’s Engineer prompt.
4. Start your application using its own run command. Inspect the result, run the checks and save the evidence. Run `npm run phase -- 01` when ready to continue. Initializing a phase again keeps existing work.

**What runs here?** Main contains the assignment, data and evaluation tools. You build the storefront. The existing runnable lab is preserved on the [reference branch](#reference-implementation). The demo scores fictional data. A green course test suite says nothing about your app yet.

## One project, ten decisions

| Phase | Question | Core budget |
|---|---|---:|
| [00 · Store](phases/00-build-the-store/README.md) | What arrives before JavaScript? | 30 min |
| [01 · Discovery](phases/01-discoverability/README.md) | Can an answer cite the right product? | 20 min |
| [02 · Representations](phases/02-representations/README.md) | What does a smaller response lose? | 20 min |
| [03 · Recovery](phases/03-recovery/README.md) | Can a reader recover from a dead link? | 15 min |
| [04 · Baseline](phases/04-baseline/README.md) | What does success cost before tools? | 20 min |
| [05 · WebMCP](phases/05-webmcp/README.md) | Can the client see the operation? | 25 min |
| [06 · Tool design](phases/06-tool-design/README.md) | Should a tool mirror the controls? | 20 min |
| [07 · Consent](phases/07-consent/README.md) | Who can authorize the change? | 25 min |
| [08 · Lifecycle](phases/08-lifecycle/README.md) | What happens when the view changes? | 20 min |
| [09 · Release](phases/09-release/README.md) | Would you ship it? | 25 min |

Allow roughly **3 hours 40 minutes** for the core exercises with a working development setup and a minimal app. The extended path budgets **10–15 hours** for alternate implementations, repeated trials and the optional MCP integration. Setup and debugging can add time. No paid model is required for the manual track.

## How to work through a phase

~~~text
Read the requirement → defend a choice → predict an outcome
                                               ↓
Record the result  ← test a changed condition ← build and measure
~~~

**You** own the decision. **The coding agent** proposes and implements a patch. **The browsing agent** receives just the customer request in a separate session. Keep the answer key out of its context. With no compatible client, rehearse by hand and use handler tests. Mark actual agent behavior unknown.

- [Role prompts](templates/prompts.md) · Switch between mentor, engineer and independent reviewer.
- [Evaluation guide](evaluation/README.md) · Probe HTTP responses, run [11 tasks](evaluation/benchmark-tasks.json) and score a JSONL log.
- [App contract tests](evaluation/adapter.md) · Connect your own app for cumulative search, consent and cleanup checks.
- [Rubric](evaluation/rubric.md) · Review both the code and the evidence.
- [Release memo](templates/release.md) · Explain what you would ship, limit or defer.
- [Instructor debrief](instructor/README.md) · Save this until after your decisions.

## Reference implementation

The separate `reference` branch freezes the earlier four-keyboard shop and Snyk resource library. It predates the new layout filter and six-product benchmark. Use it for comparison, not as the scoring target. The PDF’s local lab commands and links on pages 2–7 and 20 refer to that branch. Download the PDF for the fillable worksheet on page 19.

From a Git clone, open the reference alongside your work without switching branches. Use `reference` instead of `origin/reference` for the original local repository.

~~~sh
git worktree add --detach ../agent-ready-reference origin/reference
cd ../agent-ready-reference
npm test
npm start
~~~

Open [the resource library](http://127.0.0.1:4173/) or [the shop](http://127.0.0.1:4173/shop/). Stop with Ctrl+C.

A source ZIP contains main only. For both branches, clone the companion Git bundle from its containing directory with `git clone -b main agent-ready-web.bundle workshop`. Then enter `workshop` and use the worktree command above. Git history stays local.
