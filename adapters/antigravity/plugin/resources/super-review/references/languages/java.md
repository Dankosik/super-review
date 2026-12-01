# Java context

**Compatibility and verification roots.** Establish the changed module and
source set's language and API baseline at H from Maven or Gradle files and
inherited parent/root/property/convention/lockfile configs (read as text only;
never execute Maven, Gradle, wrappers, or annotation processors). `--release`
bounds both language and platform APIs; `source`/`target` or the build JDK do
not. Account for preview flags, framework/library versions, annotation
processors, `module-info.java`, and locally available JDK or cached dependency
source (`~/.m2/repository`, `~/.gradle/caches`) when boundary semantics matter.
Missing or dynamic config limits advice rather than licensing guesses.

**Scope.** Review handwritten production `.java` only; exclude generated roots
(`target/generated-sources`, `build/generated`, explicit generated-file headers)
and test source sets (`src/test/java`, `src/testFixtures/java`,
`src/integrationTest/java`, `src/androidTest/java`, or build-declared test
roots). Use build evidence for custom layouts: a name such as `TestFactory.java`
does not by itself prove a test. Search excluded files only for caller evidence;
unavailable callers do not prove an API has no users.

**Craft and judgment.** Apply language idioms only inside your assigned lens.
Read source against direct, idiomatic Java under the module baseline: minimal
accessibility and mutability, objects ready on construction, records or small
final classes for values, enums or sealed types for closed sets, empty
collections over `null`, exceptions carrying causes, and try-with-resources for
owned resources. Note a key exhaustiveness trap: a `switch` expression, or a
Java 21+ enhanced `switch` statement (over a sealed type or using pattern/`null`
labels), gets compile-time exhaustiveness checks without `default`, whereas a
legacy `enum` `switch` statement (even in arrow form) does not. An idiom earns
acceptance only by what it removes; ordinary classes, loops, local mutation,
and direct constructors are often already clearest (records, streams,
`Optional`, `var`, builders, and one-class interfaces are not mandatory
upgrades). Respect
committed Checkstyle, PMD, Error Prone, or SpotBugs configs without recommending
what they deny or auditing violations; never run formatters or linters.

**Preservation.** Check only properties implicated by the proposed change:
- **Collections and maps:** `List.of`/`Set.of`/`Map.of`/`Stream.toList()` differ
  from `Arrays.asList`/`new ArrayList`/`Collectors.toList()` on mutability, null
  rejection, duplicates, and order; `Map.computeIfAbsent` is not a drop-in when
  the mapping function returns `null` or mutates the map; record components and
  unmodifiable wrappers are shallow.
- **Types, nullability, and evaluation:** null vs absence/empty, identity vs
  value equality, overload/override and generic signatures, evaluation timing,
  exception types/causes, and resource or transaction ownership.
- **Framework and binary contracts:** public/protected edits require checking
  reflection, serialization, Lombok-generated members, bean names, ORM
  accessors, proxies, and binding annotations rather than assuming boilerplate
  from literal call search alone. State constraints concretely without claiming
  tested equivalence or performance gains.

Use [language routing](../languages.md) to select Java lenses and owner
profiles. For established Spring mechanisms, also follow
[Spring routing](../spring.md) and its context.
