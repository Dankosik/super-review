# Rust control flow

## rust.flow.show-main-path

**Visible main path.** Where must a reader connect a check to a distant
binding, work out which closure returns, or track which arm continues?
Show how a direct Rust expression of the same decisions makes the main
path, alternatives and exits visible.

- **Bind checks directly:** replace check-then-extract pairs (`is_some`/`is_ok`/
  `is_empty`/`contains_key` followed by `unwrap`/indexing) with pattern binding
  (`if let`, `let else`, `match`, `get`/`first`), flatten stacked guards with
  `?`, `let else`, or `if let` chains (requires Rust 1.88+ and Edition 2024),
  and collapse duplicate tests.
- **Unwind opaque plumbing:** unwind nested combinator chains (`.map`/
  `.and_then`, multi-field `try_fold` tuples, nested async combinators) into
  direct `let else`, `?`, `for`, or linear `.await` when the chain hides the
  main path; replace loop-set result flags with direct search/return or
  value-breaking `loop`/labeled blocks (`for`/`while` cannot break with values).
- **Decisions at the right level:** lift enum/`Option` dispatch that a callee
  immediately matches on after its only caller constructs it; prefer compiler-
  checked `match` (with explicit variants where exhaustive) over chained
  `if`/`else if` on one value, and use standard `Option`/`Result` combinators
  within MSRV when they express fail-fast flow directly.

**Keep when:** a `match` performs distinct recovery or per-arm work; a loop
makes state updates, early exits, or error accumulation clearer (collecting all
errors is not fail-fast); a stream combinator bounds concurrency; `unwrap`/
`expect` marks an invariant no nearby pattern binds cleanly; a wildcard covers a
uniform remainder or a `#[non_exhaustive]` enum outside its defining crate; or a
rewrite alters error conversion, closure return boundaries, evaluation order,
eager vs lazy effects, MSRV/edition limits, or scrutinee/guard drop scopes
(see [Rust context](../../languages/rust.md)).
