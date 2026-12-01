# Super Review Authoring References

Maintainer-only primary documentation links used when authoring or auditing
Super Review's language, framework, and library guidance. This file is not
packaged into installed skills or loaded at review runtime: during a review,
specialists verify APIs and contracts from the reviewed repository's lockfiles,
manifests, and locally cached stdlib or dependency source.

## Go

- [Go Code Review Comments](https://go.dev/wiki/CodeReviewComments)
- [Google Go Style Guide](https://google.github.io/styleguide/go/guide)
- [Go Modules Reference (`go` directive)](https://go.dev/ref/mod#go-mod-file-go)
- [Effective Go](https://go.dev/doc/effective_go)

## Java and Spring

### Java

- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)
- [`javac` Options (`--release`)](https://docs.oracle.com/en/java/javase/25/docs/specs/man/javac.html)
- [Maven Compiler Plugin: `--release`](https://maven.apache.org/plugins/maven-compiler-plugin/examples/set-compiler-release.html)
- [Gradle Toolchains](https://docs.gradle.org/current/userguide/toolchains.html)

### Spring Boot, Framework, Data, and Jakarta Persistence

- [Spring Boot Dependency Coordinates](https://docs.spring.io/spring-boot/3.5/appendix/dependency-versions/coordinates.html)
- [Spring Boot 3.0 Migration Guide](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Migration-Guide)
- [Externalized Configuration](https://docs.spring.io/spring-boot/reference/features/external-config.html)
- [Developing Auto-Configuration](https://docs.spring.io/spring-boot/reference/features/developing-auto-configuration.html)
- [Spring Boot JSON Integration](https://docs.spring.io/spring-boot/reference/features/json.html)
- [Java Configuration Modes (`@Configuration` / lite)](https://docs.spring.io/spring-framework/reference/core/beans/java/basic-concepts.html)
- [Autowiring Qualifiers](https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/autowired-qualifiers.html)
- [Primary and Fallback Bean Selection](https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/autowired-primary.html)
- [Bean Scopes](https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html)
- [Bean Lifecycle](https://docs.spring.io/spring-framework/reference/core/beans/factory-nature.html)
- [AOP Proxying Semantics](https://docs.spring.io/spring-framework/reference/core/aop/proxying.html)
- [Declarative Transaction Annotations](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html)
- [Programmatic Transaction Management](https://docs.spring.io/spring-framework/reference/data-access/transaction/programmatic.html)
- [`@Transactional` Javadoc](https://docs.spring.io/spring-framework/docs/current/javadoc-api/org/springframework/transaction/annotation/Transactional.html)
- [Spring Data JPA Transactions](https://docs.spring.io/spring-data/jpa/reference/jpa/transactions.html)
- [Spring Data JPA Projections](https://docs.spring.io/spring-data/jpa/reference/repositories/projections.html)
- [Jakarta Persistence 3.2 Specification](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2)
- [Hibernate ORM 6.6 Guide](https://docs.hibernate.org/orm/6.6/introduction/html_single/)
- [Spring MVC Request Mappings](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-requestmapping.html)
- [Spring MVC Validation](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-validation.html)
- [Spring MVC REST Exceptions](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-ann-rest-exceptions.html)
- [Spring WebFlux Validation](https://docs.spring.io/spring-framework/reference/web/webflux/controller/ann-validation.html)
- [Spring WebFlux Functional Endpoints](https://docs.spring.io/spring-framework/reference/web/webflux-functional.html)
- [Spring WebFlux REST Exceptions](https://docs.spring.io/spring-framework/reference/web/webflux/ann-rest-exceptions.html)

## TypeScript and Frontend

### TypeScript

- [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html)
- [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html)
- [Modules Reference](https://www.typescriptlang.org/docs/handbook/modules/reference.html)
- [Declaration Files: Do's and Don'ts](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)

### React

- [Using TypeScript with React](https://react.dev/learn/typescript)
- [Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure)
- [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)
- [Extracting State Logic into a Reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer)
- [Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
- [Lifecycle of Reactive Effects](https://react.dev/learn/lifecycle-of-reactive-effects)
- [Passing Props to a Component](https://react.dev/learn/passing-props-to-a-component)
- [React Compiler Introduction](https://react.dev/learn/react-compiler/introduction)
- [React 19 Release Notes](https://react.dev/blog/2024/12/05/react-19)
- [React 19.3 RSC Context](https://react.dev/blog/2026/09/09/react-19-3)
- [`useActionState`](https://react.dev/reference/react/useActionState)
- [`useOptimistic`](https://react.dev/reference/react/useOptimistic)
- [`useEffectEvent`](https://react.dev/reference/react/useEffectEvent)
- [`cloneElement` Alternatives](https://react.dev/reference/react/cloneElement)
- [`Suspense`](https://react.dev/reference/react/Suspense)
- [Browser-Only Rendering](https://react.dev/reference/react-dom/browser)

### Next.js

- [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Project Structure](https://nextjs.org/docs/app/getting-started/project-structure)
- [Upgrading to Next.js 16](https://nextjs.org/docs/app/guides/upgrading/version-16)
- [Route-Aware TypeScript Helpers](https://nextjs.org/docs/app/api-reference/config/typescript)
- [Fetching Data](https://nextjs.org/docs/app/getting-started/fetching-data)
- [Cache Components](https://nextjs.org/docs/app/getting-started/cache-components)
- [`cacheComponents` and Activity Navigation](https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents)
- [Mutating Data](https://nextjs.org/docs/app/getting-started/mutating-data)
- [Revalidating](https://nextjs.org/docs/app/getting-started/revalidating)
- [Loading UI](https://nextjs.org/docs/app/api-reference/file-conventions/loading)
- [Error Handling](https://nextjs.org/docs/app/getting-started/error-handling)
- [`catchError`](https://nextjs.org/docs/app/api-reference/functions/catchError)

### Tailwind CSS and shadcn/ui

- [Styling with Utility Classes](https://tailwindcss.com/docs/styling-with-utility-classes)
- [Theme Variables](https://tailwindcss.com/docs/theme)
- [Detecting Classes in Source Files](https://tailwindcss.com/docs/detecting-classes-in-source-files)
- [Adding Custom Styles](https://tailwindcss.com/docs/adding-custom-styles)
- [Hover, Focus, and Other States](https://tailwindcss.com/docs/hover-focus-and-other-states)
- [Responsive Design and Container Queries](https://tailwindcss.com/docs/responsive-design)
- [Tailwind CSS Upgrade Guide (v3/v4)](https://tailwindcss.com/docs/upgrade-guide)
- [shadcn/ui Open Code and Composition](https://ui.shadcn.com/docs)
- [shadcn/ui `components.json`](https://ui.shadcn.com/docs/components-json)
- [shadcn/ui Semantic Theming](https://ui.shadcn.com/docs/theming)
- [shadcn/ui React Aria Base](https://ui.shadcn.com/docs/changelog/2026-07-react-aria)
- [Radix UI Composition](https://www.radix-ui.com/primitives/docs/guides/composition)
- [Base UI Composition](https://base-ui.com/react/handbook/composition)
- [React Aria Styling Contracts](https://react-aria.adobe.com/styling)

## Rust Lenses and Crates

### Rust Language and Standard Library

- [Associated Types](https://doc.rust-lang.org/book/ch20-02-advanced-traits.html)
- [`Clone` Derivation](https://doc.rust-lang.org/std/clone/trait.Clone.html)
- [`dyn` Compatibility](https://doc.rust-lang.org/reference/items/traits.html#dyn-compatibility)
- [`From` Conversion Semantics](https://doc.rust-lang.org/std/convert/trait.From.html#when-to-implement-from)
- [`Borrow`](https://doc.rust-lang.org/std/borrow/trait.Borrow.html)
- [`Deref`](https://doc.rust-lang.org/std/ops/trait.Deref.html)
- [Rust API Guidelines: Builders](https://rust-lang.github.io/api-guidelines/type-safety.html#builders-enable-construction-of-complex-values-c-builder)
- [Lifetime Elision](https://doc.rust-lang.org/reference/lifetime-elision.html)
- [Edition 2024 RPIT Lifetime Capture](https://doc.rust-lang.org/edition-guide/rust-2024/rpit-lifetime-capture.html)
- [`Option`](https://doc.rust-lang.org/std/option/enum.Option.html)
- [`Iterator`](https://doc.rust-lang.org/std/iter/trait.Iterator.html)
- [`std::error::Error`](https://doc.rust-lang.org/std/error/trait.Error.html)

### Tokio

- [`JoinSet`](https://docs.rs/tokio/latest/tokio/task/struct.JoinSet.html)
- [`JoinHandle`](https://docs.rs/tokio/latest/tokio/task/struct.JoinHandle.html)
- [`TaskTracker`](https://docs.rs/tokio-util/latest/tokio_util/task/task_tracker/struct.TaskTracker.html)
- [Tokio Graceful Shutdown](https://tokio.rs/tokio/topics/shutdown)
- [`tokio::select!`](https://docs.rs/tokio/latest/tokio/macro.select.html)

### Serde

- [Container Attributes](https://serde.rs/container-attrs.html)
- [Field Attributes](https://serde.rs/field-attrs.html)
- [Enum Representations](https://serde.rs/enum-representations.html)
- [Deserializer Lifetimes](https://serde.rs/lifetimes.html)
- [Feature Flags](https://serde.rs/feature-flags.html)

### clap

- [Derive Reference](https://docs.rs/clap/latest/clap/_derive/index.html)
- [Derive Tutorial](https://docs.rs/clap/latest/clap/_derive/_tutorial/index.html)
- [`Parser`](https://docs.rs/clap/latest/clap/trait.Parser.html)
- [`Arg`](https://docs.rs/clap/latest/clap/struct.Arg.html)

### Axum

- [Extractors](https://docs.rs/axum/latest/axum/extract/index.html)
- [`State`](https://docs.rs/axum/latest/axum/extract/struct.State.html)
- [Responses](https://docs.rs/axum/latest/axum/response/index.html)
- [Error Handling](https://docs.rs/axum/latest/axum/error_handling/index.html)
- [`Handler`](https://docs.rs/axum/latest/axum/handler/trait.Handler.html)

### SQLx

- [`Executor`](https://docs.rs/sqlx/latest/sqlx/trait.Executor.html)
- [`Acquire`](https://docs.rs/sqlx/latest/sqlx/trait.Acquire.html)
- [`FromRow`](https://docs.rs/sqlx/latest/sqlx/trait.FromRow.html)
- [`DatabaseError`](https://docs.rs/sqlx/latest/sqlx/error/trait.DatabaseError.html)

### thiserror and anyhow

- [`thiserror`](https://docs.rs/thiserror/latest/thiserror/)
- [`anyhow`](https://docs.rs/anyhow/latest/anyhow/)
- [`anyhow::Context`](https://docs.rs/anyhow/latest/anyhow/trait.Context.html)

### tracing

- [`#[instrument]`](https://docs.rs/tracing/latest/tracing/attr.instrument.html)
- [Spans in Asynchronous Code](https://docs.rs/tracing/latest/tracing/span/struct.Span.html#in-asynchronous-code)
- [Recording Fields](https://docs.rs/tracing/latest/tracing/index.html#recording-fields)
- [`Instrument`](https://docs.rs/tracing/latest/tracing/trait.Instrument.html)
