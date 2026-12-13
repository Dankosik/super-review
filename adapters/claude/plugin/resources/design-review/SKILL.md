---
name: design-review
description: "Explicit Design Review of in-code architecture and mechanism design in Go, TypeScript, Rust, or Java PRs, subsystems, or repositories by reading, or help using that review."
disable-model-invocation: true
metadata:
  version: "0.3.8"
---

# Design Review

Does the mechanism fit its job on the project's existing stack? Show where
the design of a pipeline, the placement of an invariant or the ownership of
a shared rule creates a concrete cost. A sounder design must respect real
boundaries and pass the Deletion Test.

Review Go, TypeScript, Rust and Java production code in a change or an
explicit subsystem or repository audit. List other languages, generated
files and vendor trees as excluded. The [contract](references/contract.md)
separates structural flaws from local bugs, style, performance tuning,
database plans, compliance, tests and system redesign.

Read only. Never edit files, build or run the project, install dependencies,
connect to external systems or post comments.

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
Give each reader a lens or permitted pair in a fresh context window.
For [independent challenge](references/challenge.md), send claims
and proof without the reader's reasoning. You decide every candidate.

Deliver [the report](assets/report-template.md) in the user's language. If agents
are unavailable, disclose the limited single-reader pass and make no claim
of independent challenge.
