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
version catalog, `build.gradle*`) resolves, never memory. Inspect on-disk
dependency sources (`~/.m2/repository`, `~/.gradle/caches`), `application.yml`/
`properties`, deployment runtime JDK (`Dockerfile`/CI), and local JDK sources
when present without running builds or downloads. Mark only absent dependency
internals `unproven`, never code-visible structural, bypass, or drift flaws.

## Questions to settle before claiming

- **Transactional scope and outbound client timeouts**: do `@Transactional`
  methods loop per item issuing queries or stay open across outbound HTTP or
  subprocess calls? Do HTTP clients (`RestClient`, `WebClient`) omit timeouts
  or retry budgets? Always check `application.yml` and client bean factories
  before claiming timeouts are missing.
- **Persistence-to-wire entity leakage**: do `@RestController` endpoints return
  raw JPA `@Entity` objects directly (especially under default
  `spring.jpa.open-in-view=true` in `application.yml`), exposing internal
  columns or lazy-loading session coupling instead of explicit DTO/record views?
- **Framework leverage and auth boundaries**: do controllers hand-parse JSON,
  duplicate validation or error `try/catch` boilerplate, or repeat manual auth,
  role, or tenant checks instead of using wired framework validation, exception
  advice, or Spring Security?
- **Virtual-thread pinning and reactive blocking**: when virtual threads are
  enabled, does `synchronized` wrap blocking I/O on a target runtime JDK that
  still pins carriers (verify the runtime JDK in `Dockerfile`, CI, or config,
  not only `--release`)? Do blocking calls run on reactive event loops?
- **Invariants, fail-open defaults, and enterprise ceremony**: do raw strings,
  fail-open missing-property defaults, single-impl `FooService`/`FooServiceImpl`
  pairs, pass-through delegates, test-only flags, or class-wide
  `@SuppressWarnings` directives hide invariants or fail the Deletion Test?
- **Multi-module SSOT and drift**: do sibling services or Maven/Gradle modules
  duplicate shared policy checks, HTTP/retry wrappers, or split config
  validators instead of sharing an existing internal core module?

## Java boundaries

- **Finding**: compiles on the project's declared Java release and wired
  framework/BOM dependencies, passes the Deletion Test, and keeps public APIs,
  HTTP contracts, and transaction boundaries intact.
- **Tradeoff**: adds a new starter or third-party dependency, alters public API
  or serialized payload contracts, or requires coordinated multi-service rollout.

## Not a finding in Java

Auto-configured `RestClient.Builder` beans without inline Java timeouts when
matching Boot 3.4+ (`spring.http.client.*` or 4.0 `spring.http.clients.*`)
timeouts are set in `application.yml`/`properties` and not overwritten by
`.requestFactory(...)`. `synchronized` around I/O on virtual threads when the
verified target runtime JDK supports virtual-thread unpinning (JEP 491); route
unclear runtime JDKs to `needs confirmation`. Missing explicit
`open-in-view: false` when services/repositories project explicit DTOs/records
inside `@Transactional` so no managed `@Entity` reaches controllers.
Proxy/SPI/ADR interfaces, narrow `Clock` or gateway test seams, separate wire
DTOs, and runtime-only startup guards.
