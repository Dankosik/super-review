# Views and projections

**Do materialized views, target engines, and projections compute exact
incremental state without per-block corruption, missed updates, or backfill
gaps?**

## Expect

- Incremental materialized views write via explicit `TO target_table` as
  stateless per-block `INSERT` triggers using mergeable `-State` columns (or
  `SimpleAggregateFunction`) into `AggregatingMergeTree` / `SummingMergeTree`.
- Readers of aggregate targets merge partial states (`-Merge` / `sum()` with
  `GROUP BY`), and multi-MV retry pipelines guard against partial-write drift.
- Backfills avoid `CREATE MATERIALIZED VIEW ... POPULATE` live-ingest gaps, and
  downstream MVs do not read raw unmerged streams off merging engines expecting
  deduplicated inputs.
- Projections respect version DDL limits (no `JOIN`, `WHERE` only on versions
  supporting filtered projections), table-level `deduplicate_merge_projection_mode`,
  and mutation compatibility.

## Look for

What reaches the target from each inserted block or backfill, and what
do readers see? Check every `MATERIALIZED VIEW`, target, backfill,
consumer query and `PROJECTION` under the effective profile settings.

- **Per-block aggregation corruption**: incremental MV writing non-associative
  finalized aggregates (`avg`, `uniq`, `quantile`) or plain `sum`/`count` into
  `MergeTree` instead of `AggregatingMergeTree` with `-State` (or
  `SimpleAggregateFunction` / `SummingMergeTree`).
- **Unmerged reads on aggregate target tables**: `SELECT` from
  `AggregatingMergeTree` or `SummingMergeTree` without matching `-Merge`
  combinators and `GROUP BY`, returning partial per-block states.
- **`POPULATE` race and implicit `.inner` storage**: `POPULATE` drops/duplicates
  concurrent inserts without atomic `POPULATE` (`materialized_views_populate_atomically`),
  on `REPLACE`/non-snapshot sources or across replicas, and fails by default on
  `Replicated`/`Shared` DBs (`database_replicated_allow_heavy_create = 0`, non-atomic
  if enabled); omitting `TO target_table` ties `.inner` survival to `DROP VIEW`
  (`MODIFY QUERY` neither alters `.inner_id.*` columns nor backfills rows).
- **Non-atomic multi-MV writes and error hiding**: source inserts plus multiple
  MVs are not atomic; check the pinned ClickHouse version's default and sync
  requirements for `deduplicate_blocks_in_dependent_materialized_views` (when
  disabled, retrying a partially failed insert skips source blocks and leaves
  failed MVs missing; route unstated versions to `needs confirmation`). Also
  flag `materialized_views_ignore_errors = 1` hiding drift.
- **MV `JOIN` asymmetry and cascading traps**: incremental MV with `JOIN`
  triggers only on left-table inserts (right-table updates never refresh past
  rows); downstream MV attached to `Replacing*`/`Collapsing*`/`Summing*`
  receives raw unmerged blocks.
- **Refreshable MVs and heavy state**: `REFRESH EVERY` MVs with overlapping
  `APPEND` windows, missing `DEPENDS ON` chaining, or tight full scans;
  unbounded `uniqExactState`/`groupArrayState` in high-cardinality MVs (route
  unmeasured RAM vs accuracy to `tradeoff` or `needs confirmation`).
- **Invalid or unmaterialized projections**: `PROJECTION` using `JOIN`, `WHERE`
  on versions lacking filtered projections, or adding a projection without
  `MATERIALIZE PROJECTION` while expecting historical parts to prune.
- **Projections on merging/deduplicating engines**: adding a `PROJECTION` to
  `Replacing*`/`Summing*`/`Aggregating*`/`Collapsing*` fails under default
  `deduplicate_merge_projection_mode = 'throw'` unless set to `'drop'` or
  `'rebuild'` (route unstated versions to `needs confirmation`); even with
  `'rebuild'`, `SELECT ... FINAL` bypasses projections completely (wasting
  write and storage amplification on `FINAL`-only read paths).

## Not a finding

- `SimpleAggregateFunction(sum/min/max, T)` without `-State`/`-Merge`
  combinators for associative, commutative aggregates, or `anyLast` only when
  non-deterministic representative order is acceptable (deterministic
  latest-state requires `argMaxState`/`argMaxMerge`).
- `ENGINE = Null` ingestion tables feeding `CREATE MATERIALIZED VIEW ... TO
  target` (standard zero-storage fan-out pattern).
- Separate `CREATE TABLE` + `CREATE MATERIALIZED VIEW ... TO target` followed
  by a bounded historical `INSERT INTO target SELECT ...` backfill.
- Creating a projection (including a filtered `WHERE` projection on ClickHouse
  versions supporting it; route unstated server versions to `needs confirmation`)
  when storage overhead is documented, `deduplicate_merge_projection_mode` and
  `lightweight_mutation_projection_mode` are verified, and target queries do not
  rely on `FINAL`.
