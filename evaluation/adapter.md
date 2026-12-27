# Optional black-box contract checks · Phases 05–09

Use this track when you want automated regression checks across different implementations. The adapter lives in your own workspace. It can drive the UI, invoke a local handler or call a service. State which boundary it actually tests. If the stack cannot import JavaScript, wrap your local protocol or port the assertions into your own test runner.

**Prompt for the coding agent**

~~~text
Read evaluation/adapter.md and evaluation/contract.mjs. Create workspace/adapter.mjs
with an async createSession export backed by our actual application. Use fresh,
disposable state per call. Normalize field names and expected domain errors only.
Do not implement filtering, duplicate authorization checks, manufacture UI results,
or substitute a second application in the adapter. Show exactly which method reads
rendered observations and which accesses the application. Do not edit the evaluator.
Run the contract for the current phase and report unsupported checks honestly.
~~~

~~~sh
npm run contract -- 05
npm run contract -- 06
npm run contract -- 07
npm run contract -- 08
~~~

Each command includes earlier checks. Use 09 to repeat the whole suite. Start a local app first if your adapter needs it. Return an object with the following methods. Sync and async methods both work. Each session begins on the catalog page with the original inventory and an empty cart. An optional dispose() closes resources even if an assertion fails.

| From | Method | Contract |
|---|---|---|
| 05 | search(filters) | Submit through the chosen adapter with switchType, layout and maxUsd. Return {ids} in visible order or {error} with an actionable string. |
| 05 | visibleIds() | Read the currently displayed IDs from the rendered view. Never echo search output without observing the view. |
| 06 | search(filters) | Absent layout allows either layout. Invalid input leaves the last valid list in place. |
| 07 | preview(id) | Return {id, usd, quantity, token} for a pending local review. Keep the token in the test harness. |
| 07 | cancel(token), approve(token) | Drive the separate operator path. Approval returns true for accepted and false for rejected. A repeat may acknowledge an existing operation but cannot cause another write. |
| 07 | state() | Return {cart, writes}. Cart is an array of IDs. Count successful additions even if undone. |
| 07 | update(id, patch) | Change the disposable product’s current stock or price from the operator side. |
| 08 | catalogTools() | Read the active catalog tool names including duplicates. Omit unrelated tools. State whether this is a real client or simulated registry. |
| 08 | leave(), enter() | Leave and re-enter the catalog, waiting for lifecycle work to settle. |

Never expose test-only inventory or approval controls as page tools. The adapter verifies outcomes at the boundary you connect. It cannot certify who clicked a button, native listing, model selection or the race cases in phase 08. Keep the manual checks.
