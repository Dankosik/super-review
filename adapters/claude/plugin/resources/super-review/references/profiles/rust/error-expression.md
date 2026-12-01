# Rust error expression

Owner: control-flow
Rule: rust.flow.show-main-path

**Failure narrative.** When changed code translates, recovers from, or abstracts
failures, can readers distinguish propagation from a meaningful local decision?
An ordinary `?` alone does not require an error-expression inquiry.

Direct `Result` propagation can replace plumbing; keep matches that explain
recovery, add context, or perform effects. Do not prescribe an error crate,
stringify errors, or ban `unwrap`/`expect` merely to claim safety. Compare
callers and preserve error types, source chains, conversion, downcasting, and
panic/recovery contracts. Missing error handling and runtime failures are not
this profile's subject.

Shape errors for the consumers that act on them:
- **Actionable variants:** replace caller matching on `Display` text with a kind
  or variant, and collapse variants that inspected callers, diagnostics,
  `Display`, and downcasting treat identically (an empty consumer search alone
  does not prove that).
- **Scoped error APIs:** avoid one crate-wide enum forcing callers to match
  impossible variants, and separate expected business outcomes from unexpected
  infrastructure faults (`Result<Outcome, InfraError>`) when callers act on
  domain outcomes (keep a shared or opaque error where callers only report/log
  it). Avoid `Result<T, ()>` where `Option` or a named error clarifies meaning,
  and flag `String` errors or `map_err(|e| e.to_string())` when upstream callers
  branch or need the cause chain.
- **Preserving context and cause:** prefer a canonical `From` for direct
  propagation, but avoid a blanket `From` on broad shared errors (`io::Error`,
  database errors) where `?` from multiple sites drops which path or query
  failed (attach context in variant fields via local `map_err`). Wrap an inner
  error in `source` or render it in `Display`, never both; keep diagnostic data
  in fields and leave behavioral changes from `.ok()`/`unwrap_or_default()`
  discarding a distinct `Result` failure `unresolved` unless callers already
  treat absence and failure identically.

Apply the `control-flow with error-expression` sections of
[error crates](../../rust/errors.md) and [tracing](../../rust/tracing.md) when
those crates are implicated.
