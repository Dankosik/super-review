# Java context

Go, TypeScript, Rust, and Java have language contexts in this review. Source in
another language is listed as excluded, not reviewed by analogy.

## Where Java code states its design

`pom.xml` or `build.gradle*` (Java `--release`/`sourceCompatibility`, BOMs,
framework starters, multi-module dependency graphs), `application.yml`/
`properties`, static-analysis configs (Checkstyle, SpotBugs, ErrorProne), ADRs
under `docs/`, and package/module boundaries (`module-info.java` where present).

## Verify in source

The version in use is what Maven (`pom.xml`) or Gradle (`gradle.lockfile`,
version catalog, `build.gradle*`) resolves, never memory. Inspect dependency
sources already on disk (`~/.m2/repository`, `~/.gradle/caches`) and local JDK
sources when present.

Verify both the current mechanism and that the sounder design compiles on the
declared Java release and locked framework/BOM baseline. Do not run builds or
download artifacts. When needed dependency internals are absent on disk, mark
only that step as `unproven`, without marking code-visible structural, bypass,
or drift flaws unproven for absent caches.

## Questions to settle before claiming

- **Transactional and concurrency mechanisms**: do transactional services loop
  per item issuing queries or hold `@Transactional` scopes open across outbound
  HTTP or subprocess calls? Do blocking calls run on non-blocking reactive event
  loops, or do external process runners omit timeouts and stream bounds?
- **Framework stack leverage**: do controllers hand-parse JSON, duplicate
  request validation, or repeat `try/catch` HTTP error mapping in every endpoint
  when the wired framework already provides declarative validation, interceptors,
  or centralized exception advice?
- **Invariant placement and domain types**: do anemic mutable DTOs or raw
  strings carry domain invariants and secrets across layers with scattered
  checks instead of validated value objects/records, closed sealed hierarchies,
  or startup-validated typed configuration?
- **Module depth and enterprise ceremony**: do `FooService` + `FooServiceImpl`
  pairs with one implementation, pass-through delegates, or test-only flags fail
  the Deletion Test? Do class-wide `@SuppressWarnings` directives mask real
  resource, type, or concurrency hazards?
- **Multi-module SSOT and drift**: do sibling services or Gradle/Maven modules
  duplicate shared policy checks, HTTP/retry wrappers, or half-migrated legacy
  clients instead of sharing an existing internal core module?

## Java boundaries

- **Finding**: compiles on the project's declared Java release and wired
  framework/BOM dependencies, passes the Deletion Test, and keeps public APIs,
  HTTP contracts, and transaction boundaries intact.
- **Tradeoff**: adds a new starter or third-party dependency, alters public API
  or serialized payload contracts, or requires coordinated multi-service rollout.

## Not a finding in Java

Interfaces required by framework proxies, SPI boundaries, or documented ADRs.
Narrow testability seams for wall-clock time (`Clock`) or external gateways.
Separate request/response DTOs keeping web wire contracts decoupled from
persistence entities. Runtime-only startup guards verifying required properties
or external resources at boot.
