# Module depth

**Are modules, abstractions, and boundaries deep and honest, with real
complexity hidden behind simple seams?**

## Expect

- Modules hide substantial mechanism complexity behind narrow, stable
  interfaces that make callers visibly simpler (passing the Deletion Test).
- Interfaces, traits, and indirection seams exist for real polymorphism,
  non-deterministic external boundaries, or documented architectural isolation.
- Guardrails and compiler/linter checks stay intact rather than being silenced
  across whole files or crates.

## Look for

Inspect module hierarchies, trait/interface implementations, wrapper layers,
ORM/wire boundaries, mutable globals, production test hooks, oversized files,
and lint overrides.

- **Shallow pass-through chains failing the Deletion Test**: multi-layer
  facade/service/adapter/repository wrappers or one-to-one internal DTO mirrors
  between internal service and repository layers that forward identical shapes
  without encapsulating policy, state, or translation.
- **Persistence-to-wire entity leakage**: returning raw ORM or persistence
  entities directly from public HTTP/RPC handlers or client boundaries, coupling
  schema columns, internal/sensitive fields, or lazy-loading sessions to
  external contracts instead of projecting explicit boundary DTOs.
- **Speculative single-implementation mock traits**: production interfaces or
  traits with one concrete implementation and no ADR, proxy/SPI, or external
  boundary justification, added solely for mocks where a concrete type suffices.
- **Test hooks leaking into production signatures**: test-only boolean flags,
  `override_*` hooks, public mock setters, backdoor constructors, or conditional
  test branches threaded through production APIs.
- **Hidden mutable global state**: package- or module-level mutable singletons,
  registries, or caches mutated implicitly across calls, creating hidden
  coupling and ordering hazards instead of explicit dependency ownership.
- **Guardrail bypasses hiding design debt**: crate-wide, file-wide, or
  class-wide lint or compiler disables that silence real architectural hazards
  such as blocking calls in async code, unchecked errors, or dead surface.
- **Monolithic multi-domain files**: single oversized files tangling unrelated
  subsystems, lifecycles, and private state where cohesive mechanism-aligned
  modules clarify ownership.

## Not a finding

- Narrow seams explicitly protected by a prior ADR or architecture document
  whose stated reason holds (for example, isolating a custom search engine or
  pluggable storage boundary).
- Small testability seams for non-deterministic external effects such as
  wall-clock time (`Clock`), randomness, or external network/payment gateways.
- Thin boundary adapters whose explicit job is separating wire/HTTP/framework
  DTOs from pure domain or persistence internals.
- Production Null Object or no-op implementations (such as no-op metrics or
  rate limiters) and immutable read-only singletons (compiled regexes, constant
  tables, or static pools).
- Narrowly scoped single-line lint overrides carrying a clear, truthful
  justification.
