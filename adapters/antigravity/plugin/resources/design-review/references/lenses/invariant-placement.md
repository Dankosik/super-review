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
- **Primitive obsession with repeated runtime re-validation**: passing raw
  unvalidated strings, IDs, or loosely coupled maps through multiple layers
  that each re-check format, emptiness, or bounds instead of parsing once into
  a validated boundary type.
- **Raw secrets crossing logging and serialization boundaries**: carrying API
  keys, tokens, or passwords in plain string fields on config or request
  structs where debug formatting or telemetry can leak them instead of using a
  secret-redacting wrapper type already in the stack.
- **Invalid states represented loosely**: multi-field flag bags or optional
  combinations whose invariants are enforced only by scattered runtime
  assertions instead of closed sum types, state enums, or private-field
  constructors.
- **Application-only enforcement of persistence invariants**: check-then-insert
  or soft uniqueness loops in application code where concurrent writers race
  and the owning schema/migration already supports an atomic constraint or
  upsert conflict target.
- **Deferred config failure**: reading optional environment variables or
  malformed URLs lazily on the first request with fallback defaults instead of
  validating a complete typed config once at process startup.

## Not a finding

- Runtime-only checks whose inputs legitimately cannot be known statically
  (such as startup guards verifying environment variables, file presence, or
  bind addresses at boot, or dynamic per-request user input).
- Deliberate defense-in-depth checks explicitly required across trust
  boundaries (for example, verifying tenant scope at both API edge and DB
  row-level security).
- Over-newtyping plain pass-through fields that carry no invariant, or forcing
  complex generic typestate machinery onto persisted records.
- Missing invariants that require guessing unstated product requirements.
