---
name: test-review
description: "Explicit Test Review of Go, TypeScript, Rust, or Java tests in PRs or local source by reading, or help using that review."
disable-model-invocation: true
metadata:
  version: "0.16.3"
---

# Test Review

Which promises could the code break while its tests still pass? For each
such gap, show a plausible mistake as a diff (the mutant), why every reaching
test misses it, and a check that distinguishes the original from the mutant
(the witness). The [contract](references/contract.md) also covers unstable
tests and violations of written test rules.

Read only. Never apply a mutant, clone, copy, build or run the project,
measure coverage, fix tests or post comments. Production code provides
evidence. Defects, readability and security fall outside this review.

## Run

For help, explain usage and stop without acquiring source or starting agents.
If the request leaves the target unknown, ask only for that target.

Use the active adapter for
[Claude Code](references/harnesses/claude.md),
[Codex](references/harnesses/codex.md),
[Antigravity](references/harnesses/antigravity.md) or
[OpenCode](references/harnesses/opencode.md). If the user explicitly asks for
another installed harness, use [external agents](references/harnesses/external.md).

Follow the [workflow](references/workflow.md) and contract.
Give each specialist one question in a fresh context window. You decide
each candidate and check for tests the specialist might have missed.

Deliver [the report](assets/report-template.md) in the user's language. If agents
are unavailable, disclose the limited single-reader pass.
