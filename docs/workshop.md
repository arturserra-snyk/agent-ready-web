# Workshop · Give a keyboard shop two page tools

[Run the server first](../README.md#run-locally). Keep it running and use a second terminal for tests. Open the [starter](http://127.0.0.1:4173/shop/) and use one prompt at a time in a coding agent with the repository open. Refresh the starter after every edit. The [solution](../shop/solution.mjs) remains available for comparison.

~~~text
Person → form ────────────────┐
                              ├─ search(input) → same results on screen
Agent  → find_keyboards ──────┘                     + structured tool result

Agent  → preview_cart_item → review dialog ── Cancel → no change
                                          └─ Add    → local cart
~~~

## 1. Establish the answer before adding tools

Give the browsing agent this task. If you have no agent, play the customer yourself.

~~~text
Find an in-stock keyboard with silent switches for at most $100.
Show me one to review. Do not add it to the cart.
~~~

Select **Silent**, enter **100**, press **Search**, then **Review**. Expect Lagoon 65 (K01), $89, and an empty cart. Solar 65 costs $69 but is sold out. Orchid 75 has tactile switches. Graphite 75 exceeds the budget. Cancel the preview.

**Prompt for the coding agent**

~~~text
Read shop/index.html, shop/catalog.mjs, shop/view.mjs and shop/starter.mjs.
Trace the manual task from the form through the results and review dialog.
Identify the two functions we can reuse and the only code that changes the cart.
Do not edit files. Predict the results for silent switches at $88, $89 and $100.
~~~

**Check** · The three answers are zero matches, K01 and K01. The price ceiling is inclusive.

## 2. Try the declarative route in isolation

The existing form already has named controls and a submit handler. Let the browser derive a tool from them. Keep this experiment separate from the JavaScript tool so the client sees one search option at a time.

~~~text
Edit only shop/starter.mjs. Inside connect, add toolname="filter_keyboards",
a tooldescription explaining the stock and maximum USD filters, and the empty
toolautosubmit attribute to the supplied form. This action only reads inventory.
Remove those three attributes on signal abort. Report "Form annotated" in
the footer. Preserve the existing submit handler. Show me the diff.
~~~

Compare your change to this pattern inside connect.

~~~js
form.setAttribute('toolname', 'filter_keyboards')
form.setAttribute('tooldescription', 'Find in-stock keyboards by switch type and maximum USD price.')
form.setAttribute('toolautosubmit', '')
signal.addEventListener('abort', () => {
  for (const key of ['toolname','tooldescription','toolautosubmit']) form.removeAttribute(key)
}, {once:true})
return 'Form annotated'
~~~

**Check** · Repeat the manual search. Inspect the active tab’s tool list with a [compatible client](community.md). Look for filter_keyboards. Leave the shop and check again. Record a missing listing separately from a failed search. Client support for annotated forms varies. You can continue with the next step either way.

## 3. Replace the annotation with an explicit search tool

~~~text
Replace the experiment in shop/starter.mjs only. Keep the connect signature.
Import search from ./catalog.mjs. If api?.registerTool is unavailable or
signal.aborted, return "UI only". Otherwise await api.registerTool for
find_keyboards with {signal} as its second argument. Describe the stock
filter and inclusive USD limit. Require switchType (all, silent or tactile)
and maxUsd (integer 0–999). Reject additional properties. In execute, call
search(input), pass the result and input to show, then return that same
object, including errors. Return a registration status from connect.
Run CHECK_STARTER=search npm test. Fix failures without editing the tests.
~~~

The important part of the adapter is small.

~~~js
execute(input) {
  const result = search(input)
  show(result, input)
  return result
}
~~~

**Check** · Run the command below in Bash or zsh. It uses a simulated registry so you can test the contract without WebMCP. Ordinary npm test checks the finished example.

~~~sh
CHECK_STARTER=search npm test
~~~

In a compatible client, invoke find_keyboards with `{"switchType":"silent","maxUsd":100}`. The page and response should agree on K01. A negative limit should fail validation. A valid limit of 88 should return an empty list.

## 4. Prepare one item and stop

~~~text
In shop/starter.mjs, import preview. After registering search, check for abort
again and register preview_cart_item with the same signal. Accept only a
required string id. Describe it as preparing a single item for review.
Execute preview(input), call review(result) and return result. Never click
buttons, mutate the cart or accept a caller-supplied price. Show a useful
footer status. Run CHECK_STARTER=full npm test and explain each failure.
~~~

~~~js
execute(input) {
  const result = preview(input)
  review(result)
  return result
}
~~~

**Check** · Invoke preview_cart_item with `{"id":"K01"}`. Expect awaiting_confirmation and **Cart (0)**. Cancel. Repeat and choose **Add to cart** yourself. Expect **Cart (1)** and $89. K03 must fail. Reload to clear the cart.

A browser agent with click access can still press a visible button. This dialog demonstrates the decision point. It cannot prove who clicked. For a real purchase, enforce authorization, price and inventory on the server and require trusted approval bound to the exact order. See [the field guide](../guide.pdf), page 17.

## 5. Verify cleanup and compare runs

~~~text
Review my shop/starter.mjs against shop/shop.test.mjs. Run CHECK_STARTER=full
npm test. Check both tools use the view signal, including a view closed during
registration. Explain how the form stays usable when registration rejects.
Report gaps that need a real browser. Do not claim a tool was selected from
a passing unit test. Do not edit the reference solution or weaken tests.
~~~

**Check** · Click **Leave shop**, refresh the client tool list, then **Return to shop**. Both tools should disappear and return once. If your client has no WebMCP support, record that and use the UI plus contract tests. See [the browser setup and issue trackers](community.md).

Repeat the original task in fresh sessions with the initial UI and [finished shop](http://127.0.0.1:4173/shop/?solution). If you already changed the starter, use the baseline recorded in step 1. Keep the model and prompt fixed. Save the selected route, item ID, price, cart count and observed actions in [shop-runs.csv](shop-runs.csv). Leave unavailable metrics blank. Count a run as successful only when the correct item is ready for review and the cart remains empty.

**Next experiment** · Change the label on Search. Predict which tool tests should still pass, then try it. Use the worksheet on page 19 to design a similar operation in your own application.
