# Rust rationale

## rust.rationale.explain-constraints

**Recoverable intent.** Does a non-obvious changed choice leave maintainers
unable to distinguish a deliberate constraint from accidental complexity? Read
nearby contracts and uses before suggesting an explanation; explain a supported
reason or caller obligation, never the syntax.

- **Unstated invariants and suppressions:** note missing reasons on deliberate
  clones, guard lifetimes, MSRV workarounds, FFI preconditions, `// SAFETY:`
  obligations on `unsafe` blocks (recording what the code relies on without
  auditing soundness), non-obvious `expect`/`assert!`/`unreachable!` invariants
  (stating the guarantee rather than restating failure), and lint suppressions
  (`#[expect(lint, reason = "..")]` within MSRV or an adjacent comment; keep
  `#[allow(dead_code)]` only when a target/feature/`cfg` user exists and name
  it). Remove commented-out code that obscures the current decision. Name
  the pending decision behind reachable `todo!()`/`unimplemented!()`.
- **Comments vs code:** prefer a clearer name, type, or direct API when it
  removes both workaround and comment. Keep comments capturing a rejected
  alternative, external constraint, or concrete boundary difference requiring
  custom mechanics over `std`/crate APIs. Remove or correct comments proven
  redundant or stale; treat CLI help, schema, or config doc comments as
  interface text, not commentary, and note intra-doc links where renames matter.

**Keep when:** adjacent code already makes an invariant or `unwrap` plain, or
the underlying rationale cannot be verified from source (record an evidence gap
instead of inventing a reason). Do not demand comments on every public item or
turn rationale review into a soundness or correctness audit.
