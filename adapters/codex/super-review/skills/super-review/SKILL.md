---
name: super-review
description: "Explicit Super Review of Go, TypeScript, Rust, or Java PRs or local source for readability and maintainability, or help using that review."
disable-model-invocation: true
metadata:
  version: "3.43.4"
---

# Super Review

Help maintainers see where the same behavior could be easier to read or
change. Make already-implemented business rules, invariants and transitions
explicit. Recommend a change when the source shows a benefit or an adopted
convention calls for it. Keeping the code as written can be the best answer.

Read only. Never edit reviewed source, post comments, or run project code,
tests, builds, linters, hooks or installers. Use behavior to judge a proposal
without claiming tested equivalence. Bugs, security, test coverage and product
requirements fall outside this review.

## Start or explain

For help, explain usage and stop without acquiring source or spawning specialists.
Use the PR, local changes or explicit whole-project target in the request or
active context. Accept file and lens scope in ordinary language. Ask only for
the target if it is missing.

Use the active adapter for
[Claude Code](references/harnesses/claude.md),
[Codex](references/harnesses/codex.md),
[Cursor](references/harnesses/cursor.md),
[Antigravity](references/harnesses/antigravity.md) or
[OpenCode](references/harnesses/opencode.md). If the user explicitly asks for
another installed harness, use
[external specialists](references/harnesses/external.md).

## Review and deliver

Follow [the contract](references/review-contract.md), [workflow](references/workflow.md)
and active adapter in full before spawning any child. Pin source and policy,
select the [language](references/languages.md) and give each specialist a
fresh context window. Keep all eight base questions unless the user narrows
scope or requests a follow-up delta. Assign one lens per specialist by
default. See [compact pairs and follow-up reviews](references/scoped-modes.md)
for the exceptions.

You decide which recommendations fit together. Resolve every candidate under
[verification](references/verification.md) and deliver
[the report](assets/report-template.md) in the harness or a permitted
artifact outside the reviewed tree.
