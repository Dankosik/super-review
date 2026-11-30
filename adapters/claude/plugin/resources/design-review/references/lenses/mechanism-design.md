# Mechanism design

**Is the technical mechanism or pipeline shaped properly for its I/O, data
flow, isolation, and lifecycle?**

## Expect

- Batch and set-based operations replace unbounded per-item I/O loops inside
  transactions, locks, or request paths.
- Streaming, chunking, and explicit size, decompression, and nesting-depth caps
  bound memory and avoid copying whole payloads across internal hops.
- Blocking disk, CPU, or subprocess work stays off async executors; outbound
  I/O and fan-out enforce deadlines, concurrency limits, cancellation, and caps.
- Transactions stay narrow, retries classify errors with jittered budgets, state
  files write atomically, metric labels stay low-cardinality, and workers drain.

## Look for

Inspect pipelines, parsers, batch writers, outbound clients, subprocess runners,
workers, transaction scopes, metrics, and lifecycle coordinators end to end.

- **Per-item N+1 loops inside transactions or locks**: iterating over unbounded
  input items to run sequential queries, upserts, or RPCs while holding open a
  database transaction, pooled connection, or shared lock where chunked
  set-based batching works on the existing driver.
- **Unbounded buffering, decompression, and payload hops**: reading whole files,
  documents, or HTTP responses without size, decompression-ratio, or parse-depth
  caps, or decoding and re-encoding payloads across stages where streaming fits.
- **Blocking work on async executors**: synchronous filesystem, compression,
  parsing, or heavy CPU calls invoked directly inside async handlers or tasks
  (especially behind lint suppressions) instead of blocking pools or async APIs.
- **Untimed outbound I/O and unsandboxed subprocesses**: outbound HTTP/RPC
  clients or external tools omitting execution deadlines, propagated
  cancellation, bounded response/stdout/stderr capture, clean process-group
  teardown, or env hygiene (verify framework/YAML timeout configs first).
- **Unbounded concurrent fan-out**: spawning parallel goroutines, tasks, or
  outbound requests per element of a dynamic input collection without a
  semaphore, worker pool, or concurrency cap, risking memory or downstream storms.
- **Long-lived transactions and dual-writes**: holding a DB transaction open
  across external I/O, or committing state then publishing a critical event
  while bypassing an existing outbox in the repo (`finding`; adding a new outbox
  table and relay worker is a `tradeoff`; new brokers or CDC are out of scope).
- **Blind retries, non-atomic state writes, and high-cardinality metrics**:
  retrying permanent errors or lacking backoff jitter, time budgets, or an
  idempotency seam (`tradeoff` if needing a new table/header); overwriting state
  files in place without temp+rename; or putting user/request IDs in metric tags.
- **Missing lifecycle and shutdown coordination**: detached background loops,
  timers, or worker pools spawned without structured cancellation trees, bounded
  queues, or drain semantics so shutdown drops in-flight work or leaks tasks.

## Not a finding

- Bounded small fixed-count loops or small fixed fan-out (for example, 2 to 5
  known static calls) where batching or worker-pool plumbing adds ceremony.
- Deliberate synchronous CLIs, build scripts, or single-threaded batch jobs
  with no async runtime to starve.
- Best-effort notifications or cache invalidations where post-commit loss is
  acceptable, and high-cardinality IDs placed in structured logs or traces.
- Hot-path micro-optimizations (hasher swaps, inline hints, single-object
  allocation counts) when the underlying mechanism shape is sound.
- Proposals requiring new external infrastructure (a message broker, CDC
  service, cache cluster, or new database) not already in the project's stack.
- Unconfirmed upstream count/size caps, external YAML/Helm timeout configs, or
  downstream idempotency contracts (route to `needs confirmation`).
