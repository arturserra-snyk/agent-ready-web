[Workshop](../../README.md) · [Previous](../02-representations/README.md) · [Next phase](../04-baseline/README.md)

# 03 · Can a reader recover from a dead link?

Core time budget · 15 minutes

An old newsletter sends customers to /old/lagoon. Some clients read a 404 body. Others stop or try an index.

### 1 · Decide
Run `npm run phase -- 03` from the repository root. Read the [architectural face-off](architectural-face-off.md) and write your decision before handing off implementation.

### 2 · Build
Use the [coding-agent prompts](prompts.md). Inspect the diff and run the [acceptance checks](acceptance-criteria.md) yourself.

### 3 · Measure
Run the [experiment](experiments.md). Commit or save a baseline before opening the [change request](change-request.md).

### 4 · Decide again
Draw both routes with status codes and identify which client behavior each assumes.

Save your evidence in `workspace/records/03/experiment.md`. Record whether you kept or reversed your original choice. [Further reading](further-reading.md)
