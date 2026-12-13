---
name: perf-review
description: "Explicit Performance Review of Go, TypeScript, Rust, or Java hot paths in PRs or local source by reading, or help using that review."
disable-model-invocation: true
metadata:
  version: "0.11.3"
---

# Performance Review

What work can this program avoid on a path it runs often? Show why the path
is hot, how much work it does per unit, and which resource a cheaper form
saves while preserving observable behavior. Distinguish work removed from
any speedup that still needs measurement.

Focus on latency, throughput, CPU, allocations, copies, lock waits and I/O.
Leave bugs, readability, security and tests to other reviews.

Read only. Never clone, copy, build or run the project, benchmarks or a
profiler, change code or post comments. Supplied profiles, flamegraphs and
benchmark output can establish load or cost.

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
For [independent challenge](references/challenge.md), send claims
and proof without the reader's reasoning. You decide every candidate.

Deliver [the report](assets/report-template.md) in the user's language. If agents
are unavailable, disclose the limited single-reader pass and make no claim
of independent challenge.
