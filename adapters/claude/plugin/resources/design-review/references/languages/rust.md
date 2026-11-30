# Rust context

Go, TypeScript, Rust, and Java have language contexts in this review. Source in
another language is listed as excluded, not reviewed by analogy.

## Where Rust code states its design

Workspace and crate `Cargo.toml` (`edition`, `rust-version`,
`[workspace.dependencies]`, enabled features, `[workspace.lints]`), `clippy.toml`
or `rustfmt.toml`, module trees (`lib.rs`, `mod.rs`), visibility boundaries
(`pub`, `pub(crate)`), ADRs and library-selection rationales under `docs/`,
`vendor/*/PATCHES.md`, and doc comments stating invariants or architectural
seams.

## Verify in source

The version in use is what `Cargo.lock` resolves, never `Cargo.toml` ranges or
memory. Inspect on-disk dependency source (`vendor/`, `~/.cargo/registry/src`)
and `rust-src` (`~/.rustup/toolchains/*/lib/rustlib/src/rust/library`). Verify
both current behavior and that the sounder design builds on the crate's
`edition`, `rust-version`, enabled features, and `#![no_std]` constraints
without downloads or builds. Mark only absent dependency internals `unproven`,
never code-visible structural, bypass, or drift flaws.

## Questions to settle before claiming

- **Module depth, trait seams, and macro-decomposition**: do monolithic
  multi-domain files or god-functions tangle parsing, policy, state, and I/O
  (failing *Design It Twice*), or do single-impl mock traits (including boxed
  async traits or repo-disallowed `Clock` traits) or fail-open `Unavailable*`
  stubs fail the Deletion Test without a valid ADR?
- **Workspace SSOT and stack leverage**: do sibling workspace crates bypass
  already-locked retry/backoff or shared durable/outbox crates with handwritten
  loops, copy auth verifiers or sandboxes across services, repeat manual
  handler checks instead of framework extractors, or keep single-consumer
  crates, proc-macros, or catch-all feature flags?
- **Transactional, lock, and I/O mechanism shape**: do handlers loop per item
  inside one transaction where set-based batching works, hold a DB transaction
  or coarse mutex across external `.await` or heavy batching, buffer whole
  streams/responses, or run blocking I/O on async executors behind `#![allow]`?
- **Unbounded fan-out and unstructured concurrency**: do handlers or loops
  spawn unbounded concurrent tasks over dynamic inputs without a semaphore or
  bounded stream, or detach `tokio::spawn` background workers without
  cancellation tokens and shutdown drain semantics?
- **Boundary invariants, workflow states, and secrets**: do raw strings, loose
  boolean/`Option` cross-module workflow flag bags, or plain secret fields
  cross multiple layers where a validated newtype, closed enum, or
  secret-redacting wrapper in `Cargo.lock` enforces them once?

## Rust boundaries

- **Finding**: builds within the workspace and crate `Cargo.toml` (`edition`,
  `rust-version`, existing crates and enabled features), uses safe Rust, passes
  the Deletion Test, and keeps published external crate/wire APIs and error/
  transaction contracts intact (updating internal unpublished workspace `pub`
  signatures across known in-repo callers stays a `finding`).
- **Tradeoff**: requires `unsafe`, adds a crate or enables a heavy Cargo
  feature, changes a published external crate or wire API, or triggers a broad
  multi-crate refactor.

## Not a finding in Rust

Simple synchronous `Arc<Mutex<T>>` with no `.await` or blocking I/O under lock
(do not propose replacing it with actor tasks, channels, or lock-free code).
Boxed async traits (`#[async_trait]` or pinned futures) on multi-impl or
ADR-protected traits when `dyn Trait`, MSRV, or `+ Send` bounds for generic
spawning require them. Cohesive single-domain deep modules behind a narrow
public API. Narrow ADR-backed ports or non-deterministic test seams (`Clock`,
RNG, external clients) unless disallowed by written repo standards, runtime
startup guards, read-only `LazyLock` tables, lint style preferences without an
architectural hazard, thin `From`/`TryFrom` wire adapters, and plain
pass-through fields left un-newtyped.
