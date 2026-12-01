---
name: clickhouse-review
description: "Explicit ClickHouse Review of MergeTree schemas, parts, mutations, materialized views, projections, columnar and Distributed queries, cluster DDL, and client ingestion in PRs or local source by reading, or help using that review."
disable-model-invocation: true
metadata:
  version: "0.3.2"
---

# ClickHouse Review

**Does this ClickHouse schema, query, view, cluster DDL, or ingestion path
respect MergeTree physics, cluster topology, and columnar execution?** Find
places where MergeTree tables, partitions, skipping indexes, mutations, TTLs,
materialized views, projections, analytical or Distributed queries, cluster
DDL, or client writers can lose or corrupt data, trigger part or mutation
storms, exhaust memory on joins or distributed fan-out, return unmerged or
wrong results, break cluster replication, or fail on schema evolution. A
finding traces or quotes the mechanism under the project's pinned ClickHouse
version and deployment baseline, states its basis and concrete impact, gives a
minimal safer form valid for that baseline, and survives an independent
challenge.

Supported deployments: Self-managed ClickHouse (OSS/Altinity on ClickHouse
Keeper or ZooKeeper) and ClickHouse Cloud (`SharedMergeTree` and `Shared`
database) across `.sql` DDL/queries, server/cluster configs, and Go,
TypeScript, Rust, Java, or Python callers; non-ClickHouse databases are
excluded and listed, never reviewed by analogy. Scope, exclusions, and in-scope
ClickHouse security boundaries are defined in
[the contract](references/contract.md).

The review reads only: never connect to ClickHouse, run ClickHouse CLIs, send
HTTP queries, apply migrations, build or run project code, or edit files.
User-supplied or committed `EXPLAIN` plans, `system.*` snapshots, and
`SHOW CREATE TABLE` dumps are evidence.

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
