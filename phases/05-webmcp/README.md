[Workshop](../../README.md) · [Previous](../04-baseline/README.md) · [Next phase](../06-tool-design/README.md)

# 05 · Can the agent discover a page tool?

Core time budget · 25 minutes

The filters already work for shoppers. Expose one read-only operation and determine whether an agent can discover and choose it.

In the talk, you selected **Cheat sheets** before asking for AI resources. The page could read the filter while handling the request. In the recorded replay, the agent supplied the resource type explicitly. In the shop, decide how a shopper’s layout selection reaches search. [Follow the diagram on page 10](../../guide.pdf#page=10).

### 1 · Decide
Run `npm run phase -- 05` from the repository root. Read the [architectural face-off](architectural-face-off.md) and write your decision before handing off implementation.

### 2 · Build
Use the [coding-agent prompts](prompts.md). Inspect the diff and run the [acceptance checks](acceptance-criteria.md) yourself.

### 3 · Measure
Run the [experiment](experiments.md). Commit or save a baseline before opening the [change request](change-request.md).

### 4 · Decide again
Submit a capability matrix with unknowns marked. A mocked handler result earns contract evidence only.

Save your evidence in `workspace/records/05/experiment.md`. Record whether you kept or reversed your original choice. [Further reading](further-reading.md)
