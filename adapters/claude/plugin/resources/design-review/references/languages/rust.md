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
memory. Inspect dependency source already on disk (`vendor/` or
`~/.cargo/registry/src`) and installed standard library source (`rust-src` under
`~/.rustup/toolchains/*/lib/rustlib/src/rust/library` or `rust-docs`).

Verify both sides in source: what the current mechanism and workspace manifests
actually do, and whether the proposed stack primitive or refactor builds on the
crate's `edition`, `rust-version`, enabled features, and `#![no_std]` or target
constraints. Do not download crates or run Cargo. When needed dependency source
is absent on disk, mark only that step as `unproven`, without marking
code-visible structural, bypass, or drift flaws unproven for absent caches.

## Questions to settle before claiming

- **Async executors and blocking I/O**: does async code call blocking disk,
  compression, or subprocess APIs directly on an async executor, or hide them
  behind crate/file-wide `#![allow(...)]` disables? Before proposing an offload,
  verify the runtime flavor (`multi_thread` vs `current_thread`) and existing
  async/blocking primitives in `Cargo.lock`.
- **Transactional batching and connection scope**: does a handler or worker loop
  per item inside one transaction where set-based batching works on the locked
  driver, or hold a database transaction open across outbound HTTP or subprocess
  calls?
- **Framework pipelines and workspace dependencies**: do routes repeat manual
  auth, tenant, or body checks instead of using the connected web framework's
  extractors or middleware layers? Does a crate in `[dependencies]` serve only a
  single trivial call site where standard Rust suffices?
- **Boundary invariants and secret types**: do raw strings or loose structs
  carry unvalidated invariants or secrets past parse/request boundaries where a
  validated newtype, closed enum, or secret-redacting wrapper in the lockfile
  enforces them once?
- **Trait seams and cross-crate SSOT**: is a single-impl trait protecting a
  documented ADR boundary or non-deterministic effect (such as a `Clock`), or
  was it added only for test mocks? Do sibling workspace crates duplicate and
  drift on shared domain rules or sandboxes?

## Rust boundaries

- **Finding**: builds within the workspace and crate `Cargo.toml` (`edition`,
  `rust-version`, existing crates and enabled features), uses safe Rust, passes
  the Deletion Test, and keeps public crate APIs and error/transaction behavior.
- **Tradeoff**: requires `unsafe`, adds a crate or enables a heavy Cargo
  feature, changes a public crate or wire API, or triggers a broad multi-crate
  refactor.

## Not a finding in Rust

Lint style preferences with no architectural hazard. Narrow traits explicitly
backed by a valid ADR (such as an isolated search or storage port) or testing a
non-deterministic effect (`Clock`, RNG, external client). Runtime-only startup
config guards verifying environment or files at boot. Thin `From`/`TryFrom`
wire-to-domain adapters, or keeping plain pass-through fields un-newtyped when
they carry no invariant.
