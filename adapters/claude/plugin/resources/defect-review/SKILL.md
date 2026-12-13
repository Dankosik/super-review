---
name: defect-review
description: "Explicit Defect Review of Go, TypeScript, Rust, or Java PRs or local source to find bugs by reading, or help using that review."
disable-model-invocation: true
metadata:
  version: "0.17.4"
---

# Defect Review

Where does this code do the wrong thing for someone? Show how real use
reaches the failure, who observes it and what they should have seen instead.
A written promise is one basis among several, not a precondition.
Even documented behavior can cause harm.

Read only. Never clone, copy, build or run the project, fix the code or post
comments. Keep readability, design taste, security audits and test quality
outside this review.

## Run

For help, explain usage and stop without acquiring source or starting agents.
If the request leaves the target unknown, ask only for that target.

Use the active adapter for
[Claude Code](references/harnesses/claude.md),
[Codex](references/harnesses/codex.md),
[Antigravity](references/harnesses/antigravity.md) or
[OpenCode](references/harnesses/opencode.md). If the user explicitly asks for
another installed harness, use [external agents](references/harnesses/external.md).

Follow the [workflow](references/workflow.md) and [contract](references/contract.md).
Give each reader one lens or a permitted pair in a fresh context window.
For [independent challenge](references/challenge.md), send traced claims
and proof without the reader's reasoning. You decide every candidate.

Deliver [the report](assets/report-template.md) in the user's language. If agents
are unavailable, disclose the limited single-reader pass and make no claim
of independent challenge.
