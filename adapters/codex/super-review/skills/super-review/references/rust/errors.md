# thiserror and anyhow inside existing Rust questions

Use only for an implicated `thiserror` or `anyhow` boundary under
[Rust context](../languages/rust.md). Verify declared versions and features in
`Cargo.toml`, `Cargo.lock`, and `~/.cargo/registry/src` (or `vendor/`) without
prescribing a dependency or crate migration.

## control-flow with error-expression

- **`thiserror` attributes:** replace boilerplate `Display`/`Error`/`From`
  triples with `thiserror` derives (keeping manual impls that redact, localize,
  or compute messages); use `#[error(transparent)]` for pass-through wrappers
  only when callers do not expect the wrapped type itself as `source()` (it
  delegates to `inner.source()`), and avoid `#[from]` on broad shared errors
  (`io::Error`) where `?` drops per-site operation context.
- **`anyhow` context chains:** attach context via `.context`/`.with_context`
  rather than `map_err(|e| anyhow!("...: {e}"))`, which flattens the cause and
  breaks `source()`/`downcast_ref` chains.

## api-clarity

- **Typed vs opaque boundaries:** expose typed errors on libraries and internal
  boundaries where callers branch on failure modes; reserve `anyhow::Error` for
  reporting boundaries and convert once rather than mixing both along one chain.
  Preserve public error types, `source()` chains, and downcasting contracts.

## rationale with diagnostics

- **Cause-preserving formatting:** avoid interpolating a `#[source]`/`#[from]`
  field inside `#[error("...")]` (chained reporters duplicate the cause), and
  use `{:#}`/`{:?}` on `anyhow::Error` where diagnostics need the full cause
  chain (`{}` prints only the outer context). Preserve exact `Display` text when
  callers or log queries depend on it.
