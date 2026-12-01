# tracing inside existing Rust questions

Use only for implicated `tracing` instrumentation under
[Rust context](../languages/rust.md). Verify the `tracing` version and
`attributes` feature in `Cargo.toml`, `Cargo.lock`, and `~/.cargo/registry/src`
(or `vendor/`) before proposing `#[instrument]`. Signal selection, cardinality,
and redaction policy are outside scope.

## function-cohesion with effects-separation

- **Declarative spans:** lift function-wide manual spans into `#[instrument]`
  with explicit `skip`/`skip_all`/`fields` (bare `#[instrument]` records every
  argument via `Debug`, breaking non-`Debug` types or emitting sensitive data).
- **Keep when:** a span's lifetime differs from the function's or fields are
  filled via `Span::record`. Preserve async span attachment (`.instrument(span)`
  or `#[instrument]`, never moving `Span::enter` across `.await`) as a rewrite
  constraint, not a defect hunt.

## control-flow with error-expression

- **Boundary error instrumentation:** where `#[instrument(err)]` or a boundary
  handler already reports returned errors, remove redundant manual error-event
  logging on that same failure path; keep local events only for decisions hidden
  from callers (retries, fallbacks).

## rationale with diagnostics

- **Structured fields:** record dynamic identifiers (keys, IDs, paths) as
  structured `tracing` fields rather than interpolating them into event messages,
  and keep field names consistent across related events (observing the
  single-boundary reporting rule in `diagnostics`).
