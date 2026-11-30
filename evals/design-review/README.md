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

## Isolation protocol

- `inputs.json` contains neutral single-case packets (`DR01`..`DR22`) with
  pinned source files, manifests, and ADRs. Supply at most one input object per
  fresh agent run together with the canonical `design-review` contract,
  assigned lens, matching language context, and finding template.
- `cases.json` is evaluator-only: it pairs each positive finding with its
  symmetric retain or calibration control and records grading criteria.
- Status is `NOT RUN`. Mechanical fixture integrity, Rust/Go/TypeScript/Java
  compiler/vet verification, and delivery isolation are checked by
  `tests/design-review.test.ts`; they do not measure model judgment.
