---
name: clickhouse-review
description: "Explicit ClickHouse Review of MergeTree schemas, parts, mutations, materialized views, projections, columnar and Distributed queries, cluster DDL, and client ingestion in PRs or local source by reading, or help using that review."
disable-model-invocation: true
metadata:
  version: "0.3.6"
---

# ClickHouse Review

Can this deployment ingest, merge and query data reliably?
Assess MergeTree storage, mutations and TTLs, materialized views,
projections, columnar and Distributed queries, cluster DDL and ingestion.
A finding needs a concrete impact and a minimal safer form that works on
the pinned ClickHouse version and topology.

Cover self-managed ClickHouse and ClickHouse Cloud across SQL, server and
cluster configs and Go, TypeScript, Rust, Java or Python callers. List other
databases as excluded. See the [contract](references/contract.md) for scope
and ClickHouse boundaries.

Read only. Never connect to ClickHouse, run ClickHouse CLIs, send HTTP
queries, apply migrations, build or run project code, or edit files.
Supplied or committed `EXPLAIN` plans, `system.*` snapshots and
`SHOW CREATE TABLE` dumps are evidence.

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
