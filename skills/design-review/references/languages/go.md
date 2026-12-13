# Go context

Go, TypeScript, Rust, and Java have language contexts in this review. Source in
another language is listed as excluded, not reviewed by analogy.

## Where Go code states its design

`go.mod` (`go` directive, module path, direct vs indirect dependencies),
`go.work` workspace files, `internal/` package boundaries, `.golangci.yml` lint
rules, ADRs under `docs/`, and package doc comments defining ownership,
concurrency, and lifecycle contracts.

## Verify in source

Identify the implementation selected by `go.mod`, active `go.work` overrides,
`replace` directives and vendor mode. `go.sum` can include unused versions.
Check current behavior and the proposed design against the `go` directive
and selected local source (workspace, replacement, `vendor/`, `GOMODCACHE`
or `GOROOT/src`). Never build or download. If selection is unclear or source
is missing, mark only the dependent step `unproven`. Structural flaws visible
in the project can still stand.

## Questions to settle before claiming

- **Outbound I/O timeouts and subprocess teardown**: do callers use untimed
  package-level `http.Get` or `http.DefaultClient` without a bounded context
  deadline, or run subprocesses without cancellation, pipe draining, bounded
  output, or `WaitDelay` (check the `go` directive in `go.mod` first)?
- **Unbounded fan-out and payload reads**: do loops spawn unbounded `go func()`
  fan-out over dynamic slices instead of bounding concurrency with a semaphore
  or `errgroup.SetLimit` (check `go.mod` first), or call `io.ReadAll` on
  untrusted streams without `io.LimitReader`?
- **Database and transaction shape**: do transactional handlers run per-item
  queries in loops or hold database transactions open across outbound RPCs
  where chunked batching on the connected driver works cleanly?
- **Middleware, invariants, and package globals**: do handlers repeat manual
  auth, tenant, or validation boilerplate instead of middleware, or rely on
  hidden mutable package-level globals or test-only constructor flags instead
  of explicit dependencies?
- **Consumer-side interfaces and package depth**: do large producer-side
  interfaces or multi-layer pass-through wrappers (`Handler -> Facade ->
  Service -> Repo`) fail the Deletion Test, or does a narrow consumer-side
  interface isolate a genuine non-deterministic boundary (`Clock` or gateway)?
- **Workspace SSOT, config drift, and lint bypasses**: do sibling packages
  duplicate subprocess wrappers, retry loops, or split `--check-config` vs
  runtime config loaders with drifting rules, or hide hazards behind blanket
  `//nolint` directives?

## Go boundaries

- **Finding**: builds on the selected baseline, passes the Deletion Test
  without `unsafe` and preserves external contracts, errors and cancellation.
  An exported signature can change internally when all affected consumers
  are accounted for and can move together.
- **Tradeoff**: adds a module dependency, changes a supported external API
  or wire contract, or requires a multi-service migration. If support for
  external callers is unknown and decides the outcome, use `needs confirmation`.

## Not a finding in Go

`http.DefaultClient.Do(req)` when `req` carries a bounded context deadline (do
not flag as an infinite hang). Read-only package globals (compiled regexes,
constant lookup tables) and narrow consumer-side interfaces isolating clocks,
external I/O, or documented ADR boundaries. Deliberate
standard-library code chosen over a third-party framework, flat direct
functions, or runtime-only startup config guards. A simple mutex when each
call must run in turn. `singleflight` shares a result across overlapping
calls for a key. Whether one caller can cancel the work depends on the
context the shared operation uses.
