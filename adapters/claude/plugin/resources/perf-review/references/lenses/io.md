# I/O

**Does each unit cost more round trips, system calls or connections than it
needs?**

## Expect

- Data for `N` items is fetched in a number of round trips that does not grow
  with `N`: one batch query, join, or multi-get.
- Writes that can share a round trip or transaction do: batch inserts, pipelines,
  one transaction per batch.
- Small reads and writes go through a buffer, so syscall count follows data
  size rather than piece count.
- Connections, clients, sessions, and prepared statements are built once and
  reused across units.

## Look for

For each call that leaves the process or forces an OS, storage, or rendering
engine sync (database, network, RPC, cache, file, socket, syscall, storage,
render layout), count how many times one unit makes it and what sets that number.

- **N+1 reads and per-element writes**: a query, lazy relation load, RPC,
  cache lookup, insert, update, or storage transaction per item inside a loop
  where a batch or single transaction keeps semantics.
- **Unbuffered I/O and redundant metadata syscalls**: small reads, writes, or
  streaming encoders/decoders on an unbuffered handle; per-line flushes in a
  batch loop; or repeated `stat`/metadata syscalls per path or directory entry
  when one lookup or directory entry metadata suffices.
- **Unbatched durability or persistence**: flushing, `fsync`, or synchronous
  full-store persistence per item or per high-frequency tick when durability or
  persistence only covers a batch or durable slice.
- **Per-unit setup**: creating a client, connection pool, TLS session, or
  prepared statement per request or per row instead of sharing it.
- **Over-reading and over-serializing**: reading an entire file or response to
  inspect a prefix or one field, or serializing unused fields per row across a
  network or client/server boundary.
- **Interleaved read/write flushes or render invalidations**: interleaving
  state/geometry reads with writes per item so each pass forces a synchronous
  flush or recalculation, or invalidating a broad root/tree per tick when a
  scoped update suffices.
- **Unindexed hot queries**: filtering, joining, or sorting on columns no
  migration index covers when a supplied `EXPLAIN` plan confirms a full scan.
  Without a supplied `EXPLAIN` plan, the candidate stays unproven (dialect index
  design belongs to SQL or ClickHouse review).

## Not a finding

- A call per item where the other side has no batch interface, or where
  batching changes caller-visible per-item errors, partial success, ordering,
  or transaction boundaries (that is a tradeoff).
- A batch or buffer that holds items until full, offered as a plain gain: it
  trades per-item latency for throughput (tradeoff unless a flush bound keeps
  expected latency).
- A flush or `fsync` per write required by durability, interactive output, or
  crash-safe logging.
- A client or query helper whose locked dependency source shows creation or
  cloning is cheap and shares a pool or transparently caches prepared statements
  per connection (e.g., `sqlx` persistent default, `pgx` statement cache), or
  per-transaction preparation and disabled statement caching when a
  transaction-mode pooler (such as PgBouncer with `max_prepared_statements = 0`)
  is configured. Read its source and pooler config before claiming either way.
- Reading an unchanged file per request belongs to
  [repeated-work](repeated-work.md).
