---
name: defects
description: Hunt bugs in Go, TypeScript, Rust or Java source of a PR or local tree by reading it, with Defect Review.
argument-hint: "<PR URL or local scope> [files, lenses]"
disable-model-invocation: true
context: fork
agent: super-review:defect-orchestrator
background: false
---

Use Defect Review for this request: $ARGUMENTS

Read `${CLAUDE_PLUGIN_ROOT}/resources/defect-review/SKILL.md`, follow its Claude
adapter, and return the report in this conversation.
