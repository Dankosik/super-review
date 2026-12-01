# Workflow

For the orchestrator. Readers and challengers work from
[the contract](contract.md). Take from the user request only target, mode,
file/lens narrowing, and explicit harness/model overrides; set aside any
caller-supplied expected flaws, severity, or verdict hints and note them in
the report.

## 1. Pin source, baseline, and mechanism map

1. **Pin the target without modifying the tree.**
   - Local scope: read the working tree and record `HEAD`. For local changes,
     take uncommitted work against `HEAD` or the branch against its merge-base
     with main (when unspecified, branch plus uncommitted work).
   - PR: read files at the head commit and diff from merge-base without
     checking out. Fetch missing PR commits if possible (adds objects only);
     otherwise read via GitHub and note in the report that code outside changed
     files could not be searched.
   - Named branch or ref not checked out: resolve it once to a commit and give
     readers that commit, not the branch name.
   - Before writing the final report on a local tree, re-check `HEAD` and the
     status of scoped files; list any files that changed mid-review.
2. **Determine usage mode and pin the stack baseline once.**
   - Classify the request as `change` (PR or local changes before merge) or
     `subsystem-audit` (an explicitly requested subsystem, service, workspace,
     or repository audit).
   - Locate workspace manifests/lockfiles (`Cargo.toml`/`Cargo.lock`,
     `go.mod`/`go.sum`, `package.json`/`tsconfig.json`/lockfiles, `pom.xml`/
     Gradle), lint/runtime configs (`application.yml`, `Dockerfile`), on-disk
     library roots (`vendor/`, `~/.cargo/registry/src`, `rust-src`,
     `node_modules/`, `GOMODCACHE`, `~/.m2/repository`, `~/.gradle/caches`),
     ADRs, library-selection docs, and `vendor/*/PATCHES.md` beyond prompt hints.
3. **Map mechanisms, boundaries, and sibling layout.**
   - Identify supported Go, TypeScript, Rust, and Java production files; list
     tests, generated files, vendor trees, and unsupported languages as
     excluded. Note that test files may be consulted read-only to confirm
     whether a trait/interface or hook exists solely for test mocks.
   - For `change` reviews, map the changed files, their callers/callees, and
     sibling crates/packages/services in the workspace so readers can spot
     cross-service drift and half-migrations beyond the diff.
   - For `subsystem-audit`, build a compact factual **Workspace Mechanism &
     Dependency Index** listing services/packages/crates, shared libraries,
     entry-to-storage flow, low-consumer (`<= 2`) or shared-crate counts
     (point to lockfiles instead of reciting versions or ubiquitous crates),
     and lint/runtime config and ADR paths (facts only).
   - **Pre-dispatch budget:** Build the baseline and index from manifests,
     lockfiles, file/LOC lists, and targeted symbol searches in a few batched
     calls; pass paths to configs, ADRs, and source rather than reading full
     target or sibling source files, large ADRs, lens files, `challenge.md`,
     or `report-template.md` before readers launch (load those in Steps 4-5).
   - **Early stop:** When the scope contains neither supported Go, TypeScript,
     Rust, or Java production code nor a manifest or lint/compiler config
     belonging to such a codebase, start no readers; report the excluded or
     unsupported targets and stop.

## 2. Select lenses and partition

| Lens | Asks | Selected when the area has |
| --- | --- | --- |
| [mechanism-design](lenses/mechanism-design.md) | Is the technical mechanism or pipeline shaped properly for its I/O, data flow, isolation, and lifecycle? | DB transactions, I/O loops, fan-out, outbound clients, parsers/streams, subprocesses, async workers, retries, dual-writes, metrics, or shutdown paths. |
| [stack-leverage](lenses/stack-leverage.md) | Does the code use the frameworks, drivers, runtimes, and libraries already in the manifest instead of re-implementing or carrying dead weight? | Web/RPC frameworks, DB/HTTP/async libraries, utility crates/packages, workspace manifests, or handwritten wrappers around stack features. |
| [invariant-placement](lenses/invariant-placement.md) | Is each domain, security, or operational invariant enforced at the strongest layer available instead of scattered runtime checks? | Auth/tenant checks, boundary validation, secret/credential handling, cross-module workflow states, config/startup loading, or schema constraints. |
| [module-depth](lenses/module-depth.md) | Are modules, abstractions, and boundaries deep and honest, with real complexity hidden behind simple seams? | Traits/interfaces, wrapper layers, ORM-to-wire boundaries, mutable globals, test hooks in production code, multi-domain files, or lint suppressions. |
| [ssot-and-drift](lenses/ssot-and-drift.md) | Does each shared rule, policy, mechanism, or migration live in one authoritative place across modules and services? | Multi-module or multi-service workspaces, shared validation/normalization/sandbox rules, split config validators, constants, or partial migrations. |

Select every lens whose signal is present and state which were omitted and why
(never drop a lens just because a change is small).

Assign one lens per reader. For a small `change` (~300 changed lines or fewer
in one package/module), pair related lenses while keeping cross-module SSOT
search isolated: pair `mechanism-design` with `stack-leverage`, pair
`invariant-placement` with `module-depth`, and keep `ssot-and-drift` solo (at
most three readers). Each paired reader runs both full passes and reports
coverage separately. Keep all five lenses solo for larger PRs, any small change
touching multiple packages/services, workspace manifests, lint configs, ADRs,
or shared packages, and all `subsystem-audit` runs. Partition mixed-language
scopes by language, and split large subsystems along mechanism or service
boundaries (walking `entry points -> domain/policy -> storage/outbound clients`
from the index rather than alphabetical directories) when one reader cannot
read its files, manifests, and relevant ADRs in full. Never slice
`ssot-and-drift` into isolated single-service silos: group its scope across
shared packages and common domain/contract boundaries. When splitting a large
`subsystem-audit` across partitions would start more than 20 reader tasks,
announce the partition map and task count and confirm scope with the user
before dispatching. Readers overlap on purpose; you merge their outputs.

## 3. Run fresh readers

Start each reader in a fresh context with no conversation history and no peer
results. Keep each brief to the task delta, pointers, and a binary `Done when`
without restating role guardrails, contract rules, tool names, or output schema
already owned by custom roles and skill files. Supply: target, mode (`change` or
`subsystem-audit`), pinned revision, assigned lens or pair, exact files, a
lens-tailored workspace/sibling layout map (including the Workspace Mechanism &
Dependency Index in `subsystem-audit`, passing low-consumer or shared-crate
counts only to `stack-leverage` and `ssot-and-drift`), manifest, lockfile,
runtime/lint config, and ADR paths, on-disk source roots (plus the `D..H` diff
with removed lines inline, manifest/config/ADR excerpts, and sibling excerpts
when readers lack Git/shell access), and paths to [the contract](contract.md),
its assigned lens(es), the matching language context ([Go](languages/go.md),
[TypeScript](languages/typescript.md), [Rust](languages/rust.md), or
[Java](languages/java.md)), and [the result format](../assets/finding-template.md).
Never supply suspected flaws, prior findings, decisions to respect, or severity.

Run up to eight agents concurrently unless the user overrides the limit,
honoring explicit user model/effort overrides through native configuration.
After launching readers, wait for their results rather than reading all scoped
or sibling source files into orchestrator context; read specific files and
lines on demand during Steps 4 and 5 to verify cross-seam patterns and every
surviving trace. If an idle reader leaves 1 to 2 scoped files unread or omits a
required quote or field on the same pass, send one targeted follow-up to that
reader for the delta where the harness supports follow-up messaging; otherwise
(or for crashed agents or broader gaps) dispatch one fresh retry for that lens
with only the unread files. Anything still unread goes in the report.

## 4. Merge and challenge

Merge candidates with the same root cause across readers, preserving each
traced mechanism. Before launching challengers, run a cross-seam pass across
partition boundaries strictly for structural cross-module issues: duplicated
mechanisms or diverging shared rules between sibling services/crates,
cross-language wire/validation schema drift in polyglot monorepos, incomplete
half-migrations where old and new patterns coexist, single-consumer workspace
dependencies, and cross-module wrapper chains; add traced structural candidates
to the matching lens's challenge. Never inject localized single-function
runtime bugs or compliance checks discovered while reading into Step 4.

Send every traced or quoted candidate to a fresh challenger (one per reader
task; a merged candidate goes to one challenger). Give it explicit paths to
[the contract](contract.md), [the challenge](challenge.md), its assigned
lens(es), the matching language context, [the result format](../assets/finding-template.md),
pinned source, manifests/lockfiles, sibling/index map, and ADRs or
library-selection docs, shared stack baseline once, and for each candidate only
location, baseline delta, mechanism, basis, consequence, and sounder design with
its Deletion Test, plus a binary `Done when`. Strip the reader's reasoning,
notes, and confidence, and add no orchestrator attack hypotheses, file
checklists, or suspected counter-arguments so the challenger chooses its own
verification paths across all four lines. Never ask a challenger to finish an
incomplete trace: complete a missing step from source yourself first, or mark
the candidate unproven. If an idle challenger omits one of the five required
bullets or a deciding anchor, send one neutral format-repair follow-up without
steering the verdict.

## 5. Decide

You own every decision. Confidence, tone, or agreement between agents is not
evidence.

- **Walk each trace yourself.** Confirm every quoted line, manifest/lockfile
  entry, sibling file, ADR, and on-disk library signature. Mark only steps
  relying on unread files or absent library internals `unproven`; never mark
  code-visible structural, loop, bypass, or drift flaws `unproven` for absent
  dependency caches.
- **Enforce the Deletion Test and stack baseline.** Confirm the sounder design
  builds on the existing stack, preserves rolling-deploy (`D -> H`) and
  published external contracts, and deletes net ceremony or drift. Reject
  speculative layers or merging independent domains; keep internal workspace
  `pub` updates as `finding` and split external API, dependency, new-outbox, or
  cross-service refactors into `tradeoff`.
- **Check combined findings on one mechanism.** Walk surviving designs touching
  the same pipeline, module, or manifest together so proposed extractors,
  shared modules, and deletions compose cleanly without contradiction.
- **Weigh the challenge as an argument, not a ruling.** Verify quoted evidence
  on `falls`: protect valid ADRs, narrow non-deterministic seams (`Clock`),
  startup guards, and verified YAML/runtime configs; refute `falls` demanding
  telemetry or guessing external overrides bypassed in code. Route unconfirmed
  external bounds, runtime JDKs, or idempotency contracts to `needs confirmation`.
- **Verify `stands`, `tradeoff`, and `disputed` verdicts.** Reject unbacked
  `stands`, name both sides on `tradeoff`, and route confirmed costs explicitly
  accepted by a truthful prior ADR to `disputed` (not `tradeoff`; a
  false-premise ADR `stands`).

| Outcome | When |
| --- | --- |
| finding | Mechanism flaw confirmed on pinned stack, sounder design passes Deletion Test and keeps contracts, and challenge stood (or `falls` refuted). |
| tradeoff | Confirmed design flaw whose sounder design carries a real published API, dependency, new-outbox, migration, or behavior cost the team must weigh. |
| disputed | Confirmed design cost backed by a prior documented ADR or decision whose stated reason holds and explicitly accepts that cost. |
| needs confirmation | Static flaw holds except for an unconfirmed external contract, staged rollout, upstream cap, runtime JDK, external YAML/Helm limit, downstream idempotency, or external second impl. |
| unproven | Missing trace step, unread manifest, ADR, sibling file, or library source, or no challenge run. |
| rejected | Flaw does not hold, fails Deletion Test / overengineering, breaks `D -> H` compatibility, targets a protected seam, merges independent domains, invalid on baseline, or out of scope. |

Rank surviving findings by architectural impact class:
1. Systemic mechanism shape and structural boundary flaws (unbounded N+1 loops
   inside transactions, transactions or coarse locks across external I/O or
   batch work, unbounded fan-out or buffering, blocking async executors,
   imperative auth across handlers, ORM-to-wire entity leaks; never localized
   single-site bugs).
2. Cross-module or cross-service SSOT drift and duplicated infrastructure
   (diverging shared policies, parallel auth/retry/durable-worker engines
   bypassing a workspace crate, Shotgun Surgery dialect splits, or
   half-migrations lacking a clean deprecation seam).
3. Module depth, macro-decomposition, and guardrail integrity (monolithic
   multi-domain files or god-functions failing `Design It Twice`, shallow
   pass-through chains failing the Deletion Test, mock-only single-impl traits,
   fail-open `Unavailable*` stubs, leaked test hooks, or wide lint bypasses).
4. Stack under-leverage and dead workspace weight (imperative handler pipelines
   duplicating framework extractors or middleware, bypassing locked workspace
   crates across multiple sites, single-consumer dependencies, or heavy feature
   bloat; never trivial micro-swaps).

Finish deciding, ranking, and checking siblings before drafting the report.

## 6. Check siblings and report

Search the repository or workspace for siblings of each surviving finding (same
N+1 transaction loop, file-wide lint disable, imperative auth check, unbounded
subprocess runner, shallow wrapper, or half-migrated helper elsewhere). Give
in-scope siblings to one fresh reader with that finding's lens, the finding as
pattern, and those files (the sole task that receives a known finding); each
sibling still needs its own trace, Deletion Test, challenge, and decision
(`pre-existing` if outside a change review). A sibling outside the user's
narrowed scope gets no reader or challenge: list it in one line with location
and repeated finding.

Deliver [the report template](../assets/report-template.md) preserving its
bucket separation (`Findings` vs `Tradeoffs` vs `Disputed`) and IDs (`DR-NNN`,
`T-NNN`, `D-NNN`), with every surviving finding, tradeoff, disputed item, and
confirmation question (never merge buckets into thematic prose or truncate). A
reader returning nothing is unread coverage, not a clean pass. Zero findings is
a valid outcome: state what was read without claiming the architecture is
flaw-free.
