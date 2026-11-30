# Invariant placement

**Is each domain, security, or operational invariant enforced at the strongest
layer available instead of scattered runtime checks?**

## Expect

- Security, tenancy, authentication, and authorization invariants are enforced
  structurally at route extractors, middleware, or trusted entry boundaries.
- Domain invariants, valid states, and secret redaction are encoded once at
  parsing or construction boundaries so downstream code relies on valid types.
- Startup configuration fails closed at boot, and schema-owned uniqueness or
  integrity rules are enforced at the persistence layer when in scope.

## Look for

Inspect request boundaries, constructors, domain types, credential/secret
handling, startup config loaders, and persistence write paths.

- **Scattered imperative auth or tenant checks**: repeating manual auth, role,
  or tenant-ownership checks inside dozens of handlers or service methods
  where forgetting one branch silently exposes data, instead of requiring a
  verified principal/tenant type from a boundary extractor or middleware.
- **Primitive obsession and redundant cross-layer re-validation**: passing raw
  unvalidated strings, IDs, or maps through multiple layers that re-check format
  or bounds, or re-validating already-parsed boundary domain types across
  internal layers instead of parsing and enforcing once at the entry boundary.
- **Raw secrets crossing architectural boundaries**: threading API keys, tokens,
  or passwords as plain string fields across multiple handlers, configs, or
  untyped boundaries where debug formatting or telemetry can leak them instead
  of parsing once into a secret-redacting wrapper type already in the stack.
- **Cross-module workflow states represented as flag soup**: multi-field
  boolean or nullable/optional flag bags driving cross-module or cross-handler
  workflow state transitions through scattered runtime checks instead of closed
  sum types, state enums, or private-field constructors (not local UI state).
- **Application-only enforcement of persistence invariants**: systemic
  check-then-insert or soft uniqueness loops in application code where
  concurrent writers race and the owning schema/migration already supports an
  atomic constraint or upsert conflict target.
- **Deferred or fail-open config and policy defaults**: reading optional env
  variables lazily on first request, or defaulting missing security policies,
  auth modes, or critical feature flags to permissive fail-open behavior instead
  of validating a fail-closed typed config once at process startup.

## Not a finding

- Isolated single-site validation bugs, single-call secret logging mistakes on
  an already-encapsulated secret type, or functional security-compliance defects
  fixable locally without changing boundary types or layer ownership.
- Runtime-only checks whose inputs legitimately cannot be known statically
  (such as startup guards verifying environment variables, file presence, or
  bind addresses at boot, or dynamic per-request user input).
- Deliberate defense-in-depth checks explicitly required across trust
  boundaries (for example, verifying tenant scope at both API edge and DB
  row-level security).
- Orthogonal independent flags that combine freely (such as pinned, archived,
  and muted flags, or cached data alongside a refreshing flag) where a combined
  state enum multiplies variants without ruling out illegal states.
- Over-newtyping plain pass-through fields that carry no invariant, or forcing
  complex generic typestate machinery onto persisted records.
- Missing invariants that require guessing unstated product requirements.
