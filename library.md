# Agent-ready web lab

Can an agent find the right Snyk cheat sheet? Compare an ordinary search form, an annotated form and a JavaScript page tool. Each calls the same search function over three saved titles. This teaching example runs locally and makes no live search requests.

[Read the 20-page field guide and complete the design worksheet on page 19](guide.pdf)

## Run

Use Node.js 20 or newer. From this folder, run

```sh
node --test lab.test.mjs
node server.mjs
```

Open [the library](http://127.0.0.1:4173/). No package installation, account or API key is required. Stop with Ctrl+C. To use another port, run `PORT=4174 node server.mjs` and change the port in the examples.

## Run one task three ways

Ask a browser agent to “Find the cheat sheet with Under Control in the title and return its URL.” Use a fresh session per mode, the same prompt and the same browser settings. Without an agent you can still try the form and automated tests.

1. Choose **UI only**, enter `Under Control` and press Search. The initial local preview does not count as a submission.
2. Choose **HTML tool**. Inspect the form in [app.mjs](app.mjs) and check whether your client offers `find_guides_form`. The form allows automatic submission because the search is read-only.
3. Choose **JavaScript tool**. Inspect the tool list for `search_resources`. Try `{"query":"Under Control"}`. Look for **Page tool** above the JSON to confirm execution.
4. Choose **Leave library**. Refresh the tool list and verify the search tool has disappeared.

In the rehearsal browser, the JavaScript tool was callable and disappeared when the view closed. The annotated form worked as a normal form but its tool was absent from the client list. Browser and agent support vary. Registration alone cannot guarantee selection. Record an unavailable tool separately from an incorrect result. See the [Chrome WebMCP guide](https://developer.chrome.com/docs/ai/webmcp) and [draft specification](https://webmachinelearning.github.io/webmcp/).

## Check the result

| Words in the title | Expected destination |
| --- | --- |
| Under Control | https://snyk.io/lp/are-your-agents-under-control/ |
| 6 Risks | https://snyk.io/lp/six-ways-ai-agents-act/ |
| 3 Risk Vectors | https://snyk.io/lp/three-places-ai-agents-introduce-risk-in-dev/ |

Use [runs.csv](runs.csv) to record actual outcomes. Keep unsuccessful runs in the denominator when computing success rate. Divide the total spend across all runs by the number of correct results for cost per success. Leave unknown metrics blank. The classroom replay uses a larger UI sample and simulated times, so its numbers are separate from this exercise.

## Explore the HTTP responses

```sh
base=http://127.0.0.1:4173
curl -i -H 'Accept: text/html' "$base/resources"
curl -i -H 'Accept: text/markdown' "$base/resources"
curl -i -H 'Accept: text/markdown' "$base/missing"
curl -i "$base/llms.txt"
```

Compare the URLs, Content-Type and Vary. The 404 points to an index that leads back to the library. [server.mjs](server.mjs) handles exact Markdown requests for this exercise. Production negotiation must account for multiple media types and preferences.

## Change one thing

Add a fourth title to [library.mjs](library.mjs). Write a test in [lab.test.mjs](lab.test.mjs) for its expected URL, update the inventory assertion and rerun the tests. Try an empty query and one longer than 200 characters. Check that the error tells the agent what it can change.

The tests use a stand-in registration API and a real local HTTP server. They do not measure model behavior. The lab stops at a public link. There is no email submission or authentication service.

[Return to the workshop overview](README.md) · [Try the keyboard shop](docs/workshop.md)
