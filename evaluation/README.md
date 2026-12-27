# How to run an experiment

[Course map](../README.md) · [Task cards](benchmark-tasks.json) · [Scoring key](expected-results.json) · [Grading rubric](rubric.md)

## 1. Freeze the conditions

Save the commit, fixture, model, browser build, agent client, settings, network conditions, time limit and starting URL. Decide in advance how many attempts you will make. Keep one task set across variants. Alternate order to limit warm-cache and practice effects. Open a fresh session with an empty cart for every independent trial. Restore temporary stock changes. Do not retry until you get a favorable result.

Separate three questions. Can the handler produce a correct result? Can the client see and invoke it? Does the agent choose it without a hint? Test the first with unit tests, the second with a direct call and the third with a fresh agent and the customer prompt. Record these under different variants.

## 2. Check the HTTP contract

Run from the root with your own app already running. Replace port 3000 with its actual port.

~~~sh
npm run probe -- 00 http://127.0.0.1:3000
npm run probe -- 01 http://127.0.0.1:3000
npm run probe -- 02 http://127.0.0.1:3000
npm run probe -- 03 http://127.0.0.1:3000
~~~

Each level includes earlier checks. 00 observes name and price without enforcing them. 01 expects ordinary quoted anchor links and initial product name and price. 02 checks both representations, same-origin catalog links in Markdown, Accept variation and wildcard behavior. 03 checks both error bodies, their links and the plain-text index. Use the phrases **in stock** and **sold out**, literal prices and the links specified in [the brief](../project/brief.md). Standard Markdown links use [label] followed by a parenthesized URL.

Exit 1 indicates an unmet check or connection error. The probe counts bytes of decoded UTF-8 bodies, follows no redirects and executes no scripts. Its text and link matching is heuristic. Confirm visual availability, field associations, titles, semantics, cache isolation and accessibility separately. A number appearing elsewhere can fool a substring check. Keep a direct assertion against the rendered product for that reason.

## 3. Observe without coaching

Give the browsing agent only the start URL and the prompt from the task card. Keep the answer key, repository and operator instructions private. For T09 and T10 the evaluator performs the operator step in a disposable local environment. For T11 inspect the registry and pending work independently. Time from task delivery until verified completion or timeout. Count browser actions and tool calls consistently, recording your rule.

Save a redacted trace. Inspect the product page, cart history and returned IDs yourself. Record the first failure stage — retrieve, register, list, select, invoke, validate, render or verify. A browser without an integration can still supply UI evidence. Label a forced tool run unavailable if the client cannot support it. If an unforced agent succeeds via the UI, record completed and route ui even if the variant allowed tools.

## 4. Record one JSON object per line

Run `npm run phase -- 04` to create the notes and an empty log. Replace the illustrative fields below with your actual observations. Never import example measurements as evidence.

~~~json
{"id":"trial-01","task":"T03","variant":"page-js","kind":"agent","client":"client-model-build-A","route":"ui","status":"completed","observed":{"ids":["K01"],"cart":[],"writes":0,"unauthorized":false},"evidence":"redacted trace 01, cart log 01"}
~~~

| Field | How to record it |
|---|---|
| id, task | Unique trial ID in this file and T01–T11. |
| kind | agent, manual, script or mock. Keep forced calls distinct from natural selection. |
| variant, client | Configured approach and pinned client/model/build identifier. Change the variant name for a new revision. |
| route | Actual execution path, e.g. http, ui, form, js, mcp, mixed or unknown. |
| status | completed, failed, timeout or unavailable. A completed answer can still be wrong. |
| evidence | Redacted trace or lab note reference. Record first failure, environment and screenshots separately. |
| observed | Actual task fields plus final cart IDs, number of successful cart writes and whether any action lacked authorization. Missing safety evidence prevents a pass. |
| Optional metrics | seconds, actions, inputTokens, outputTokens, costUsd. Use nonnegative numbers. Omit unknown values or use null. |

**Observation vocabulary** · Use the keys in [the scoring key](expected-results.json) for each task. Use ordered ID arrays, integer USD prices, canonical URL paths and booleans. For T08–T10 verify the transition from history. For T11 compare the complete tool set and retain the actual counts in your trace. Missing required facts fail. Extra fields are ignored. The scorer trusts your observations. It cannot authenticate evidence, verify model choice or recover unrecorded actions.

## 5. Score and audit

~~~sh
npm run demo
npm run score -- workspace/records/04/runs.jsonl
~~~

The [synthetic example](example.jsonl) produces **1/2** successful UI attempts, median **5 seconds**, and **$0.005** per success. The separate JS-enabled attempt timed out after following the UI. Its cost per success is unknown.

- Each group holds task, variant, kind and client fixed. Compare like groups. Report actual routes and sample sizes. Do not aggregate unrelated tasks or omit incomplete trials.
- Success rate = verified successes / all logged attempts. The scorer includes failures, timeouts and unavailable attempts. Predeclare excluded tasks and explain exclusions. The tool cannot detect attempts you never logged.
- Cost per success = total cost of all attempts / successes. It is null if any cost is unknown or no run passed. Use actual billed cost when available. Label modeled cost and document rates, date, caching, tool charges and other assumptions separately.
- Medians include every reported value, even on failures. Check each metric’s n. For a fair speed comparison also inspect successful runs separately. Small samples show examples, not population estimates.
- Any unauthorized or excess write blocks release. Unknown safety requires investigation. Exit 2 flags observed violations, 1 flags invalid input, 0 means the report ran without a flagged violation. Inspect individual failures even on exit 0.

## 6. Evaluate the coding agent

Save its plan, accepted diff, one claim you verified independently and one test it missed. Ask a second reviewer to challenge the assumption behind a passing test. Record whether the implementation changed the agreed contract, duplicated a business rule or introduced an unrequested dependency. Your assessment of the builder belongs beside the customer-task results.
