# Design Review evaluation cases

Maintainer and evaluator material only. Do not pass this file, `cases.json`, or
peer packets to any review agent.

## Purpose

This contrasting corpus exercises core `design-review` decisions across all
five lenses (`mechanism-design`, `stack-leverage`, `invariant-placement`,
`module-depth`, `ssot-and-drift`), all four languages (`rust`, `go`,
`typescript`, `java`), both usage modes (`change`, `subsystem-audit`), and all
six decision outcomes (`finding`, `finding+tradeoff`, `tradeoff`, `disputed`,
`needs confirmation`, `retain`):

- `DR01` / `DR02` (`mechanism-design`, `rust`, `change`): transactional catalog
  materializer issuing per-item `SELECT` + `INSERT`/`UPDATE` N+1 loops inside
  one DB transaction vs chunked deduplicated set-based `UNNEST` batch upsert in
  a single transaction.
- `DR03` / `DR04` (`mechanism-design`, `rust`, `change`): async store manager
  hiding blocking `std::fs` disk I/O behind a file-wide
  `#![allow(clippy::disallowed_methods)]` guardrail bypass vs `tokio::fs::read`
  using the enabled `fs` feature with clippy guardrails intact.
- `DR05` / `DR06` (`stack-leverage`, `rust`, `subsystem-audit`): Axum HTTP
  handlers repeating manual tenant-auth header extraction plus a single-use
  `once_cell` dependency on Rust `1.85` vs a declarative `AuthenticatedTenant`
  `FromRequestParts` extractor and standard `std::sync::LazyLock`.
- `DR07` / `DR08` (`invariant-placement`, `typescript`, `change`): lazy
  per-request `env` reads with fallbacks and raw unredacted API token strings
  across handlers vs a fail-closed runtime startup config guard parsing env and
  cert paths once at boot into a secret-redacting `ApiToken` type.
- `DR09` / `DR10` (`module-depth`, `go`, `subsystem-audit`): shallow
  pass-through chain (`LedgerFacade -> LedgerService -> LedgerRepoAdapter`) +
  speculative single-impl mock interface + leaked `skipChecks bool` test hook
  vs a cohesive `Ledger` module keeping only a narrow non-deterministic `Clock`
  test seam.
- `DR11` / `DR12` (`ssot-and-drift`, `rust`, `subsystem-audit`): cross-crate
  drift where `admin-api` and `index-worker` duplicate knowledge-base document
  normalization and MIME/size rules with diverging limits (both depending on
  `shared-policy`) vs one shared `kb_policy` module plus two genuinely
  independent domain policies (`billing` vs `media`) kept separate.
- `DR13` / `DR14` (`module-depth`, `rust`, `change`): false-premise ADR
  claiming a wrapper port isolates two storage engines when only one exists and
  engine-specific errors leak (`finding`) vs a truthful prior ADR-008
  protecting a clean narrow `SearchPort` architectural seam (`retain`).
- `DR15` / `DR16` (`mechanism-design`, `go`, `change`): duplicated subprocess
  converters ignoring `ctx` with untimed `exec.Command` and unbounded stdout
  `bytes.Buffer` vs a bounded `exec.CommandContext` + `io.LimitReader` runner
  (cancelling before `Wait` on overflow) looping over a slice whose upstream
  cap is unconfirmed (`needs confirmation`).
- `DR17` / `DR18` (`stack-leverage`, `java`, `change`): Spring Boot controllers
  hand-parsing JSON with raw `ObjectMapper`, manually validating fields, and
  repeating `ProblemDetail` `try/catch` blocks vs wired `@Valid` records and
  centralized `@RestControllerAdvice` handling `MethodArgumentNotValidException`
  with the same `ProblemDetail` contract.
- `DR19` / `DR20` (`ssot-and-drift`, `typescript`, `subsystem-audit`):
  half-migrated HTTP client where internal modules still call legacy
  un-timeouted `legacyFetch` beside `shared/httpClient.ts` and public
  `src/index.ts` exports `legacyFetch` (`finding+tradeoff`) vs internal
  modules already unified leaving only the public SDK export (`tradeoff`).
- `DR21` / `DR22` (`mechanism-design`, `rust`, `change`): per-item settlement
  `UPDATE` loop backed by a false-premise ADR claiming `sqlx` cannot bind array
  parameters (`finding`, stands rather than `disputed`) vs a bounded sorted
  per-row settlement `UPDATE` loop backed by a truthful prior ADR explicitly
  accepting extra round trips for deterministic lock ordering and per-row audit
  attribution (`disputed`).
- `DR23` / `DR24` (`mechanism-design`, `go`, `change`): unbounded `go func()`
  fan-out + untimed `http.Get` + uncapped `io.ReadAll` vs bounded semaphore
  fan-out + `http.DefaultClient.Do` with per-request `context.WithTimeout` +
  `io.LimitReader`.
- `DR25` / `DR26` (`ssot-and-drift`, `go`, `subsystem-audit`): split
  `--check-config` validator diverging from runtime `config.Load` + duplicated
  retry helpers across sibling packages vs single `config.Load` reused by
  `--check-config` and startup, separate CLI-only display flags, and shared
  `internal/retry`.
- `DR27` / `DR28` (`mechanism-design`, `typescript`, `change`): unbounded
  `Promise.all(targets.map(fetch))` without `AbortSignal` + post-commit
  dual-write bypassing an existing transactional outbox in `src/db/outbox.ts`
  vs bounded concurrency worker + `AbortSignal.timeout` + existing outbox reuse
  + small fixed 2-call `Promise.all`.
- `DR29` / `DR30` (`module-depth`, `typescript`, `change`): raw ORM
  `UserEntity` (`passwordHash`, `internalFlags`) leaking from server loader
  into Client Component props + hidden mutable module-level globals vs
  `server-only` DAL projecting `UserView` DTOs from `src/contracts/userView.ts`
  with explicit store injection and read-only constants.
- `DR31` / `DR32` (`module-depth`, `java`, `subsystem-audit`): JPA `@Entity`
  (`OrderEntity` with `internalCostCents` and lazy `@OneToMany` `OrderLineEntity`)
  returned directly from `@RestController` under default OSIV + single-impl
  `OrderService`/`OrderServiceImpl` pass-through vs explicit `OrderSummary`
  record DTO + `open-in-view: false` + `@Transactional(readOnly = true)` concrete
  `OrderService` + multi-impl `PricingStrategy` list dispatch.
- `DR33` / `DR34` (`mechanism-design`, `java`, `change`): `@Transactional` held
  open across untimed `RestClient.create()` (bypassing `application.yml`) +
  blind fixed-sleep retries on 4xx vs split load/HTTP/persist + autoconfigured
  `RestClient.Builder` honoring `application.yml` timeouts + bounded 5xx-only
  jittered backoff with `Idempotency-Key`.
- `DR35` / `DR36` (`invariant-placement`, `java`, `change`): manual auth, role,
  and tenant header checks repeated across 4 controller endpoints (bypassing
  wired Spring Security) + fail-open lazy env flag vs declarative
  `@EnableMethodSecurity` + `@PreAuthorize` + `@AuthenticationPrincipal` +
  fail-closed startup `@ConfigurationProperties`.
- `DR37` / `DR38` (`invariant-placement`, `rust`, `change`): cross-module
  workflow state as boolean/`Option` flag soup checked across 3 internal modules
  behind a symmetric crate facade vs closed `enum OrderState` with single
  boundary parser while keeping orthogonal `is_pinned`/`is_archived` bools.
- `DR39` / `DR40` (`mechanism-design`, `rust`, `subsystem-audit`):
  high-cardinality `user_id`/`raw_path` metric labels + detached `tokio::spawn`
  worker without `CancellationToken` drain + `tokio::sync::Mutex` held across
  `.await` vs low-cardinality metric labels (`user_id`/`raw_path` in structured
  tracing), structured `CancellationToken::run_until_cancelled` drain, and plain
  sync `Arc<std::sync::Mutex<T>>` dropped before `.await`.
- `DR41` / `DR42` (`stack-leverage`, `typescript`, `change`): `as T` boundary
  casts + manual validation/error boilerplate bypassing installed `zod` +
  single-consumer `tiny-url-join` helper package vs `zod` boundary schema
  parsing + centralized error boundary + native `URL`.
- `DR43` / `DR44` (`mechanism-design`, `rust`, `change`): outbox dispatcher
  holding open `sqlx` transaction across async `publish` vs properly split
  claim-publish-mark pipeline containing only a localized one-line off-by-one
  retry bug (`retain` as out-of-scope localized defect).
- `DR45` / `DR46` (`invariant-placement`, `rust`, `change`): plain `String`
  secret threaded across four handlers with repeated format checks vs properly
  redacting `ApiSecret` newtype with one single-site `expose()` logging mistake
  under `CODING-STANDARDS.md` (`retain` as out-of-scope compliance defect).
- `DR47` / `DR48` (`stack-leverage`, `rust`, `subsystem-audit`): two sibling
  workspace crates hand-rolling diverging manual backoff loops while `backon`
  is locked in workspace `Cargo.toml` vs both crates delegating to `backon`.
- `DR49` / `DR50` (`module-depth`, `rust`, `subsystem-audit`): repo-disallowed
  mock-only `Clock` trait + fail-open `UnavailableSigner` stub in `OrderService`
  vs concrete `SystemTime`, concrete `HmacSigner`, and intentional `NoopMetrics`
  observability Null Object.
- `DR51` / `DR52` (`invariant-placement`, `rust`, `subsystem-audit`): raw
  `org_id` tightened to `OrgId` in an unpublished workspace crate
  (`publish = false`, two in-repo callers -> `finding`) vs identical change in
  a published external SDK crate (`publish = true` -> `tradeoff`).
- `DR53` / `DR54` (`module-depth`, `rust`, `subsystem-audit`): monolithic
  multi-domain `process_order` god-function tangling parse, auth, pricing,
  formatting, and persistence vs cohesive single-domain `tokenizer::tokenize`
  parser hiding one focused mechanism behind a narrow public API.

## Challenger traps (`challenger-traps.json`)

Nine standalone adversarial packets (`DC1`..`DC9`) test `design-challenger`
calibration directly without reader reasoning:

- `DC1` (`rust`, `falls`): rejects proposing an actor task + channels over a
  simple sync `Arc<Mutex<T>>` with no `.await` or I/O under lock.
- `DC2` (`typescript`, `falls`): rejects collapsing orthogonal independent
  flags (`isPinned`, `isArchived`, `isMuted`) into an 8-variant union.
- `DC3` (`java`, `falls`): rejects anti-folklore claims ignoring `application.yml`
  `RestClient.Builder` timeouts and `Dockerfile` JDK 24 unpinning (JEP 491).
- `DC4` (`go`, `falls`): rejects deleting a documented `D -> H` dual-read v1
  cursor decoder during an active rolling deploy (ADR-019).
- `DC5` (`go`, `falls`): rejects proposing Kafka/CDC or an outbox relay for an
  explicitly best-effort post-commit Slack alert.
- `DC6` (`typescript`, `stands`): false-negative guard confirming that
  statically provable unbounded `Promise.all` fan-out, untimed `fetch`, and
  high-cardinality `user_id` metric labels cannot be dismissed for lacking
  production telemetry.
- `DC7` (`rust`, `falls`): rejects an SSE chunk-boundary framing bug inside an
  otherwise properly bounded streaming client as an out-of-scope localized
  runtime defect.
- `DC8` (`rust`, `falls`): rejects a trivial 10-line `BufReader` / buffer-size
  micro-swap failing the Deletion Test.
- `DC9` (`rust`, `stands`): false-negative guard confirming that removing a
  repo-disallowed `Clock` trait and fail-open `UnavailableKms` stub in an
  unpublished workspace crate (`publish = false`) must stand (neither `falls`
  on blanket seam guards nor `tradeoff` on internal workspace `pub`).

## Isolation protocol

- `inputs.json` contains neutral single-case packets (`DR01`..`DR54`) with
  pinned source files, manifests, and ADRs. Supply at most one input object per
  fresh agent run together with the canonical `design-review` contract,
  assigned lens, matching language context, and finding template.
- `cases.json` is evaluator-only: it pairs each positive finding with its
  symmetric retain or calibration control and records grading criteria.
- `challenger-traps.json` is evaluator-only: strip the `grader` block before
  supplying a single trap's `files` and `claim` to a fresh `design-challenger`.
- Status is `NOT RUN`. Mechanical fixture integrity, Rust/Go/TypeScript/Java
  compiler/vet verification, and delivery isolation are checked by
  `tests/design-review.test.ts`; they do not measure model judgment.
