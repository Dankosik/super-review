# Ingestion and client boundary

**Do client producers and query callers batch writes, pick safe formats and
async settings, bind parameters safely, and bound memory and timeouts?**

## Expect

- High-frequency producers batch writes client-side (tens of thousands of rows
  or multi-MB blocks) or enable `async_insert = 1` with durability settings
  matching the data contract.
- Durable pipelines keep `wait_for_async_insert = 1`, verify version-valid
  async deduplication settings against the pinned ClickHouse version, and pass
  a unique deterministic per-batch `insert_deduplication_token` on retries.
- Untrusted values use `{name:Type}` query parameters, dynamic identifiers use
  `{name:Identifier}` or closed allowlists, and client streams, batches, memory,
  and deadlines are bounded and closed (checking defaults in on-disk driver source).

## Look for

Inspect ClickHouse client configs, ingestion workers, HTTP/Native insert loops,
`Kafka`/`Buffer` DDL when present, query builders, and locked client library
source in Go, TypeScript, Rust, Java, and Python.

- **Single-row / tiny synchronous inserts**: calling `INSERT` per HTTP request
  or per message without client batching or `async_insert = 1`, driving
  `TOO_MANY_PARTS` (`parts_to_delay_insert` / `parts_to_throw_insert`) and
  metadata amplification (see the active deployment context).
- **Unsafe `async_insert` durability and version-gated dedup settings**: setting
  `async_insert = 1` with `wait_for_async_insert = 0` on durable writes risks
  silent drop on crash or parse error with zero backpressure; verify whether
  `deduplicate_insert` vs `async_insert_deduplicate` is supported and enabled by
  default on the pinned ClickHouse version (misnamed settings fail with
  `UNKNOWN_SETTING`; route unstated versions to `needs confirmation`).
- **Deduplication token and scope traps**: `insert_deduplication_token` is
  tracked per partition and overrides content hashing (reusing a token silently
  drops distinct data); check non-replicated deduplication defaults in the
  active deployment context; parallel or multi-block `INSERT ... SELECT` retries
  need deterministic ordering or explicit tokens.
- **Format and precision hazards**: ingesting established high-volume streams
  via text `JSONEachRow`/`Values` instead of `Native` or `RowBinary` (server
  CPU parse amplification), or sending unquoted 64-bit integers through JS/JSON
  parsers losing precision past `2^53 - 1`.
- **`Kafka` and `Buffer` engine hazards (only when present)**: direct `SELECT`
  on `Kafka` fails by default or commits offsets and default error handling
  stalls on poison pills; `Buffer` loses RAM on crash, breaks on destination
  `ALTER`s, and fires attached MVs per unbatched insert (attach MVs to the
  destination, or prefer `async_insert = 1` + `wait_for_async_insert = 1`; check
  the active deployment context for managed streaming options).
- **Broken parameter and identifier boundaries**: interpolating or
  concatenating untrusted input into SQL strings instead of binding ClickHouse
  `{name:Type}` query parameters, or splicing dynamic table, column, or sort
  identifiers without `{name:Identifier}` or a closed allowlist.
- **Unbounded queries and leaked client resources**: user-facing queries
  missing `max_execution_time`, `max_memory_usage`, or deadlines; buffering
  unbounded results into app RAM; or leaking unclosed iterators, streams, or
  batches on error paths. Check driver defaults (batching, compression, format,
  retries, close) on disk without marking code-visible SQL bugs `unproven`.

## Not a finding

- Deployment-valid `async_insert` or quorum defaults covered by the active
  deployment context.
- `wait_for_async_insert = 0` when a prior ADR or ops doc explicitly accepts
  bounded loss on crash for best-effort telemetry (`disputed`).
- `JSONEachRow` on cold, low-volume, or unmeasured ingestion paths where
  throughput is not established (route uncertain volume to `needs confirmation`
  or `tradeoff`).
- Omitting `insert_quorum` when async single-replica acknowledgement is the
  documented availability choice.
