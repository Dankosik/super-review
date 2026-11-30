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
production signatures with test hooks, oversized files, and lint overrides.

- **Shallow pass-through chains failing the Deletion Test**: multi-layer
  facade/service/adapter/repository wrappers that forward identical signatures
  one-to-one without encapsulating policy, state, or translation, so deleting
  the middle layer strictly simplifies callers.
- **Speculative single-implementation mock traits**: production interfaces or
  traits with one concrete implementation and no ADR or external-boundary
  justification, introduced solely to inject mocks where a concrete type or
  real boundary fixture suffices.
- **Test hooks leaking into production signatures**: test-only boolean flags,
  backdoor constructors, or conditional test branches threaded through
  production code where a narrow seam or test helper belongs outside
  production APIs.
- **Guardrail bypasses hiding design debt**: crate-wide or file-wide lint
  disables (`#![allow(...)]`, whole-file `eslint-disable`, broad `//nolint`,
  class-wide `@SuppressWarnings`) that silence real architectural hazards such
  as blocking calls in async code, unchecked errors, or dead surface.
- **Monolithic multi-domain files**: single oversized files combining
  unrelated subsystems, lifecycles, and domain policies with tangled private
  state where cohesive mechanism-aligned modules clarify ownership.

## Not a finding

- Narrow seams explicitly protected by a prior ADR or architecture document
  whose stated reason holds (for example, isolating a custom search engine or
  pluggable storage boundary).
- Small testability seams for non-deterministic external effects such as
  wall-clock time (`Clock`), randomness, or external network/payment gateways.
- Thin boundary adapters whose explicit job is separating wire/HTTP/framework
  DTOs from pure domain logic.
- Narrowly scoped single-line lint overrides carrying a clear, truthful
  justification.
