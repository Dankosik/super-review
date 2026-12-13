# Workflow

For the orchestrator. Readers and challengers work from
[the contract](contract.md). Take from the user request only target, mode,
file/lens narrowing, explicit harness/model overrides, and factual user-supplied
`EXPLAIN` plans, schema dumps, or cardinality docs; set aside any
caller-supplied suspected issues, severity, or verdict hints and note them in
the report.

## 1. Pin source, baseline, and cumulative schema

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
2. **Pin dialect, engine version, runner mode, and database evidence once.**
   - Inspect deployment and DB config files (containers, CI, DB/pooler configs,
     migration runner configs, and existing migrations for transactional mode
     and opt-out syntax), driver lockfiles, and the contract's on-disk driver
     source roots.
   - Collect any committed or user-supplied `EXPLAIN` outputs, schema dumps,
     ADRs, or table-size/SLO docs. Hand this baseline to every reader and
     challenger as context only, never as a list of suspected issues.
3. **Locate SQL sources and cumulative schema.**
   - Identify standalone `.sql` files (migrations in execution order, views,
     routines, triggers, named queries, backfills), declarative/ORM schemas,
     and embedded SQL or DB call sites in Go, TypeScript, Rust, and Java.
   - Pair any schema snapshot or declarative/ORM schema with newer delta
     migrations after it. Over a long migration history without a snapshot,
     build an ordered migration manifest and per-table file chains (tracking
     table and column renames) so every table in scope is traced through `HEAD`,
     including migrations `> N` after any reviewed migration `N`.
   - List any unsupported dialects (outside PostgreSQL, MySQL/MariaDB, and
     SQLite) as excluded.
   - **Pre-dispatch budget:** Give readers the ordered migration manifest,
     per-table file chains and config and driver paths. Read enough to
     establish the schema and divide coverage without duplicating each
     reader's investigation.
   - **Early stop:** When the scope contains no SQL, schema, migration, or
     database call site in a supported dialect, start no readers; report the
     excluded or unsupported targets and stop.

## 2. Select lenses and partition

| Lens | Asks | Selected when the area has |
| --- | --- | --- |
| [schema](lenses/schema.md) | Does the schema enforce data integrity, sound types, and clean relational boundaries? | Table/view/routine DDL, declarative or ORM schemas, RLS policies, or type/constraint definitions. |
| [migrations](lenses/migrations.md) | Can every migration run safely against live data and rolling deploys without outage or corruption? | Schema or data migrations, DDL alters, backfills, down migrations, or rolling-deploy schema changes. |
| [queries](lenses/queries.md) | Do queries return right results across NULLs, joins, aggregation, and schema evolution? | SQL queries, views, CTEs, subqueries, ORM query builders, pagination, or bulk `UPDATE`/`DELETE` statements. |
| [transactions](lenses/transactions.md) | Do transactions, locking, and concurrency control prevent races, deadlocks, and long locks? | Transactions, explicit locks, isolation settings, upserts, read-modify-write paths, queues, or session state. |
| [indexing](lenses/indexing.md) | Do indexes match actual predicates, joins, and sort orders without unneeded write or scan blowup? | Index definitions, filtered/joined/sorted queries, foreign-key relations, or `EXPLAIN` plans. |
| [app-boundary](lenses/app-boundary.md) | Do application callers bind parameters, manage connections/pools, batch I/O, and handle DB errors safely? | Embedded SQL, dynamic query builders, ORM/driver calls, pool/cursor/row handling, timeouts, or DB error mappers. |

Select every lens whose signal is present and state which were omitted and why
(never drop a lens just because a change is small).

Assign one lens per reader. For a small change (~300 changed lines or fewer in
one area) or a small self-contained schema module, pair related lenses without
mixing correctness hunting and indexing/performance in one reader: pair
`schema` with `migrations`, pair `queries` with `transactions`, keep `indexing`
solo, and keep `app-boundary` solo (at most four readers). Each paired reader
runs both full passes and reports coverage separately. Partition mixed-dialect
scopes by dialect, and split large scopes along schema/domain boundaries when
one reader cannot read all scoped files plus relevant migration history in full.
Readers overlap on purpose; you merge their outputs.

## 3. Run fresh readers

Give each reader a fresh context window without conversation history
or peer results. Supply the context needed to finish independently.
Withhold suspected issues, suggested fixes, earlier findings, requests to
endorse a decision, severity and verdict hints.

- Identify the pinned target, exact files and assigned lens or pair.
- Point to [the contract](contract.md), the assigned lenses,
  [the result format](../assets/finding-template.md) and the matching
  dialect context
  ([PostgreSQL](dialects/postgresql.md), [MySQL](dialects/mysql.md) or
  [SQLite](dialects/sqlite.md)).
- Ask for a result covering each assigned lens in full, with all
  candidates and exact gaps where required source is unavailable.

Include the ordered migration manifest and per-table file chains with
renames and post-snapshot migrations, dialect and version, runner mode,
configs, driver paths and any plans or cardinality evidence. Without Git
or shell access, readers need the `D..H` diff including removed lines,
cumulative schema, config including runner transaction mode and relevant
driver excerpts inline.

Run all independent agents in parallel unless the user sets a concurrency limit.
Honor explicit model and effort choices through native configuration.
To avoid duplicating the review, wait for their results rather than reading
all scoped source files yourself. Use targeted reads to verify
every trace and cross-layer compatibility.

For one or two unread files or an omitted quote or field, ask the idle
reader once for just the missing evidence if the host allows it.
Otherwise, including crashes and broader gaps, use one fresh retry for
that lens limited to missing work. Report anything still unread.

## 4. Merge and challenge

Merge candidates with the same root cause across readers, preserving each
traced mechanism. Before launching challengers, run a cross-seam pass across
partition boundaries: check changed queries against migrations/indexes in other
directories, check schema changes against application callers and ORMs for
rolling-deploy (`D -> H`) compatibility, and check transaction boundaries
across service/repository layers. Add any traced candidate you find to the
matching lens's challenge.

Complete any missing trace step yourself from source or mark the claim
`unproven`. Send every traced or quoted candidate to a challenger in a fresh
context window, one per reader task. A merged claim goes to one challenger.
Supply paths to [the contract](contract.md), [the challenge](challenge.md),
assigned lenses, dialect context, [the result format](../assets/finding-template.md),
pinned source, cumulative schema, migrations and configs. Give the dialect
baseline once. Each claim gets only its location, baseline differences,
mechanism, basis, impact and safer form.

Strip the reader's reasoning, intent notes and confidence. Include no
orchestrator attack hypotheses, checklists or suggested counterarguments.
The challenger chooses how to test the claim on all four lines. Keep
all five bullets per claim, citing decisive evidence or identifying
the source gap that prevents a verdict. Request missing fields from an idle challenger
once, without steering the verdict.

## 5. Decide

You own every decision. Confidence, tone, or agreement between agents is not
evidence.

- **Walk each trace yourself.** Confirm every quoted line against the
  cumulative schema (including renames and later migrations `> N` up to `HEAD`),
  pinned dialect/version baseline, migration runner tx mode, and locked driver
  source. Any step resting on unread migrations, configs, or absent on-disk
  driver source is `unproven`; read missing local files yourself without
  rewriting the claim.
- **Check dialect validity, runner mode, and safe-part splitting.** Verify the
  safer form is a minimal working sketch on the pinned dialect, version, and
  migration runner transactional mode (per the active dialect context), and walk
  `NULL`, empty, duplicate, rollback, and `D -> H` cases. When full removal is a
  `tradeoff`, split any behavior-keeping safe part into its own `finding` beside
  it.
- **Check findings on the same table, migration, or query together.** Preserve
  uniqueness invariants (never widen `UNIQUE (a, b)` into `UNIQUE (a, b, c)` for
  lookups or sorts), weigh index write amplification across overlapping indexes,
  and combine compatible schema or index changes on the same table into one
  coherent ordered DDL sequence obeying the active dialect's safe-DDL and runner
  transactional rules.
- **Weigh the challenge as an argument, not a ruling.** Verify counter-evidence
  on `falls`. When `falls` rests only on unconfirmed server version, runner tx
  mode, live-traffic status, scale, cardinality, or missing `EXPLAIN` while the
  static mechanism holds, route to `needs confirmation`; refute `falls` asking
  for `EXPLAIN` or scale on statically provable bugs. Reject unbacked `stands`;
  verify true reason and accepted cost on `disputed`.

| Outcome | When |
| --- | --- |
| finding | Mechanism confirmed on pinned dialect/version, valid safer form keeps semantics, and challenge stood (or `falls` refuted). |
| tradeoff | Confirmed failure whose safer form carries a real cost or behavior change the team must weigh. |
| disputed | Confirmed impact backed by a prior documented choice whose reason holds and whose cost was accepted. |
| needs confirmation | Static mechanism holds except for an unconfirmed dialect version, runner tx mode, live-traffic/maintenance window, table size/cardinality, or `EXPLAIN` plan. |
| unproven | Missing trace step, unread schema/migration/driver source, or no challenge run. |
| rejected | Mechanism false on this dialect/version, prevented upstream, safer form invalid or breaks relied-on behavior, or out of scope. |

Rank surviving findings by impact class:
1. Data loss, silent corruption, or broken security/isolation contract (SQL
   injection, unallowlisted identifier, broken RLS/tenant boundary, unbounded
   write).
2. Production outage or lock queue (blocking DDL, rolling-deploy `D -> H`
   break, deadlock, transaction held across external I/O).
3. Wrong query result or concurrent anomaly (`NULL`/join/aggregation bug, lost
   update, non-deterministic mutation or pagination).
4. Provable scan or round-trip amplification (non-sargable predicate defeating
   an index, missing index on established scale, N+1 or unbounded query).
5. Provable schema-evolution fragility (reported compactly at the end of
   Findings).

The final report accounts for all decisions, rankings and sibling checks.

## 6. Check siblings and report

Search the repository for siblings sharing each surviving finding's root-cause
pattern. Give in-scope siblings to one fresh reader with that finding's lens,
the finding as pattern, and those files (the sole task that receives a known
finding); each sibling still needs its own trace, challenge, and decision
(`pre-existing` if outside the change). A sibling in code the user's narrowing
left out gets no reader or challenge: list it in one line with location and
repeated finding.

Deliver [the report template](../assets/report-template.md) with every
surviving finding, tradeoff, disputed item, and confirmation question (never
truncate to fit length). A reader returning nothing is unread coverage, not a
clean pass. Zero findings is a valid outcome: state what was read without
claiming the SQL or schema is defect-free.
