# Go context

Go, TypeScript, Rust, and Java have language contexts in this review. Source in
another language is listed as excluded, not reviewed by analogy.

## Where Go code states its design

`go.mod` (`go` directive, module path, direct vs indirect dependencies),
`go.work` workspace files, `internal/` package boundaries, `.golangci.yml` lint
rules, ADRs under `docs/`, and package doc comments defining ownership,
concurrency, and lifecycle contracts.

## Verify in source

The version in use is what `go.mod` and `go.sum` resolve, never memory. Inspect
on-disk dependency source (`vendor/` or `GOMODCACHE`) and `GOROOT/src` when
present. Verify both current behavior and that the sounder design compiles under
the `go` directive and modules in `go.mod` without running builds or downloads.
When needed dependency internals are absent on disk, mark only that step
`unproven`, never code-visible structural, bypass, or drift flaws.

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

- **Finding**: compiles cleanly under the `go` directive and modules in
  `go.mod`, passes the Deletion Test without `unsafe`, and preserves exported
  package APIs and error/cancellation semantics.
- **Tradeoff**: adds a module dependency, changes exported signatures or wire
  contracts, or requires a multi-service migration.

## Not a finding in Go

`http.DefaultClient.Do(req)` when `req` carries a bounded context deadline (do
not flag as an infinite hang). Read-only package globals (compiled regexes,
constant lookup tables) and small consumer-side interfaces (1 to 3 methods)
isolating clocks, external I/O, or documented ADR boundaries. Deliberate
standard-library code chosen over a third-party framework, flat direct
functions, or runtime-only startup config guards. Replacing a simple mutex
with `singleflight` (which shares context cancellation across callers).
