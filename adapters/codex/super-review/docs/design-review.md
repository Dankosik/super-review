# Design Review

Design Review checks in-code architecture and mechanism design in Go,
TypeScript, Rust, and Java by reading. It is one of seven reviews in this
repository; [the family design](review-family.md) explains how they relate,
where Design Review's boundary meets sibling skills, and why none of them edits
or executes project code.

## Supported languages, modes, and sources

- **Languages:** Go, TypeScript, Rust, and Java production code. Other
  languages, generated files, and vendored trees are excluded and listed, never
  reviewed by analogy.
- **Usage modes:**
  - **PR / feature-mechanism review (`change`):** catches weak mechanism
    designs, lint guardrail bypasses, scattered invariants, shallow layers,
    single-use dependencies, or forked rules before merging to `main`.
  - **Subsystem / periodic repository audit (`subsystem-audit`):** maps key
    mechanisms and sibling boundaries across a subsystem, service, or workspace
    to uncover accumulated cross-service drift, half-migrations, and structural
    debt.
- **Evidence consulted:** production source, callers/callees, sibling crates or
  packages, manifests and lockfiles (`Cargo.toml`/`Cargo.lock`,
  `go.mod`/`go.sum`, `package.json`/`tsconfig.json`/lockfiles, `pom.xml`/
  Gradle), on-disk dependency and stdlib source, lint configs, and ADRs or
  architecture documents.

## Five lenses

| Lens | Focus |
| --- | --- |
| `mechanism-design` | End-to-end technical design of a mechanism or pipeline: set-based batch I/O vs per-item N+1 loops inside transactions, streaming/bounded memory vs full-payload copies, blocking/subprocess isolation off async executors, timeouts, cancellation, and graceful shutdown. |
| `stack-leverage` | Native use of connected frameworks, drivers, runtimes, and libraries already in the lockfile (typed request extractors, middleware, centralized error mapping, batching, pooling, cancellation) vs imperative boilerplate, single-consumer dependencies, and feature bloat. |
| `invariant-placement` | Enforcing security, tenant, domain, secret-redaction, startup config, and persistence invariants at the strongest enforceable layer (types, extractors/middleware, constructors, DB constraints) instead of scattered runtime checks. |
| `module-depth` | Deep modules hiding real complexity vs shallow pass-through wrapper chains failing the Deletion Test, speculative single-impl mock traits, test hooks leaking into production signatures, monolithic multi-domain files, and crate/file-wide lint disables hiding hazards. |
| `ssot-and-drift` | Cross-module and cross-service single source of truth: diverging copies of shared rules, duplicated sandboxes or retry mechanisms, incomplete half-migrations, and drifting shadow constants across sibling crates or packages. |

For a small `change` (~300 changed lines or fewer in one package or module),
related lenses are paired while keeping cross-module SSOT search isolated:
`mechanism-design` + `stack-leverage`, `invariant-placement` + `module-depth`,
and `ssot-and-drift` solo (at most three readers). Larger PRs and all
`subsystem-audit` runs dispatch all five lenses solo.

## Proof bar, Deletion Test, and independent challenge

A finding requires four checkable parts plus survival of an independent
challenge:

1. **Mechanism and flaw, traced or quoted** across source, callers, sibling
   modules, manifests/lockfiles, on-disk library source, and ADRs.
2. **Design burden and basis** (`written`, `stack`, or `mechanism`).
3. **Concrete consequence** (such as `N` queries inside one transaction, `K`
   hand-checked handlers, or `2` diverging cross-service rule copies, without
   invented timings or speculative future requirements).
4. **Sounder design passing the Deletion Test** on the existing language
   version, runtime, dependencies, and enabled features: must show what caller
   boilerplate, indirection, bypasses, or duplicate rules disappear (`before ->
   after`).

An independent challenger (`design-challenger`) receives each claim without the
reader's reasoning and attacks it on four lines:

1. **Mechanism and stack validity:** verifies the flaw and locked library
   capabilities directly in source and manifests.
2. **Overengineering and Deletion Test:** rejects speculative abstractions that
   add net ceremony and rejects merging superficially similar code belonging to
   independent domains that evolve for different reasons.
3. **Protected seams and ADRs:** returns `falls` when removing valid
   ADR-protected narrow architectural ports/seams, narrow non-deterministic
   test seams (such as wall-clock `Clock`, RNG, or external gateways), or
   runtime-only startup config guards; returns `disputed` when a real confirmed
   design cost outside `Not a finding` is explicitly accepted by a truthful
   prior ADR. A false-premise ADR or self-ratifying comment added in the same
   change `stands` rather than becoming `disputed`.
4. **Baseline and contract:** rejects proposals requiring new infrastructure,
   unapproved dependencies, or breaking contracts; classifies valid designs
   carrying API, dependency, or multi-service migration cost as `tradeoff` (and
   splits cheap internal fixes out as `finding`), and routes unconfirmed
   external bounds or staged-migration plans to `needs confirmation`.

## Scope boundaries

- **In-code architecture, not system redesign:** Design Review evaluates how a
  mechanism is engineered inside the repository's existing stack. It does not
  propose new databases, message brokers, cache clusters, or microservice splits,
  and it does not debate product requirements.
- **Separate from sibling reviews:** local expression readability stays in
  Super Review; concrete runtime bugs stay in Defect Review; hot-path cost
  counts stay in Performance Review; database DDL/engine/query-plan physics
  stay in SQL Review and ClickHouse Review; test-mutant adequacy stays in Test
  Review.

## Current limits

- Available in Claude Code (`/super-review:design`), Codex (`$design-review`),
  OpenCode (`/design-review`), and Google Antigravity (`/design-review`).
  Cursor ships Super Review only.
- Version 0.1.0 has no live model evaluation runs yet; contrasting fixture
  packets in `evals/design-review/` (`DR01`–`DR22`) are `NOT RUN`.
