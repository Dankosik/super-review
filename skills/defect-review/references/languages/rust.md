# Rust context

Go, TypeScript, Rust and Java have language contexts in this review. Source in
another language is listed as excluded, not reviewed by analogy.

## Where Rust code says what it does

Doc comments (especially `# Errors` and `# Panics`), error and state enums with
their `Display` text, validity newtypes, `Option` vs `Result`, `#[must_use]`,
units in names, and descriptions passed to metrics and tracing macros.

## Verify in source

The version in use is what `Cargo.lock` resolves, never `Cargo.toml` ranges or
memory. Check crate `Cargo.toml` (`edition`, `rust-version`, build profiles,
enabled features) and inspect on-disk dependency source (`vendor/`,
`~/.cargo/registry/src`) and `rust-src` without running builds or downloads.
When absent on disk, mark only that step `unproven` and name the crate,
version, and unresolved question.

## Questions to settle before claiming

- **Async cancellation and drop timing**: if a future is dropped at an `.await`
  (losing `select!` branch or timeout wrapper), is post-await cleanup skipped,
  does a spawned task stay detached after its handle drops, or does `let _ =`
  drop a guard immediately? Check `Cargo.toml` `edition` before claiming
  `if let` scrutinee or tail-expression guard deadlocks (Rust 2024 drops
  `if let` temporaries before `else` and tail temporaries before block locals).
- **Locked runtime, channels, and locks**: inspect the locked async runtime,
  channel, timer, and lock source on disk (`Cargo.lock`) for branch ordering,
  lag/wakeup rules, missed-tick defaults, lock poisoning, or holding sync locks
  across `.await`, rather than relying on memory.
- **Error and value conversions**: inspect every `From`/`TryFrom` conversion
  invoked by `?`, eager fallback arguments, and silent `Option`/`Result`
  collapses to verify failures are neither misclassified nor silently dropped.
- **Build-profile arithmetic and time bounds**: if a trace relies on primitive
  integer overflow, verify which build profile (`overflow-checks`: debug/test
  panic vs release wrap) governs the path; `Duration - Duration` and
  `Instant - Duration` panic in both debug and release builds, while
  `Instant - Instant` / `duration_since` saturates to zero since Rust 1.60.
- **Destructors and fallible cleanup**: does an early `?` bypass cleanup written
  after the call, or does a `Drop` guard silently detach or discard fallible
  flush/close errors?
- **`unsafe` blocks and `Send`/`Sync` contracts**: when `unsafe` code or
  `unsafe impl Send`/`Sync` is in scope, verify on caller-reachable,
  source-traceable paths that required pointer validity, alignment, aliasing,
  lifetime, and thread-safety preconditions hold rather than trusting comments
  alone (avoid speculative aliasing-model debates).

## Not a bug in Rust

A lint or style observation, unless a located team rule states it as a
requirement on behavior and someone is affected. `unwrap` or `expect` whose
condition surrounding code establishes. A panic the documentation declares.
Unsoundness speculation about safe code. A property the compiler already
enforces.
