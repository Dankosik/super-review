---
name: design-review
description: "Explicit Design Review of in-code architecture and mechanism design in Go, TypeScript, Rust, or Java PRs, subsystems, or repositories by reading, or help using that review."
disable-model-invocation: true
metadata:
  version: "0.3.2"
---

# Design Review

**Is each technical mechanism built the right way in code for its problem,
runtime, and stack?** Evaluate how concrete technical mechanisms (transactional
writers, streaming pipelines, concurrency and outbound I/O topologies, auth and
wire boundaries, module seams, and shared workspace rules) are architected on
the existing stack. Focus on structural design flaws whose fix changes
mechanism shape, ownership boundaries, stack leverage, module depth, or shared
sources of truth, not localized runtime bug fixes.

A finding traces the mechanism flaw against the pinned manifests, lockfiles,
siblings, and ADRs or library-selection rationales, states its basis and
concrete consequence, gives a sounder design valid on the existing stack that
passes the Deletion Test, and survives an independent challenge that rejects
overengineering, localized bug hunts, and attacks on deliberate boundaries.

Supported languages: Go, TypeScript, Rust, and Java production code. Other
languages, generated files, and vendored trees are excluded and listed, never
reviewed by analogy. Supports two modes: PR or feature-mechanism review before
merge, and subsystem or periodic repository audit for accumulated drift and
half-migrations.

Out of scope: high-level system redesign (new databases, brokers, queues, or
service splits), product requirements, cosmetic style or intra-file DRY nits,
localized runtime bugs or compliance checks, hot-path micro-benchmarks,
database query plans, and test-suite audits.

The review reads. It never edits files, builds or runs the project, installs
dependencies, connects to external systems, or posts comments.

## Run

For help, explain usage and stop. If no target can be identified from the
request, ask only for that. Otherwise orchestrate through the active adapter,
[Claude Code](references/harnesses/claude.md),
[Codex](references/harnesses/codex.md),
[Antigravity](references/harnesses/antigravity.md), or
[OpenCode](references/harnesses/opencode.md), following
[the workflow](references/workflow.md). When the user explicitly asks to run
agents in another installed harness, such as OpenCode, start them there through
[external agents](references/harnesses/external.md).

Each reader gets one lens, or a safe pair for a small change, and
[the contract](references/contract.md). Each challenger gets one reader's
claims with their proofs and [the challenge](references/challenge.md), never
the reader's reasoning. You decide every candidate yourself and deliver
[the report](assets/report-template.md) in the user's language. If agents
cannot be started, say the review is a limited single-reader pass and do not
claim an independent challenge.
