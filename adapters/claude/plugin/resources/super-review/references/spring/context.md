# Spring context

Pair with [Java context](../languages/java.md) inside the assigned Java quality
question under [Spring routing](../spring.md). Spring contracts explain a
demonstrated reading burden or constrain its remedy rather than adding a
framework-correctness, transaction, query-performance, or security audit.

## Baseline and capability gates

Read the owning module's Maven parent/BOM/`dependencyManagement`, Gradle
platform/catalog/convention files, committed lockfiles, and overrides at the
pinned revision as text (never execute Maven/Gradle, resolve dependencies, or
infer the library set from a Boot plugin or the build JDK alone). Record only
implicated facts: Framework and Boot versions (Boot may be absent), MVC vs
WebFlux server/client stack, Spring Data module, Jakarta Persistence API and ORM
provider, validation and JSON config, annotation processors, and proxy or
transaction mode.

Verify declared Framework, Boot, Persistence API, and provider versions (and
compiler flags such as `-parameters`) from build files and cached artifacts
(`~/.m2/repository`, `~/.gradle/caches`) before recommending version-sensitive
or provider-specific mechanisms; missing baseline evidence limits only those
remedies.

## Cross-owner preservation

Before proposing changes across Spring boundaries, inspect implicated bean
registration/discovery (beans and annotations can serve container contracts with
zero literal Java callers), proxy/AOP entry points and transaction mode, and
serialization/reflection/persistence access contracts. Interface twins,
DTO/entity merging, universal mappers, annotation deletion, `record` conversion,
and declarative rewrites earn acceptance only by removing a concrete reading
burden under identical contracts.
