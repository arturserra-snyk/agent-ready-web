# Follow WebMCP and Web Machine Learning

[Back to the workshop](../README.md) · [Field guide](../guide.pdf)

Start with [Vercel’s WebMCP walkthrough](https://vercel.com/blog/making-the-web-agent-native-with-webmcp). Trace one request from a form or JavaScript registration to a visible update. Then [change a filter between calls](../phases/05-webmcp/experiments.md). Compare that design with the explicit inputs in the Snyk replay on page 14 of the guide.

## Test WebMCP

1. Read [Chrome’s WebMCP setup guide](https://developer.chrome.com/docs/ai/webmcp) for the current testing options. Use a test profile and a compatible client. Open the finished shop in the tab that the client inspects.
2. Check [Chrome’s API changes](https://developer.chrome.com/docs/ai/webmcp/updates) if document.modelContext or a registration call differs from the lab. Compare the [WebMCP editor’s draft](https://webmachinelearning.github.io/webmcp/) with the browser version you actually tested.
3. Search [WebMCP issues](https://github.com/webmachinelearning/webmcp/issues) for the behavior you observed. Look for an existing discussion on declarative forms, tool lifetime or user interaction before opening a new one.

**Study question** · If the form worked but no tool appeared, what evidence separates a registration problem from a client that never listed the tool?

## Join the community

- [Web Machine Learning Community Group](https://www.w3.org/community/webmachinelearning/) · Find participation details, announcements and public discussions.
- [W3C Web Machine Learning Working Group](https://www.w3.org/groups/wg/webmachinelearning/) · Follow standards work, deliverables and group participation.
- [Web Machine Learning on GitHub](https://github.com/webmachinelearning) · Explore projects and their repositories.

## Study browser inference

WebMCP lets a page describe operations to an agent. WebNN concerns running neural network computations in the browser. The shop uses ordinary JavaScript for filtering. It requires no local model.

Read the [WebNN draft](https://webmachinelearning.github.io/webnn/) and browse [WebNN issues](https://github.com/webmachinelearning/webnn/issues). Imagine a recommendation model ranking the four keyboards. Which inputs would go to the model? Which facts, such as stock and price, should still come directly from the catalog?

## Share a reproducible observation

Copy this into a local note before contributing. Use public fixtures and omit credentials, customer information and private traces.

~~~text
Question or issue title
Browser build, OS, client and relevant settings
Minimal form or tool registration
Exact input and steps to reproduce
Expected behavior and draft section
Observed behavior — registered / listed / invoked / returned
Result after leaving and reopening the view
~~~

## Pick a source for your decision

| Question | Where to start | What to bring back |
|---|---|---|
| How do I expose useful page operations? | [WebMCP repository](https://github.com/webmachinelearning/webmcp) and [Chrome best practices](https://developer.chrome.com/docs/ai/webmcp/best-practices) | A change to a tool description or validation rule and a before/after test. |
| When do I need a separate service? | [MCP architecture](https://modelcontextprotocol.io/docs/learn/architecture) | A diagram showing the page lifetime and service identity. |
| Can a summary preserve a source claim? | [GEO paper](https://arxiv.org/abs/2311.09735) and [Google search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | A question whose answer depends on a product qualifier. |
| Can a reader recover? | [HTTP negotiation](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Content_negotiation) and [llms.txt proposal](https://llmstxt.org/) | A client that succeeds without optional hints. |
| What proves consent? | [OWASP transaction authorization](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html) | An approval invalidated by a changed order. |
| How can I compare attempts? | [Workshop evaluation guide](../evaluation/README.md) | A measured failure, the full denominator and one confounder. |
