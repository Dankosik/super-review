# Google Antigravity

The native plugin provides `/super-review`, `/defect-review`, `/test-review`,
`/perf-review`, `/sql-review`, `/clickhouse-review` and `/design-review` in the
Antigravity App and CLI. The first four skills plus Design Review cover Go,
TypeScript, Rust and Java (readability, bugs, tests, performance and in-code
mechanism design); SQL Review covers PostgreSQL, MySQL and SQLite; ClickHouse
Review covers ClickHouse MergeTree schemas, parts, mutations, views,
projections, Distributed queries, cluster DDL and client ingestion. Each keeps
its own contract and report format.

## Install

From a checkout containing `adapters/antigravity/plugin`, run:

```sh
agy plugin validate --strict ./adapters/antigravity/plugin
agy plugin install ./adapters/antigravity/plugin
agy plugin list --json
```

The checked-in plugin is generated and self-contained; consumers need no Bun or
build step. From `super-review-<version>-antigravity.zip`, extract it and install
the extracted `super-review` directory instead. Older releases do not include
this archive. Start a new conversation after installation. Install this payload,
not the repository root's manifest for other harnesses. No public Antigravity
Marketplace listing is implied. Installation is an explicit user setup action;
a review does not install or rewrite configuration.

```text
/super-review Review my staged and unstaged changes.
/defect-review Проверь этот Rust PR на ошибки.
/test-review Review the tests for this Rust module.
/perf-review Review the hot paths in this Rust module.
/sql-review Review these PostgreSQL migrations and queries.
/clickhouse-review Review these MergeTree tables, MVs and client writers.
/design-review Review the in-code mechanism design of this PR or subsystem.
```

Antigravity discovers skills automatically as well as through slash commands.
The descriptions and entrypoints require an explicit request for the named
review; generic code-review requests do not select a review family member.
There is no assumed `disable-model-invocation` frontmatter support. Help explains
usage without reading source or launching agents.

## Native execution and boundaries

The current chat orchestrates as the architect and keeps its user-selected model
and effort. Twelve custom roles provide independent specialists/readers and
separate defect, performance, SQL, ClickHouse and design challengers. Each uses
`model: inherit`, `mainAgent: false`, `subagent: true`,
`commandExecutionPolicy: off`, and only `view_file` and `grep_search` in its
tool allowlist. No shell, editor, delegation tool or MCP server is configured
for a native subagent. The parent uses native read-only inspection for source
acquisition and passes exact resource paths and revision contents as needed.
There is no custom runtime, API client or extra model login.

`invoke_subagent` must support the installed custom roles and fresh contexts
when delegating through native inheritance. Use the existing workspace, avoiding
branch/worktree creation. An idle agent retains context when messaged; a
challenge needs a fresh invocation. Collect full results, not lifecycle
statuses. The shared workflow controls coverage and concurrency. Built-in
`research`/`self`, `/boost` and `/swarm` are different roles and workflows and
do not substitute for these reviewers.

## Select the worker model and reasoning level

The default for all specialists, readers and challengers is **Gemini 4 Neon with
Medium reasoning**, slug `gemini-4-neon-medium`, so workers avoid unnecessary
`xhigh` reasoning cost while the current chat's model and effort remain the
user's architect choice. If the user explicitly asks to change worker reasoning
effort (for example `low`, `high`, or `xhigh`), the adapter keeps **Gemini 4
Neon** and adjusts effort (`gemini-4-neon-<effort>` or
`--model gemini-4-neon --effort <effort>`). An explicit user model/effort
override (or an explicit request to inherit the current chat model and effort)
replaces the default for the current review and its continuations.

Antigravity CLI (`1.5.9` to `1.5.21`) accepts only model tiers (`inherit`,
`flash_lite`, `flash`, `pro`) in custom agent frontmatter and rejects concrete
model slugs like `gemini-4-neon-medium`, so packaged roles retain
`model: inherit`. Dispatch uses two paths without mutating the parent chat:

1. **Matching parent or exact native child selector:** when the current chat is
   already running the requested worker model and effort (for example
   `agy --model gemini-4-neon-medium`, or an explicit inherit override), or when
   a live native child selector accepts the exact slug, the orchestrator
   delegates via native `invoke_subagent` with the read-only custom roles.
2. **Different parent model or effort (headless `agy` self-delegation):** when
   the parent runs another model or effort (such as `gemini-4-neon-xhigh`,
   Carbon, Claude, or Orchestrator) and no exact native child selector exists,
   the orchestrator launches each worker as a fresh non-interactive `agy -p`
   (or single-turn `--input-format stream-json --output-format stream-json`)
   process from the pinned source root with `--model <slug>` (never combining an
   effort-suffixed slug with a conflicting `--effort` flag),
   `--output-format stream-json` (or `json`), `--disable-slash-commands`, inline
   read-only role framing, and an ephemeral `--settings <file>` (`agentMode: ""`,
   `toolPermission: "request-review"`, `allowNonWorkspaceAccess: true`,
   `permissions.deny` blocking `write_file(*)`, `command(*)`, `read_url(*)`,
   `execute_url(*)`, `download_url(*)`, and `mcp(*)`, and `permissions.allow`
   scoped to `read_file(...)` for the source root, skill resources, and needed
   dependency caches). It never passes `--mode plan`,
   `--dangerously-skip-permissions`, or `toolPermission: "strict"`.

If neither native matching/selection nor headless `agy` can satisfy the
requested model/effort (for example, `agy` CLI is missing, unauthenticated, or
rejects the model/effort), affected launches stop for a user choice. The adapter
never switches the parent itself, edits installed roles, or silently substitutes
`inherit`, `flash`, `pro`, an Orchestrator (Neon/Carbon/Argon) composite, or
another effort level. A child prompt cannot select a model. An explicit user
request may route specialists to another installed harness (such as read-only
local `codex exec`); follow `references/harnesses/external.md`.

The research and native configuration probes (`1.5.9` and `1.5.21`) are in
[selection evidence](https://github.com/Dankosik/super-review/blob/main/docs/antigravity-model-selection.md).
Report requested selection separately from exposed effective identity (such as
`stream-json` `init.model`); missing runtime identity is unverified, and a
reported mismatch stops further launches.

These instructions target App/CLI custom subagents and local headless `agy`.
Legacy IDE skill discovery alone does not establish custom-role or headless
execution: when independent agents are unavailable, disclose the limitation as
the selected skill requires. Tool allowlists and permission rules do not
establish that the parent is sandboxed or prove runtime enforcement in every
Antigravity version.

## Maintainer evidence

Edit `adapters/antigravity/*.md`, `adapters/antigravity/agents/*.md` and the
seven canonical `references/harnesses/antigravity.md` files; regenerate with
`bun run build`. Build, validation, package tests and native
`agy plugin validate --strict adapters/antigravity/plugin` check delivery and
configuration. Packaging emits `super-review-<version>-antigravity.zip` with its
checksum. Evaluator-only contrasting inputs live in `evals/antigravity`.

Native validation with local CLI (`1.5.9` in CI, `1.5.21` local probe) is
distinct from a model run. End-to-end discovery, tool enforcement, headless
delegation, model routing and review quality are NOT RUN until actual native
traces are recorded. No quality or speed improvement is claimed from package
checks.

Official references checked on 2026-12-01:
[plugin manifest, components and validation](https://antigravity.google/docs/build-plugins),
[skills and slash commands](https://antigravity.google/docs/skills),
[custom roles, tools, model tiers and lifecycle](https://antigravity.google/docs/subagents),
[headless mode](https://antigravity.google/docs/cli/headless), and
[permissions](https://antigravity.google/docs/permissions).
