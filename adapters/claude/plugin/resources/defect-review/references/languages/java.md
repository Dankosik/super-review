# Java context

Go, TypeScript, Rust and Java have language contexts in this review. Source in
another language is listed as excluded, not reviewed by analogy.

## Where Java code says what it does

Javadoc (`@throws`, `@return`, nullability notes), nullness and validation
annotations (`@Nullable`, `@NonNull`, `@NotNull`, `@Valid`), sealed hierarchies
and enums, checked and documented unchecked exceptions, framework transaction
and mapping annotations, SQL migrations, and units in method, field, or config
property names (`Duration`, `*Millis`, `*Seconds`).

## Verify in source

The version in use is what Maven (`pom.xml` / lockfile) or Gradle
(`gradle.lockfile`, version catalog, `build.gradle*`) resolves, never memory.
Inspect on-disk dependency sources (`~/.m2/repository`, `~/.gradle/caches`),
`application.yml`/`properties`, and local JDK sources without running builds or
downloads. When absent on disk, mark only that step `unproven` and name the
artifact, version, and unresolved question.

## Questions to settle before claiming

- **Proxy and transaction boundaries**: does an internal `this` call bypass an
  AOP proxy (`@Transactional`, `@Async`, `@Cacheable`, security), or does a
  checked exception or swallowed failure leave a transaction committed against
  its rollback rules? Verify proxy mode and defaults in the locked framework
  source and config.
- **Nulls, collections, and resource streams**: can `null`, duplicate keys, or
  mutation reach an unmodifiable or fixed-size collection, or does an I/O-backed
  stream (`Files.lines`, `Files.walk`) leak OS descriptors without
  try-with-resources?
- **Identity, equality, and numeric overflow**: does `==` compare boxed
  primitives, does `BigDecimal.equals` reject equal values with different
  scales, do mutable or unassigned entity keys break `Set`/`Map` membership, or
  does `int` arithmetic overflow before widening to `long`?
- **Async failures and interrupts**: does dropping a submitted `Future` or
  throwing from a `void` async method lose the failure, or does catching
  `InterruptedException` clear the interrupt flag without restoring it?
- **Shared mutable state and JMM visibility**: are fields or stop flags shared
  across threads without `volatile` or happens-before synchronization, or do
  singleton beans (`@Service`/`@Component`) or concurrent paths share
  non-thread-safe collections/objects (`HashMap`, `SimpleDateFormat`) or
  non-atomic compound operations?
- **Validation and eager fallbacks**: does an eager fallback (`Optional.orElse`)
  trigger side effects when a value is present, or does bean validation omit
  nested `@Valid`, misplace `BindingResult`, or mismatch validation groups?

## Not a bug in Java

Style or pattern preferences. Missing null checks on `private` methods whose
in-scope callers already establish non-null inputs. Using checked vs unchecked
exceptions where callers handle them as documented.
