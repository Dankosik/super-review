# Rust context

**Baseline and verification roots.** Read the owning crate's `Cargo.toml` at H
and resolve inherited `edition`, `rust-version`, `publish` status, features,
`no_std`/`alloc` or target `cfg` branches, and committed lints (`[lints]`,
`[workspace.lints]`, `clippy.toml`, `rustfmt.toml`) through its workspace. The
crate's MSRV (not a newer local toolchain, edition, or sibling crate) bounds
syntax and `std` advice; verify stabilization, `const` support, and dependency
contracts against `Cargo.lock` and locally present `rust-src`,
`~/.cargo/registry/src`, or `vendor/` rather than memory. Missing baseline or
feature evidence limits that advice; never run Cargo, `rustc`, Clippy,
`rustfmt`, build scripts, or proc macros.

**Library context.** Resolve dependency versions and enabled features for the
owning crate before selecting a note below; include implicated notes in the
matching owner's selected resource paths during planning and consult newly
implicated notes for your assigned owner while reading. A workspace-only
dependency is not an applicability signal on its own, though it informs
`existing-helpers` tradeoffs. These notes are not new profiles, rule IDs, or
extra passes.

| Mechanism | Existing owners | Reference |
| --- | --- | --- |
| Tokio task groups, shutdown, selection, state notifications or waiting for a condition | data-flow/lifecycle-ownership; control-flow | [Tokio](../rust/tokio.md) |
| Serde wire shape, deserialization lifetime, two-step `Value` plumbing or repeated `with` adapters | representation; api-clarity; duplication | [Serde](../rust/serde.md) |
| clap argument grammar or repeated command knowledge | api-clarity; change-locality | [clap](../rust/clap.md) |
| Axum HTTP contract, Tower/Axum middleware, state or adapter/application boundary | api-clarity; function-cohesion/effects-separation | [Axum](../rust/axum.md) |
| SQLx row decoding, connection/transaction executors or database error classification | representation; api-clarity; duplication/existing-helpers; control-flow/error-expression | [SQLx](../rust/sqlx.md) |
| thiserror or anyhow error types, conversions, context chains or error formatting | control-flow/error-expression; api-clarity; rationale/diagnostics | [error crates](../rust/errors.md) |
| tracing spans, events, instrumentation or error reporting | function-cohesion/effects-separation; control-flow/error-expression; rationale/diagnostics | [tracing](../rust/tracing.md) |

**Craft and judgment.** Apply language idioms only inside your assigned lens.
Read source against direct, idiomatic Rust under the same contract and baseline:
domain types owning states, units, validity, and transitions; pure decisions
separated from I/O where earned; direct ownership (borrow to read, own to keep,
share only what is shared); exhaustive matches and `pub(crate)` before `pub`;
and minimal machinery (function before type, concrete type before single-use
generic, no ceremony wrappers or generic typestate on persistent records). An
idiom earns acceptance only by what it removes (a branch, binding, check, or
coordinated edit); local mutation, an ordinary loop, an explicit `match`, or an
owned concrete value is often already best. Respect committed lint configs
without recommending what they deny or auditing their violations.

**Preservation.** Check every property implicated by a proposed change:
- **Ownership and mutation:** borrowing vs consuming, aliasing, `Arc::clone`,
  and snapshot collections that end borrows.
- **Evaluation and failure order:** accepted inputs, error identity, first-error
  precedence, short-circuiting, eager vs lazy effects, and time precision.
- **Lifetimes and drop timing:** cancellation and lock/guard drop scopes,
  including `if let`/`match` scrutinee temporaries (alive through matched arms,
  and through `if let` `else` before Edition 2024) and tail-expression
  temporaries (outliving block locals before Edition 2024, dropped before locals
  in Edition 2024).
- **Contracts and visibility:** public signatures, traits, auto traits
  (`Send`/`Sync`), lifetime captures, wire/FFI layouts, and hidden consumers via
  `pub use ... as ...`, blanket impls, or `?`/`From`. Private/`pub(crate)` items
  have no outside callers, and `pub` items in a workspace-internal crate
  (`publish = false` or `publish = []`, no external contract) have their full
  consumer set across workspace targets and features.

**Production scope.** Exclude test/benchmark targets and `#[cfg(test)]` items
while retaining production items in mixed files; size partitions by production
lines rather than inline `#[cfg(test)]` modules, keep vertical call spines
(`entry -> domain -> store`) intact across workspace-internal crates, and read
tests selectively only for affected callers. Resolve Rust lenses and profiles
through [language routing](../languages.md); missing macro expansions or
generated source stay explicit gaps.
