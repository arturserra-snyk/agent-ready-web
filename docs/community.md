# Follow WebMCP and Web Machine Learning

[Back to the workshop](workshop.md) · [Field guide](../guide.pdf)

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
