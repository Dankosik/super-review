# Mechanism design

**Is the technical mechanism or pipeline shaped properly for its I/O, data
flow, isolation, and lifecycle?**

## Expect

- Batch and set-based operations replace unbounded per-item I/O loops inside
  transactions, locks, or request paths.
- Streaming, chunking, and explicit size caps bound memory and avoid copying
  whole payloads across internal hops.
- Blocking disk, CPU, or subprocess work stays isolated off async event-loop
  or executor threads with explicit timeouts, output caps, and cancellation.
- Transactions keep narrow I/O scope, and workers wire graceful shutdown,
  backpressure, and idempotent retry seams cleanly.

## Look for

Inspect pipelines, parsers, batch writers, subprocess runners, workers,
transaction scopes, and lifecycle coordinators end to end.

- **Per-item N+1 loops inside transactions or locks**: iterating over
  unbounded input items to run sequential queries, upserts, or RPCs while
  holding open a database transaction, pooled connection, or shared lock where
  chunked set-based batching works on the existing driver.
- **Unbounded buffering and redundant payload hops**: reading entire files,
  documents, or HTTP responses into memory without size limits, or decoding
  and re-encoding the same payload across internal stages where streaming or
  borrowing avoids full copies.
- **Blocking work on async executors**: synchronous filesystem, compression,
  PDF/document parsing, or heavy CPU calls invoked directly inside async
  handlers or tasks (especially when hidden behind lint suppressions) instead
  of isolated blocking pools or async primitives.
- **Unsandboxed or uncancelled subprocess pipelines**: spawning external tools
  (converters, extractors, CLIs) without execution deadlines, bounded
  stdout/stderr capture, clean process-group teardown on cancellation, or
  explicit environment/path hygiene.
- **Long-lived transactions across external I/O**: issuing outbound HTTP calls,
  subprocess invocations, or queue waits while a database transaction remains
  open instead of splitting load, compute/external work, and atomic persist.
- **Missing lifecycle and shutdown coordination**: background loops, timers,
  or worker pools spawned without cancellation tokens, bounded queues, or
  drain semantics so shutdown drops in-flight work or leaks tasks.

## Not a finding

- Bounded small fixed-count loops (for example, 2 to 5 known static config
  items) where set-based batching adds complexity with no scaling risk.
- Deliberate synchronous CLIs, build scripts, or single-threaded batch jobs
  with no async runtime to starve.
- Hot-path micro-optimizations (hasher swaps, inline hints, single-object
  allocation counts) when the underlying mechanism shape is sound.
- Proposals requiring new external infrastructure (a message broker, cache
  cluster, or new database) not already in the project's stack.
- Unconfirmed external input bounds where the caller or upstream gateway may
  already cap count (route to `needs confirmation`).
