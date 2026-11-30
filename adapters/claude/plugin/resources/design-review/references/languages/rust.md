# Rust context

Go, TypeScript, Rust, and Java have language contexts in this review. Source in
another language is listed as excluded, not reviewed by analogy.

## Where Rust code states its design

Workspace and crate `Cargo.toml` (`edition`, `rust-version`,
`[workspace.dependencies]`, enabled features, `[workspace.lints]`), `clippy.toml`
or `rustfmt.toml`, module trees (`lib.rs`, `mod.rs`), visibility boundaries
(`pub`, `pub(crate)`), ADRs under `docs/`, and doc comments stating invariants
or architectural seams.

## Verify in source

The version in use is what `Cargo.lock` resolves, never `Cargo.toml` ranges or
memory. Inspect on-disk dependency source (`vendor/`, `~/.cargo/registry/src`)
and `rust-src` (`~/.rustup/toolchains/*/lib/rustlib/src/rust/library`). Verify
both current behavior and that the sounder design builds on the crate's
`edition`, `rust-version`, enabled features, and `#![no_std]` constraints
without downloads or builds. Mark only absent dependency internals `unproven`,
never code-visible structural, bypass, or drift flaws.

## Questions to settle before claiming

- **Async executors, lock holds, and blocking I/O**: does async code invoke
  blocking disk, compression, or subprocess APIs directly (especially behind
  `#![allow(...)]` disables), or hold `tokio::sync::Mutex`, a DB transaction,
  or a non-`Send` `std::sync::MutexGuard` (on `current_thread` futures) across
  an external I/O `.await`? Verify enabled features and runtime flavor in
  `Cargo.toml` and runtime setup first.
- **Unbounded fan-out and unstructured concurrency**: do handlers or loops
  spawn unbounded concurrent tasks over dynamic inputs without a semaphore or
  bounded stream, or detach `tokio::spawn` background workers without
  cancellation tokens and shutdown drain semantics?
- **Transactional batching and workspace dependencies**: do handlers loop per
  item inside one transaction where set-based batching works on the locked
  driver, repeat manual auth/body checks instead of framework extractors, or
  keep single-consumer crates, proc-macros, or catch-all feature flags?
- **Boundary invariants, workflow states, and secrets**: do raw strings, loose
  boolean/`Option` cross-module workflow flag bags, or plain secret fields cross
  boundaries where a validated newtype, closed enum, or secret-redacting
  wrapper in `Cargo.lock` enforces them once?
- **Trait seams and cross-crate SSOT**: does a single-impl trait (including
  boxed async traits) fail the Deletion Test without an ADR or external seam,
  or do sibling workspace crates duplicate and drift on shared policies, config
  loaders, or sandboxes?

## Rust boundaries

- **Finding**: builds within the workspace and crate `Cargo.toml` (`edition`,
  `rust-version`, existing crates and enabled features), uses safe Rust, passes
  the Deletion Test, and keeps public crate APIs and error/transaction behavior.
- **Tradeoff**: requires `unsafe`, adds a crate or enables a heavy Cargo
  feature, changes a public crate or wire API, or triggers a broad multi-crate
  refactor.

## Not a finding in Rust

Simple synchronous `Arc<Mutex<T>>` with no `.await` or blocking I/O under lock
(do not propose replacing it with actor tasks, channels, or lock-free code).
Boxed async traits (`#[async_trait]` or pinned futures) on multi-impl or
ADR-protected traits when `dyn Trait`, MSRV, or `+ Send` bounds for generic
spawning require them. Narrow ADR-backed ports or non-deterministic test seams
(`Clock`, RNG, external clients), runtime-only startup guards, read-only
`LazyLock` tables, lint style preferences without an architectural hazard, thin
`From`/`TryFrom` wire adapters, and plain pass-through fields left un-newtyped.
