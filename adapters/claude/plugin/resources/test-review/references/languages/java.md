# Java context

Go, TypeScript, Rust and Java have language contexts in this review. Tests in
another language are listed as excluded.

## Where tests live

- Maven/Gradle `src/test/java`: JUnit 5 (`@Test`, `@ParameterizedTest`,
  `@Nested`), JUnit 4, TestNG, Spring slice/integration tests (`@WebMvcTest`,
  `@DataJpaTest`, `@SpringBootTest`), and Testcontainers suites.
- Skipped or unexecuted tests: `@Disabled` / `@Ignore`, `Assumptions.assumeTrue`
  that always skips in CI, `@Tag` groups excluded by Surefire/Failsafe/Gradle,
  `*IT.java` classes when only Surefire (`*Test`) runs, and Surefire
  `rerunFailingTestsCount` / Gradle test-retry plugins hiding flakes.

## Choosing a mutant

Java's compiler enforces checked exceptions, method signatures, sealed switch
exhaustiveness, and `final` assignment: a mutant that fails `javac` proves
nothing about the tests.

Java-specific mistakes worth probing (beyond generic classes in `questions/`):

- `BigDecimal.equals` in place of `compareTo == 0`, `==` on boxed primitives,
  or `int` overflow before widening to `long`.
- Breaking Spring proxy or rollback semantics: self-invoking `@Transactional`/
  `@Async` on `this`, or throwing a checked exception without `rollbackFor`.
- Swapping lazy `Optional.orElseGet` for eager `orElse` with side effects, or
  dropping nested `@Valid` on a request parameter or collection element.

## Writing a witness

Write the witness in the module's existing JUnit/AssertJ/MockMvc/Testcontainers
idiom. Inject `java.time.Clock` rather than calling `Thread.sleep`; synchronize
concurrent work with `CountDownLatch`, `CompletableFuture`, or bounded
Awaitility predicates over observable state. In `@DataJpaTest`/`@Transactional`
tests, flush and clear the `EntityManager` (`flush()` + `clear()`) when pinning
persistence mappings so assertions read the database rather than the first-level
cache. Assert observable responses, persisted state, or thrown causes rather
than `Mockito.verify` choreography on internal collaborators.

## Reading a test for stability

`@Transactional` tests that never `flush()` (hiding SQL constraint violations),
`@Transactional` on `@SpringBootTest` (`RANDOM_PORT` or `DEFINED_PORT`) tests
(server requests run in separate threads and transactions, so commits never
roll back and leak across tests), shared mutable state across cached
`@SpringBootTest` contexts or uncleaned DB tables/Testcontainers,
`HashMap`/`HashSet` iteration order asserted as a list, `LocalDateTime.now()`
or default JVM timezone, `Thread.sleep` races, and fixed server ports
(`DEFINED_PORT` instead of `RANDOM_PORT`) produce flaky or false-green tests.

## Dependencies

The version in use is resolved by Maven (`pom.xml`) or Gradle
(`gradle.lockfile`, version catalog, `build.gradle*`). Read dependency sources
already on disk (`~/.m2/repository`, `~/.gradle/caches`) without running builds
or downloads; when absent, record the assumption.

## Not a finding in Java

Generated boilerplate (`record` accessors, Lombok getters) nobody promised
custom behavior on. AssertJ vs JUnit assertion-library style preferences.
