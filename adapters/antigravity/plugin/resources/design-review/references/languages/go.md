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
dependency source already on disk (`vendor/` or `GOMODCACHE`, typically
`~/go/pkg/mod`) and local standard library source (`GOROOT/src`) when present.

Verify both the current mechanism and whether the sounder design compiles under
the `go` version and modules in `go.mod`. Do not run `go` builds or download
modules. When needed dependency internals are absent on disk, mark only that
step as `unproven`, without marking code-visible structural, bypass, or drift
flaws unproven for absent caches.

## Questions to settle before claiming

- **Context, cancellation, and subprocess isolation**: do pipelines, workers,
  and external subprocess runners propagate `context.Context`, enforce timeouts,
  cap stdout/stderr reads, and tear down cleanly on shutdown rather than leaking
  goroutines or hanging processes?
- **Database and I/O mechanism shape**: do transactional handlers run per-item
  queries in loops or hold database transactions open across outbound RPCs where
  chunked batching on the connected driver works cleanly?
- **Middleware and invariant boundaries**: do HTTP or RPC handlers repeat manual
  auth, tenant, or validation boilerplate instead of enforcing it in middleware
  or typed request boundaries? Do exported constructors accept unvalidated raw
  values or test-only flags?
- **Consumer-side interfaces and package depth**: are large producer-side
  interfaces or multi-layer pass-through wrappers (`Handler -> Facade ->
  Service -> Repo`) failing the Deletion Test, or is a small consumer-side
  interface isolating a genuine non-deterministic boundary (such as a `Clock` or
  remote gateway)?
- **Workspace SSOT and lint bypasses**: do sibling packages duplicate non-trivial
  mechanisms (subprocess wrappers, retry loops, validation rules) with drifting
  limits, or silence real checks with blanket `//nolint` directives?

## Go boundaries

- **Finding**: compiles cleanly under the `go` directive and modules in
  `go.mod`, passes the Deletion Test without `unsafe`, and preserves exported
  package APIs and error/cancellation semantics.
- **Tradeoff**: adds a module dependency, changes exported signatures or wire
  contracts, or requires a multi-service migration.

## Not a finding in Go

Small consumer-side interfaces (1 to 3 methods) isolating real external I/O,
clocks, or documented architectural boundaries. Deliberate standard-library
code chosen over adding a third-party framework. Flat, direct functions that
avoid unnecessary indirection. Runtime-only startup config checks validating
environment variables or sockets at boot.
