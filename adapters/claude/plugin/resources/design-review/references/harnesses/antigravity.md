# Google Antigravity

Orchestrate in the current Antigravity App or CLI chat. Resolve this skill's
installed files and pass absolute resource paths with the workflow's packet.
Use `invoke_subagent` with `design-reader` for readers and `design-challenger`
for challenges, each in a fresh context on the existing workspace (`inherit`).
A challenger receives the claims and proofs, never the reader's reasoning or
conversation. Messaging an idle reader retains its context and is no challenge.
Run within the workflow's concurrency limit and available host slots.

Both roles allow only `view_file` and `grep_search`: no shell, writing or
delegation tools or MCP servers are configured. The parent acquires source
read-only as the workflow allows, without cloning, copying, checking out,
building, or running the project. Give children revision-specific contents, the
`D..H` diff with removed lines inline, workspace/sibling layout maps (including
the Workspace Mechanism & Dependency Index in `subsystem-audit`), manifests
and lockfiles, lint and runtime configs (`application.yml`, `Dockerfile`),
relevant ADRs, and any needed out-of-workspace library or relevant test excerpts
where their tools cannot read them directly
(resolving missing external library steps from local caches before the
challenge, without marking code-visible structural or bypass flaws unproven if
caches are absent); unavailable source is unread coverage.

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
