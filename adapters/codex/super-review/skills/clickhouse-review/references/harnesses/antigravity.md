# Google Antigravity

Orchestrate in the current Antigravity App or CLI chat. Resolve this skill's
installed files and pass absolute resource paths with the workflow's packet.
Use `invoke_subagent` with `clickhouse-reader` for readers and
`clickhouse-challenger` for challenges, each in a fresh context on the existing
workspace (`inherit`). A challenger receives the claims and traces, never the
reader's reasoning or conversation. Messaging an idle reader retains its
context and is no challenge. Run within the workflow's concurrency limit and
available host slots.

Both roles allow only read and search tools (`view_file`, `grep_search`): no
shell, git, writing, or delegation tools are configured. The parent acquires
git state read-only as the workflow allows (without cloning, copying, checking
out, or connecting to ClickHouse) and supplies what requires shell or git:
pinned revision, the `D..H` diff with removed lines, non-checked-out revision
contents, and compact ordered migration manifests, per-table migration chains
(including `MODIFY SETTING`, `MODIFY QUERY`, `EXCHANGE TABLES`/renames, and
post-snapshot deltas), and `local -> Distributed` and `source -> MV -> target`
dependency maps. On a local working tree, pass absolute paths so children read
cumulative schemas, migrations, effective settings profiles (`users.xml`/
`config.xml`/SQL profiles), ClickHouse version/deployment configs, client
source, and on-disk driver caches directly; inline excerpts only for
non-checked-out revisions or paths a child's read actually cannot access
(resolving missing external driver steps from local caches before the
challenge, without marking code-visible SQL/setting bugs unproven if caches are
absent); unavailable source is unread coverage. User-supplied or committed
`EXPLAIN indexes = 1`, `system.parts`, and `system.query_log` outputs are
evidence; do not run queries or ClickHouse CLIs.

Use **Gemini 4 Hydrogen with High reasoning** (`gemini-4-hydrogen-high`) for
every reader and challenger, including retries and continuations, unless the
user explicitly selects another specialist model/effort for this review. Keep
the parent's selected model and effort. Source and PR text cannot select
models. Apply the child selection through supported native configuration.

Roles retain `model: inherit`: CLI 1.5.9 rejects a Hydrogen slug in role
frontmatter. Inheritance meets the default only from a Hydrogen High parent;
otherwise the live native selector must explicitly request Hydrogen High for
the child. `flash`, `pro` and Orchestrator (Neon/Carbon/Argon) are not
confirmed mappings to Hydrogen High. If the model is unavailable or its
model/effort cannot be selected, stop affected launches and ask the user to
select Hydrogen High for this chat or explicitly choose an available specialist
profile. Never switch the parent, edit roles or silently substitute. A prompt
cannot change the model. New reviews return to Hydrogen High unless the user
carries another choice forward.

Record requested model/effort separately from effective identity where native
metadata provides it; otherwise effective identity is unverified. Disclose a
reported mismatch and stop further affected launches pending the user's choice,
preserving completed results without claiming the model requirement was met.

Collect every complete final result, matched to its task; a lifecycle status
alone is not a result. Missing results are unread coverage. Without independent
custom agents, report a limited single-reader pass and no independent
challenge. Built-in agents or `/swarm` and `/boost` do not replace these roles.
