# Serde mechanisms inside existing Rust questions

Use only for an implicated Serde boundary under
[Rust context](../languages/rust.md). Verify Serde, format-crate versions, MSRV,
and `derive`/`no_std`/`alloc`/`rc` features in `Cargo.toml`, `Cargo.lock`, and
`~/.cargo/registry/src` (or `vendor/`) without running proc macros.

## representation

- **Direct wire adaptation:** prefer `rename`, `transparent` (Serde wire shape
  only, never Rust/FFI layout), or `from`/`try_from` over boilerplate visitors
  when serialize and deserialize contracts match; eliminate two-pass `String`/
  `Cow<str>`/`Value` deserialization when the target parses directly, and read
  single keys directly from an existing `Value` instead of deriving a one-off
  struct.
- **Keep when:** a custom visitor preserves legacy inputs, diagnostics, or
  directional `alias`/`default`/`skip` contracts; reordering `#[serde(untagged)]`
  variants alters first-match order; internal/adjacent/untagged enums buffer
  via `alloc` in `no_std`; `rc` serialization is not pointer-identity
  preservation; or splitting wire DTO from domain model isolates invariants.

## api-clarity

- **Deserialization lifetimes:** `DeserializeOwned` is not equivalent to
  `Deserialize<'static>` when values outlive temporary buffers; use
  `Deserialize<'de>` only when callers benefit from borrowing surviving input
  (`Cow<'de, str>` always allocates without `#[serde(borrow)]` on a direct field
  or a custom adapter, and still allocates on escaped strings, nested containers,
  or buffered attributes).

## duplication

- **Shared wire adapters:** consolidate repeated `#[serde(with = "...")]`
  modules that encode one shared wire format, or use declared `serde_with`/
  format helpers (verified in locked source). Keep separate modules when types
  evolve under independent wire contracts.
