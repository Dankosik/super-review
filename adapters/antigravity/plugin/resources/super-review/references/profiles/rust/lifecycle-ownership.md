# Rust lifecycle ownership

Owner: data-flow
Rule: rust.data.make-transformations-visible

**Resource narrative.** When changed code acquires, transfers, or releases a
resource or background operation, can readers identify its owner and intended
lifetime without following scattered handles? Ordinary references alone do not
require a lifecycle inquiry.

- **Guards and cleanup:** RAII and a local guard express single-action cleanup
  without a one-off `Drop` struct when `std::mem::DropGuard` (within MSRV) or an
  existing handle guard (`AbortOnDropHandle`) fits the same drop scope; keep a
  named guard type when it owns an invariant, methods, or cross-function
  ownership. Scope guards explicitly with blocks or returning helpers so readers
  see the critical section (respecting scrutinee temporary drop scopes in
  [Rust context](../../languages/rust.md) and keeping coupled updates under one
  guard). Expose explicit fallible `close`/`flush`/`shutdown` when cleanup can
  fail, block, or must be awaited, leaving `Drop` as best-effort fallback.
- **Background work vs plain state:** flag a spawned task + channel + shutdown
  loop built solely as an RPC facade over synchronous state; keep an actor task
  when it owns autonomous background work or a non-`Sync` resource, and read
  task contracts before replacing owned values or shared handles moved into
  tasks.
- **Authority and callback boundaries:** distinguish shared storage lifetime
  from publisher/completion authority (`Arc` count is not automatically the last
  publisher when subscribers or temporary `Weak` upgrades hold references).
  Follow callbacks, replacements, drops, and task wakeups when simplifying
  locks: keep staged wakeups/destruction separating user callbacks from guarded
  mutation, and never change publication order or atomicity under the guise of
  simplification.

Explain the reading benefit and preserve affected drop, transfer, and
cancellation boundaries. Do not turn this profile into a search for leaks,
deadlocks, races, or unsafe-code defects, or a reason to prescribe a new async
runtime.
