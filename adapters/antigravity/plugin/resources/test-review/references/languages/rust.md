# Rust context

Go, TypeScript, Rust and Java have language contexts in this review. Tests in
another language are listed as excluded.

## Where tests live

- Unit tests (`#[cfg(test)]` modules with access to private items), integration
  tests (`tests/*.rs`, each compiled as its own crate seeing only public API),
  and doc tests (unless marked `ignore` or `no_run`).
- Skipped or unexecuted tests: `#[ignore]`, tests behind off-by-default Cargo
  features, targets excluded in workspace or CI configs, and runner retries
  configured to mask unstable tests.

## Choosing a mutant

A workspace that denies warnings turns an unused binding, import, or `mut` left
by a careless mutant into a compile error, which proves nothing about the tests.
An exhaustive match without a wildcard, a type making the mistake
unrepresentable, or a bare ignored `#[must_use]` value only when
`unused_must_use` or warnings are denied is pinned by the compiler; `let _ =`
and `.ok()` bypass `#[must_use]` and still need tests.

Rust-specific mistakes worth probing (beyond generic classes in `questions/`):

- Replacing `?` with `.ok()` or `let _ =`, or silently altering a `From` error
  conversion.
- Dropping `biased;` from `select!`, dropping a cancellation arm, or passing a
  fresh `Instant::now() + timeout` instead of a propagated deadline.
- Binding a guard with `let _ =` (dropping it immediately), moving cleanup
  after `?`, or dropping a spawned task's `JoinHandle` instead of awaiting it.

## Writing a witness

Write it beside the crate's own tests using its helpers and fakes. Use the
paused clock when the crate's tests do (`#[tokio::test(start_paused = true)]`;
code under it must measure with `tokio::time`). Synchronize on a handle,
notification, or observable state, never on a real sleep, and assert through
what callers or operators observe.

## Reading a test for stability

A test under a paused clock on a current-thread runtime avoids real-time races
only when the code uses `tokio::time` (not `std::time`) and does not race
external or socket I/O against Tokio's idle auto-advance. A multi-thread
runtime, `tokio::spawn` without a join, a real-time sleep before an assertion,
iteration over a `HashMap`, a process-wide static or environment variable, and
a fixed port are where two orders of events come from.

## Dependencies

The version in use is the one `Cargo.lock` resolves. Read dependency source
already on disk (`vendor/`, `~/.cargo/registry/src`) and `rust-src` without
downloading. When absent on disk, record the unresolved step as an assumption.

## Not a finding in Rust

Missing tests for `Debug`, `Clone`, or other derived behavior nobody documented.
`unwrap` and `expect` in tests. Tests of private helpers when no team rule says
otherwise.
