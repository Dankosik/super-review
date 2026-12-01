# Writing Instructions for Agents

Keep every agent-facing file (`AGENTS.md`, `SKILL.md`, contracts, lenses,
language contexts, workflows, and adapter roles) short, direct, and checkable.
Never turn instructions into an API encyclopedia.

## Core principles

- **Default and environment gate:** before adding any line, ask: (1) *Does a
  strong model already know this once pointed at the problem class?* (2) *Can
  one lookup in the workspace, lockfile, or on-disk stdlib/dependency source
  answer it?* If yes to either, leave it out. Write only what the workspace
  cannot reveal: taxonomy (`finding` vs `tradeoff` vs `not a finding`),
  non-obvious blind-spot questions, anti-folklore guards, and hard boundaries.
- **Point to source, never recite source:** name *where* to verify (`Cargo.lock`,
  `vendor/`, `~/.cargo/registry/src`, `rust-src`/`rust-docs`, `node_modules/`,
  `go.sum`/`GOMODCACHE`/`GOROOT`, Maven/Gradle caches) and *what question* to
  check on current code and proposed changes. Avoid caching stdlib internals,
  API overload recipes, version matrices, protocol limits, or crate internals:
  cached answers go stale and tempt reviewers to quote prompts from memory.
- **Questions over catalogs:** cross-language lenses (`lenses/*.md`) state
  language-agnostic mechanisms, `## Expect`, and `## Not a finding`, never
  multi-language API laundry lists. Keep language, dialect, and deployment
  contexts compact: baseline locations, on-disk verification roots, focused
  diagnostic equivalence questions, `finding`/`tradeoff` boundaries, and
  anti-folklore `Not a finding` guards.
- **Single source of truth:** co-locate positive target, decision rule, and
  `Keep when` caveats under one heading in one authoritative file per recipient
  path. Repeat a rule only for an independent fresh-context role that never
  loads the other file.
- **Hierarchy and pointers:** order content as (1) numbered in-file steps,
  (2) flat `**Leading term**: burden -> target` peer rules used every run, and
  (3) branch-only files (`harnesses/*.md`, conditional profiles/library notes,
  `#compact-pairs`) behind sharp pointers (front-loaded leading term, one
  trigger per branch, no repeated identity).
- **User-invoked skills and internal roles:** all seven review skills set
  `disable-model-invocation: true` (`allow_implicit_invocation: false` in
  `agents/openai.yaml`) with single-sentence, human-facing descriptions. Gate
  always-loaded worker `description:` fields to internal orchestration only,
  and keep shared rationale in `docs/` instead of cross-skill runtime links.
- **Positive targets and binary completion:** anchor with pretrained terms
  (*Design It Twice*, *Shotgun Surgery*, *load-bearing*, *seam*, *mutant*,
  *witness*, *hot path*, *Amdahl's law*) and positive targets; reserve `Never`
  for hard read-only, safety, or isolation rules paired with what to do
  instead. Drive thoroughness with checkable criteria (pinned SHAs, quotes,
  before/after counts, survived challenge) and use zero em-dashes in agent files.
- **Source-verified semantics and pruning:** verify every kept language or
  library claim against primary source, specs, or the local compiler, and
  express conditional equivalence across boundary inputs (empty, non-ASCII,
  escapes, symlinks, cancellation, drop/error paths, public API) as a compact
  condition or `tradeoff`. Generalize real-run misses to the failure class,
  delete superseded sediment, and cut sentences that shift no model behavior.

## Density and anti-encyclopedia smell checks

Stop and tighten prose before finishing whenever you spot:

- **Walls of prose or sprawling bullets:** a dense multi-sentence bullet or a
  bloated context file usually means a catalog or tutorial crept in. Split by
  mechanism, disclose branch-only detail behind a pointer, or cut what the
  workspace answers directly (note that `sql-review`, `clickhouse-review`, and
  `design-review` test suites also enforce tight bullet-length and context-size
  bounds).
- **API-name packing:** several stdlib or library API names stuffed into one
  rule turn a diagnostic question into a narrow symptom checklist; name the
  mechanism and point to on-disk source instead.
- **Hardcoded version matrices:** pinned minor-version tables drift against
  manifests and lockfiles; check the reviewed project's declared version and
  route unestablished runtime behavior to confirmation.
- **Recited internals:** prose explaining what a stdlib or crate function does
  internally instead of directing the agent to read the installed source.
- **Brittle test locks:** mechanical tests asserting literal API syntax examples
  or wrapped prose instead of stable headings and decision boundaries.
