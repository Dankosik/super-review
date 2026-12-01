# Tokio mechanisms inside existing Rust questions

Use only for established Tokio code under [Rust context](../languages/rust.md).
Verify resolved `tokio`/`tokio-util` versions and enabled features in
`Cargo.toml`, `Cargo.lock`, and `~/.cargo/registry/src` (or `vendor/`) before
proposing an API.

## data-flow with lifecycle-ownership

- **Task groups and handles:** verify drop and ordering contracts in locked
  source before replacing task plumbing: `JoinSet` yields in completion (not
  spawn) order and aborts remaining tasks on drop (`shutdown` discards outputs,
  so keep `join_next` drains when inspecting outcomes/panics); dropping a bare
  `JoinHandle` detaches (`AbortOnDropHandle` when `tokio-util` is declared); and
  task `abort` drops the future abruptly at the next `.await` yield point (no
  async cleanup, no preemption of non-yielding loops, and no interruption of
  already-running `spawn_blocking` closures).
- **State wakeups and shutdown:** prefer a single `watch` channel over separate
  shared state + `Notify` when readers await state transitions (keep `Notify`
  for stateless or single-permit `notify_one` queue semantics). Prefer
  `CancellationToken` + `TaskTracker` when cooperative shutdown must await
  completion without aborting on drop. Preserve `Send`/`'static` bounds and
  lock/drop scopes across `.await`.

## control-flow

- **Competing events and conditions:** replace internal sleep-and-recheck loops
  with `watch::Receiver::wait_for` or a direct completion primitive, and prefer
  direct `select!` over callback wrappers.
- **Keep when:** polling external state with no notification mechanism (given an
  owner, cadence, and stop condition), or when rewriting `select!` alters branch
  priority, polling order, or cancellation safety (preserve behavior; never turn
  this into an async bug hunt).
