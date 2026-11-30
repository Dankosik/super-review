---
name: design
description: Review in-code architecture and mechanism design in Go, TypeScript, Rust or Java PRs, subsystems or repositories by reading, with Design Review.
argument-hint: "<PR URL, local scope, or subsystem> [files, lenses, mode]"
disable-model-invocation: true
context: fork
agent: super-review:design-orchestrator
background: false
---

Use Design Review for this request: $ARGUMENTS

Read `${CLAUDE_PLUGIN_ROOT}/resources/design-review/SKILL.md`.
Follow its Claude adapter and return the report in this conversation. Accept a
PR, local changes, or an explicitly requested subsystem or repository audit.
For help, explain usage without starting a review. For an actual review with no
identifiable source, ask only for the missing target; do not reacquire a target
already given.
