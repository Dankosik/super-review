---
name: sql-review
description: "Explicit SQL Review of PostgreSQL, MySQL, or SQLite schemas, migrations, queries, transactions, indexes, and database boundaries in PRs or local source by reading, or help using that review."
disable-model-invocation: true
metadata:
  version: "0.2.8"
---

# SQL Review

Can the team rely on this schema and its callers during normal use,
concurrent access and rolling upgrades? Show where a query, migration,
transaction, index or application boundary puts data, availability or
execution cost at risk. A finding needs a minimal safer form that works
on the project's dialect and version.

Cover PostgreSQL, MySQL and SQLite in SQL files, declarative or ORM schemas
and Go, TypeScript, Rust or Java callers. List other dialects as excluded.
See the [contract](references/contract.md) for scope and SQL boundaries.

Read only. Never connect to a database, run database CLIs, apply migrations,
execute queries, build or run project code, or edit files. Supplied or
committed `EXPLAIN` plans and schema dumps are evidence.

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
Give each reader one lens or a permitted pair in a fresh context window.
For [independent challenge](references/challenge.md), send claims
and proof without the reader's reasoning. You decide every candidate.

Deliver [the report](assets/report-template.md) in the user's language. If agents
are unavailable, disclose the limited single-reader pass and make no claim
of independent challenge.
