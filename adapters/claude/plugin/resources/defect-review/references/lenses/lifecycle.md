# Lifecycle

**Is everything that is started also observed and ended?**

## Expect

- Whatever something else depends on has an owner that learns how it ended,
  including by error or panic. Work nothing depends on may be detached.
- Whatever is started is ended when its owner goes away or the service
  stops.
- Whatever is acquired is released on every path out: early return, error, a
  caller that goes away in the middle of a wait.
- Whatever accumulates has a bound, or something that removes from it.
- Health and readiness say what is true now.
- What is meant to be single is single.

## Look for

Trace every started or acquired resource (tasks, threads, timers, connections,
subscriptions, observers, handles, temporary files, permits, and locks held
across waits) to who observes its end, what stops it, and whether every exit
path releases it.

- A fire-and-forget task: a handle dropped or stored and never awaited, so
  an error or panic ends the work silently while the rest reports healthy.
- A task or callback that outlives its owner, or is aborted in the middle of
  work that had to finish.
- A background loop that exits on the first error and is never restarted.
- Cleanup written after the work instead of in a scope guard or `finally`
  block, so an early return, propagated error, or cancellation skips it, or a
  destructor/guard that silently detaches or discards fallible cleanup.
- Shutdown that signals and does not wait, or waits without a limit.
- Readiness reported before the thing is usable, or never withdrawn.
- A leak: a queue, map, cache, listener/observer set, or handle list that grows
  across requests, keys, or reconnects and is never released.
- A reload, reconnect, or retry that starts a new supervisor, subscription,
  observer, or attempt without ending the previous one.

## Not a bug

A detached task whose outcome nothing depends on. An end observed through a
guard or a state change instead of a join. What the ending is reported as
belongs to [errors](errors.md).
