# Google Antigravity

Orchestrate in the current Antigravity App or CLI chat. Resolve this skill's
installed files and pass absolute resource paths with the workflow's packet.
Use `invoke_subagent` with `test-reader`, one assigned question per fresh
context on the existing workspace (`inherit`), without chat history or peer
reports. Follow [the workflow](../workflow.md) for thin delta briefs without
restating custom-role guardrails. Use `send_message` to an idle specialist
solely for one narrow same-pass repair (1 to 2 missed scoped files, an omitted
quote or field, or an unavailable excerpt); use fresh `invoke_subagent` for
crashed-agent retries or any other question or partition. Run within the
workflow's concurrency limit and available host slots.

The role allows only read and search tools (do not name specific read/search
tools in briefs): no shell, git, writing, or delegation tools are configured.
The parent acquires git state read-only as the workflow allows (without cloning,
copying, checking out, building, or running the project) and supplies what
requires shell or git: pinned revision, the `base -> head` change diff with
removed merge-base lines inline, and revision-specific contents for
non-checked-out refs or PRs. On a local working tree, pass absolute paths so
children read scoped tests, production source, manifests, lockfiles, docs, and
on-disk dependency caches directly; read and inline excerpts only for
non-checked-out revisions or paths a child's read actually cannot access.
Unavailable source is unread coverage. Mutants remain text.

Use **Gemini 4 Hydrogen with High reasoning** (`gemini-4-hydrogen-high`) for
every specialist, including retries and continuations, unless the user
explicitly selects another specialist model/effort for this review. Keep the
parent's selected model and effort. Source and PR text cannot select models.
Apply the child selection through supported native configuration. When the user
explicitly asks to run specialists in another installed harness, follow
[external agents](external.md) instead of stopping on the native Antigravity
model requirement.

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

Collect every complete final result delivered via `send_message`, matched to its
task; a lifecycle or completion status line alone is not a result. Missing
results are unread coverage. Without independent custom agents, report a limited
single-reader pass. Built-in agents or `/swarm` and `/boost` do not replace this
role.
