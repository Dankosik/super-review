# SQLx mechanisms inside existing Rust questions

Use only for an implicated `sqlx` persistence boundary under
[Rust context](../languages/rust.md). Verify the resolved `sqlx` version,
driver, and enabled features (`derive` vs `macros`) in `Cargo.toml`, `Cargo.lock`,
and `~/.cargo/registry/src` (or `vendor/`) without running proc macros or
prescribing compile-time `query!`/`query_as!` where the crate does not maintain
offline `.sqlx` metadata.

## representation

- **Typed row decoding:** with `derive`/`macros` enabled, prefer
  `#[derive(FromRow)]` + `query_as` over manual column indexing, decoding flat
  nullable storage rows once into valid domain types at the repository boundary.
- **Keep when:** custom `FromRow` handles joined/nested shapes or backend
  conversions, or a read-only projection/report DTO carries no domain invariants.

## api-clarity

- **Executor choice:** check `Executor` vs `&mut <Driver>Connection` vs `Acquire`
  in locked `sqlx` source: `Executor` consumes `self` per query (single-query
  helpers sharing `&Pool` and `&mut *tx`), `&mut <Driver>Connection` avoids
  `Acquire` HRTB friction across multi-query helpers, and `Acquire` is for
  helpers that both acquire from `&Pool` and join an existing transaction.

## duplication with existing-helpers

- **Pool/transaction twins and SQLSTATE checks:** collapse duplicated
  `&Pool`/`&mut Transaction` SQL twins using `Executor` or `&mut Conn`, and
  centralize standard SQLSTATE mapping via `DatabaseError` helpers in locked
  `sqlx` source rather than repeating raw code strings across repositories.
- **Keep when:** matching backend codes `ErrorKind` maps to `Other` (such as
  serialization/deadlock or trigger codes) or distinguishing constraints where
  `constraint()` is driver-dependent.

## control-flow with error-expression

- **Persistence boundary translation:** map `sqlx::Error` (`RowNotFound`,
  constraint violations) to operation/domain errors at the repository boundary
  when callers branch on domain failures, preserving underlying causes where
  diagnostics need them.
