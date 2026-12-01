# Spring routing

Extend [language routing](languages.md) for Spring mechanisms established in
included Java source. A Boot parent, starter, bean annotation, or repository
name alone does not establish every Spring module: inspect the owning module's
configuration, declarations, imports, and actual uses.

Record the area's baseline with [Spring context](spring/context.md) alongside
[Java context](languages/java.md), and select profiles under
[aspect selection](aspects.md). Clean Spring code completes selected questions
with zero candidates.

| Profile | Owner | Signal in included source, not a finding |
| --- | --- | --- |
| [spring-bean-wiring](profiles/java/spring-bean-wiring.md) | abstractions | Bean construction/selection, configuration binding, registration conditions or a custom factory/registry for container-managed collaborators. |
| [spring-application-operations](profiles/java/spring-application-operations.md) | function-cohesion | HTTP/application/persistence orchestration, meaningful computation interleaved with effects, or extraction across an advised operation. |
| [spring-http-contracts](profiles/java/spring-http-contracts.md) | api-clarity | Established MVC or WebFlux handler inputs/results, binding/validation, mapping, functional routing or manual HTTP dispatch. |
| [spring-http-errors](profiles/java/spring-http-errors.md) | control-flow | Web failure translation, handler/advice selection, repeated response construction or a custom error dispatcher. An ordinary catch alone is insufficient. |
| [spring-managed-lifecycle](profiles/java/spring-managed-lifecycle.md) | data-flow | Scoped/provider dependencies, bean startup/shutdown, managed persistence state, lazy materialization or a reactive operation's lifetime. |
| [spring-value-shapes](profiles/java/spring-value-shapes.md) | representation | Configuration values, request/result shapes, entities, embeddables, IDs or projections whose representation participates in a Spring boundary. |

## Stack-specific boundaries

Selection, owner attachment, `java.*` rule inheritance, team-rule scoping
(`Language: Java`), signal-back, and coverage follow
[aspect selection](aspects.md); pass Java context, Spring context, one lens, and
only that owner's selected profiles to each specialist.

- **Established mechanisms only:** container-only code does not select HTTP or
  JPA profiles; a `WebClient` consumer does not prove a WebFlux server (resolve
  MVC vs WebFlux from server config and APIs); functional handlers are framework
  mechanisms, not custom infrastructure; JPA guidance applies only to JPA (not
  Spring Data JDBC, R2DBC, or MongoDB); and Spring without Boot does not inherit
  Boot auto-configuration or binding. Unknown config is a scoped gap.
- **Exclusions:** Java production source remains the target (Kotlin, XML, YAML,
  SQL, and build files supply context only). Never execute builds, resolve
  dependencies, or prescribe upgrades, ORM changes, reactive migrations, or
  Spring Modulith mandates.
