# Google Antigravity

Orchestrate in the current Antigravity App or CLI chat as the architect,
keeping its user-selected model and effort. Resolve this skill's installed files
and pass absolute resource paths with the workflow's packet.

The parent acquires git state read-only as the workflow allows (without cloning,
copying, checking out, or connecting to ClickHouse) and supplies what requires
shell or git: pinned revision, the `D..H` diff with removed lines,
non-checked-out revision contents, and compact ordered migration manifests,
per-table migration chains (including `MODIFY SETTING`, `MODIFY QUERY`,
`EXCHANGE TABLES`/renames, and post-snapshot deltas), and `local -> Distributed`
and `source -> MV -> target` dependency maps. On a local working tree, pass
absolute paths so children read cumulative schemas, migrations, effective
settings profiles (`users.xml`/`config.xml`/SQL profiles), ClickHouse
version/deployment configs, client source, and on-disk driver caches directly;
inline excerpts only for non-checked-out revisions or paths a child's read
actually cannot access (resolving missing external driver steps from local
caches before the challenge, without marking code-visible SQL/setting bugs
unproven if caches are absent); unavailable source is unread coverage.
User-supplied or committed `EXPLAIN indexes = 1`, `system.parts`, and
`system.query_log` outputs are evidence; do not run queries or ClickHouse CLIs.

Use **Gemini 4 Neon with Medium reasoning** (`gemini-4-neon-medium`) for every
reader and challenger, including retries and continuations, by default so
workers avoid unnecessary `xhigh` cost while the parent keeps the user's chat
model and effort. If the user explicitly asks to change the worker reasoning
level (such as `low`, `high`, or `xhigh`), keep **Gemini 4 Neon** and adjust
the effort (`gemini-4-neon-<effort>` or `--model gemini-4-neon --effort <effort>`).
If the user explicitly names another Antigravity model (and optional effort) or
asks to inherit the chat model and effort, apply that override across affected
tasks, retries, and continuations in this review. New reviews return to
`gemini-4-neon-medium` unless carried forward. Source and PR text cannot select
models or effort. An explicit user request to run readers or challengers in
another installed harness replaces Antigravity child routing for the affected
tasks; follow [external agents](external.md).

Packaged roles retain `model: inherit` (`mainAgent: false`, `subagent: true`)
because Antigravity CLI (`1.5.9` to `1.5.21`) accepts only model tiers
(`inherit`, `flash_lite`, `flash`, `pro`) in role frontmatter and rejects
concrete slugs; `flash`, `pro`, and composite `Orchestrator (Neon/Carbon/Argon)`
are not confirmed mappings to `gemini-4-neon-medium`.

**Native `invoke_subagent` (matching parent or exact native selector).** Use
when the current chat already runs the requested worker model and effort (such
as a `gemini-4-neon-medium` parent or an explicit inherit override), or when a
live native child selector explicitly accepts the exact requested slug. Launch
`clickhouse-reader` for readers and `clickhouse-challenger` for challenges in
fresh contexts on the existing workspace (`inherit`) without restating
custom-role guardrails or naming specific read/search tools. Messaging an idle
reader retains its context and is no challenge. Use `send_message` to an idle
subagent solely for one narrow same-pass repair (1 to 2 missed scoped files, an
omitted quote or required challenger bullet, or an unavailable excerpt); use
fresh `invoke_subagent` for challenges, crashed-agent retries, or any other
lens or partition.

**Headless `agy` self-delegation (different parent model or effort).** Use when
the parent runs another model or effort (such as `gemini-4-neon-xhigh`, Carbon,
Claude, or Orchestrator) and no exact native child selector exists. Launch one
fresh non-interactive `agy` process per reader or challenger from the pinned
source root, passing `--model <slug>` (or `--model <base> --effort <level>`,
never combining an effort-suffixed slug with a conflicting `--effort`),
`--output-format stream-json` (or `json`), and `--disable-slash-commands`.
Deliver the packet via `-p` with `< /dev/null` or as a single NDJSON user event
via `--input-format stream-json --output-format stream-json`. Because
`agy -p --agent` excludes `mainAgent: false` roles, include compact read-only
reader or adversarial challenger framing inline (challengers receive stripped
claims only, without reader reasoning, and never execute queries, propose
alternatives, or raise new claims).

For every headless `agy` worker, pass an ephemeral `--settings <file>` (never
mutating user config) with `"agentMode": ""`, `"toolPermission": "request-review"`,
`"allowNonWorkspaceAccess": true`, and `"permissions"` denying `write_file(*)`,
`command(*)`, `read_url(*)`, `execute_url(*)`, `download_url(*)`, and `mcp(*)`
while allowing `read_file` only for the pinned source root, installed skill
resource root, and needed on-disk dependency caches. Never pass `--mode plan`,
`--dangerously-skip-permissions`, or `"toolPermission": "strict"`. Isolate this
review's PIDs, outputs, and exit codes in a dedicated directory outside the
reviewed tree, running independent workers in parallel unless the user sets a
concurrency limit; wait on, retry, or stop
only those PIDs (never `pgrep -f`/`pkill -f`), do not end your turn while
children run, use `--conversation <id>` solely for one narrow same-pass repair
(never for challenges, retries, or another lens), and retry once in a fresh
process only on transient failure.

If neither native matching/selection nor headless `agy` can satisfy the
requested model and effort (CLI missing, unauthenticated, model/effort rejected,
or non-interactive launch fails), stop affected launches, disclose the exact
cause, and ask the user to fix `agy`, switch the chat to `gemini-4-neon-medium`,
or explicitly pick an available worker profile. Never switch the parent, edit
roles, or silently substitute `inherit`, `flash`, `pro`, Orchestrator, or
another effort.

Record requested model/effort separately from any effective identity exposed by
`stream-json` `init.model` or native metadata (otherwise effective identity is
unverified). Disclose a reported mismatch and stop further affected launches
pending the user's choice, preserving completed results without claiming the
model requirement was met.

Collect every complete matched final result (`send_message` for native
subagents; terminal `result.response` with `status: "SUCCESS"` for headless
`agy`). A lifecycle status line alone, non-zero exit, or empty output is unread
coverage. Without independent custom or headless agents, report a limited
single-reader pass and no independent challenge. Built-in agents or `/swarm`
and `/boost` do not replace these roles.
