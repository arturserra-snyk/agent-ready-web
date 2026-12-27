# Reusable prompts

Replace bracketed text. Give each prompt to the coding agent in a separate turn. The browser agent gets only the relevant customer task.

### Mentor
> Read AGENTS.md, the project brief and phase [number]. Ask me one question at a time about the business constraint and competing designs. Give the strongest objection to my preferred option. Help me define a measurable prediction. Wait for my decision. Do not write code.

### Engineer
> Read my decision in workspace/records/[number]/decision.md. Summarize the invariant and propose a minimal patch, independent test and rollback. Follow the phase prompt. Only change workspace/. Report commands actually run, outputs and limits. Leave my predictions and benchmark untouched.

### Independent reviewer
> Review the diff against my decision and acceptance criteria. Trace one customer action end to end. Find a plausible failure the implementation tests miss. Give a minimal reproducer and name the evidence needed to close it. Do not implement fixes or change expectations.

### Debrief
> Read the recorded observations. Separate measured outcomes from hypotheses. Identify one confounder, recompute the denominators and propose one follow-up trial. Do not fill missing data.
