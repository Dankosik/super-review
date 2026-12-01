# Cluster DDL and topology

**Do cluster topology, replication engines, DDL propagation, and
rolling-deploy migrations match the active deployment baseline?**

## Expect

- DDL propagation, database engine, and table engine syntax match the active
  deployment context.
- Replication, `Distributed` write durability, and sharding keys align with
  table state and deduplication semantics.
- Rolling-deploy (`D -> H`) schema changes keep old and new producers,
  dependent materialized views, and `Distributed` wrappers compatible.

## Look for

Inspect ordered migrations, `CREATE`/`ALTER`/`DROP` DDL, `remote_servers.xml`,
`config.xml`, Helm/operator CRDs, Terraform manifests, and MV/Distributed links.

- **Deployment and DDL propagation mismatches**: table engine, cluster clause,
  Keeper-path, or wrapper DDL that conflicts with the active deployment context
  (`self-managed` `Atomic` vs `DatabaseReplicated`, or ClickHouse Cloud; verify
  deployment-specific rules in the active deployment context).
- **Replication and sharding topology bugs**: un-replicated tables on
  multi-replica shards, hardcoded replica/path identifiers instead of macros,
  mismatched `internal_replication` duplicating blocks, or sharding keys
  misaligned with deduplicating or aggregating merge keys (per the active
  deployment context).
- **Async `Distributed` write loss**: durable writers inserting through a
  `Distributed` table with asynchronous local spooling (`insert_distributed_sync
  = 0`) on ephemeral nodes where un-flushed `.bin` spools vanish on crash or
  stall silently in `DistributedFilesToSend`.
- **Rolling-deploy (`D -> H`) and wrapper drift**: altering or dropping columns
  on a local table without updating dependent `Distributed` wrappers or
  `MATERIALIZED VIEW` target tables; dropping or renaming columns while old
  producers still insert them.
- **Key-mutability DDL failures**: `PARTITION BY`, `PRIMARY KEY`, and sort
  directions on retained columns are immutable; `MODIFY ORDER BY` permits only
  appending brand-new `ADD COLUMN`s without `DEFAULT`/`MATERIALIZED`/`ALIAS` in
  the same `ALTER`. Reordering, removing, or adding existing columns fails
  in-place and requires expand-and-swap (`EXCHANGE TABLES`, a `tradeoff`).

## Not a finding

- Deployment-valid engine, cluster-clause, or replica-path defaults covered by
  the active deployment context's `Not a finding` rules.
- Appending a brand-new defaultless `ADD COLUMN` to `ORDER BY` in the same
  `ALTER TABLE`, or `EXCHANGE TABLES` atomic swap on `Atomic`, `Replicated`, or
  `Shared` databases.
- Writing directly to shard local tables (with client-side routing) instead of
  through a `Distributed` table.
