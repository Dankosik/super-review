# Rust diagnostics

Owner: rationale
Rule: rust.rationale.explain-constraints

**What the output tells its reader.** Log events, error messages, and panic
messages are what maintainers read when code misbehaves without source at hand.
Read changed events and messages alongside the code that emits them: can a
reader tell which operation failed, on which subject, and why?

- **Missing subject:** a message or event omits the key, path, ID, or operation
  already held in scope.
- **Repeated cause:** a wrapper repeats the inner error or restates the same
  phrase across layers; each layer names its own operation and subject.
- **Duplicate boundary reporting:** a failure path logs an error event and also
  returns the same error to a caller that reports it again; one boundary owns
  reporting (keep local events only for decisions hidden from callers).
- **Inconsistent field names:** one identifier is spelled differently across
  changed events so log searches miss related entries (house consistency).

Apply the `rationale with diagnostics` sections of
[error crates](../../rust/errors.md) and [tracing](../../rust/tracing.md) when
those crates are implicated (`expect`/`assert!`/`unreachable!` invariant wording
sits in `rationale`).

Error text and log fields can be contracts for callers, alerts, and queries:
inspect available consumers before rewording (noting consumers outside the
snapshot), and leave event-level changes `unresolved` because levels classify
outcomes. Adding new events, spans, or metrics, or auditing redaction/volume/
cardinality, is outside scope; error types and conversions stay with
`error-expression`. Show what an output reader learns that they could not before.
