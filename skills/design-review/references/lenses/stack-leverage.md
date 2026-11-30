# Stack leverage

**Does the code use the frameworks, drivers, runtimes, and libraries already in
the manifest instead of re-implementing or carrying dead weight?**

## Expect

- Request, RPC, and worker pipelines use the connected framework's native
  middleware, extractors, routing, validation, and error-mapping seams.
- Database, HTTP, serialization, and async code use capabilities already
  resolved in the lockfile instead of handwritten loops, wrappers, or forks.
- Every declared dependency and heavy feature flag earns its footprint across
  real consumers rather than serving one trivial call site or none at all.

## Look for

Inspect workspace and package manifests, lockfiles, enabled features, on-disk
library source, request pipelines, and handwritten utility modules.

- **Imperative per-handler boilerplate replacing framework seams**: manually
  parsing headers, cookies, auth claims, query parameters, JSON bodies, or
  mapping errors across every handler instead of using the connected web
  framework's typed extractors, middleware, or centralized error handler.
- **Re-implementing locked library primitives**: handwritten retry backoff,
  connection pooling, graceful-shutdown plumbing, structured batching, URL
  joining, or secret redaction when an already-connected crate or package in
  the lockfile provides the exact primitive.
- **Single-consumer and dead dependencies**: third-party packages, crates, or
  proc-macro/codegen wrappers pulled into manifests for one trivial call site
  or small helper that native language features replace cleanly, or orphaned
  dependencies with zero live imports (verify workspace-wide consumer counts in
  manifests or the dependency index before claiming single-consumer status).
- **Heavy feature bloat**: broad default or catch-all feature flags enabled
  in manifests when only one narrow sub-feature is imported, pulling in unused
  runtimes, codecs, or transitive graphs (`tradeoff` when removal requires
  verifying multi-target builds).
- **Half-adopted framework idioms**: one set of endpoints or repositories
  using the framework's native extractor, validator, or typed query seam while
  newer or sibling code bypasses it with ad-hoc manual plumbing.

## Not a finding

- A thin 10 to 30 line adapter isolating a volatile vendor SDK or avoiding a
  heavy new dependency for one small helper.
- Deliberate standard-library code that is simpler and clearer than adding a
  new third-party dependency.
- Recommending framework replacements, ORM switches, or major-version library
  upgrades outside the project's locked manifest baseline.
- Dependencies or feature flags verified as used by another workspace member,
  integration binary, or conditional target configuration.
