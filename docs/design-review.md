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
| `mechanism-design` | End-to-end technical design of a mechanism or pipeline: set-based batch I/O vs per-item N+1 loops inside transactions, bounded concurrency vs unbounded fan-out, timed/cancelled outbound I/O and subprocesses, streaming with size/decompression/depth caps, blocking isolation, existing-outbox reuse, bounded retries, atomic state files, low-cardinality metrics, and shutdown drain. |
| `stack-leverage` | Native use of connected frameworks, drivers, runtimes, and libraries already in the lockfile (typed request extractors, boundary schema validation, middleware, centralized error mapping, batching, pooling) vs imperative boilerplate, single-consumer dependencies or proc-macros, and feature bloat. |
| `invariant-placement` | Enforcing security, tenant, domain, cross-module workflow state, secret-redaction, fail-closed startup config, and persistence invariants at the strongest enforceable layer (types, closed sum types, extractors/middleware, constructors, DB constraints) instead of scattered runtime checks or flag soup. |
| `module-depth` | Deep modules hiding real complexity vs shallow pass-through wrapper chains or 1:1 internal DTO mirrors failing the Deletion Test, ORM-to-wire entity leakage, speculative single-impl mock traits, leaked test hooks (`override_*`/setters/flags), hidden mutable global state, monolithic multi-domain files, and crate/file-wide lint disables. |
| `ssot-and-drift` | Cross-module and cross-service single source of truth: diverging copies of shared rules, duplicated sandboxes or retry mechanisms, split `--check-config` vs runtime config validators, incomplete half-migrations without documented compatibility boundaries, and drifting shadow constants across sibling crates or packages. |

For a small `change` (~300 changed lines or fewer in one package or module),
related lenses are paired while keeping cross-module SSOT search isolated:
`mechanism-design` + `stack-leverage`, `invariant-placement` + `module-depth`,
and `ssot-and-drift` solo (at most three readers). Larger PRs, small changes
spanning multiple packages/services or modifying workspace manifests, lint
configs, ADRs, or shared packages, and all `subsystem-audit` runs dispatch all
five lenses solo. In `subsystem-audit`, the orchestrator builds a factual
Workspace Mechanism & Dependency Index first and keeps `ssot-and-drift` grouped
across sibling services and shared packages rather than isolated single-service
silos.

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
   test seams (such as wall-clock `Clock`, RNG, or external gateways; not broad
   repository mock interfaces), runtime-only startup config guards, prod Null
   Objects, or read-only globals; returns `disputed` when a real confirmed
   design cost outside `Not a finding` is explicitly accepted by a truthful
   prior ADR. A false-premise ADR, bare `// TODO` comment, or self-ratifying
   comment added in the same change `stands` rather than becoming `disputed`.
4. **Baseline and contract:** rejects proposals requiring new infrastructure
   (such as a new broker or CDC service), unapproved dependencies, or breaking
   contracts (including rolling-deploy `D -> H` tolerant-reader state);
   classifies valid designs carrying API, dependency, new-outbox, or
   multi-service migration cost as `tradeoff` (preserving cheap internal
   `finding` splits), and routes unconfirmed external bounds, target runtime
   JDKs, external YAML/Helm limits, downstream idempotency, or staged-migration
   plans to `needs confirmation`.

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
- Version 0.3.0 has no live model evaluation runs yet; contrasting fixture
  packets in `evals/design-review/` (`DR01`–`DR54`) and challenger traps
  (`DC1`–`DC9` in `evals/design-review/challenger-traps.json`) are `NOT RUN`.
