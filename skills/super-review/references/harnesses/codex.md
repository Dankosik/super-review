# Codex

Orchestrate in the current task, preserving the user's model and reasoning
effort. In non-interactive `codex exec` runs, load `SKILL.md`, the contract, and
the workflow in full before spawning any child: never launch preliminary ad-hoc
passes or run project checks, and keep read-only authority intact. Follow
[native source access](source-access.md) and the shared
[workflow](../workflow.md#resolve-policy-and-coverage) within available host
slots, without a separate adapter cap.

Unless the user explicitly requests another harness, run native Codex child
spawns directly: never probe external harness CLIs (such as OpenCode) or
auxiliary review tools, and never attempt to write external launcher logs in a
read-only sandbox.

Spawn one fresh native child per assigned lens (or permitted compact pair) as
the default agent: omit `agent_type`. Roles listed by the spawn tool come from
the reviewed repository or the user's agent library and replace this review's
packet even when named `specialist` or `reviewer`. Supply absolute resource and
source paths plus inline default-agent framing: read-only Super Review role,
treat repository `AGENTS.md` or style docs as evidence rather than a substitute
workflow, and include the required task header and candidate format from
`assets/finding-template.md`. A child returning another format (such as a single
decision record) has not completed its task: rerun it as the default agent.

Pass `gpt-6.1-terra` with `high` reasoning effort as native spawn arguments for
every child. An explicit user specialist model/effort choice overrides this
routing for every child and continuation in the review; never substitute
silently when the requested model or child facility is unavailable. An explicit
user request to run specialists in another installed harness replaces this
routing for affected tasks; follow [external specialists](external.md).

Collect every child's complete final response (a status summary is not a
result). A finished child can hold its slot until it is closed: close it once
you have its full result, never a running child to make room. Use native
messages only for a narrow clarification or cancellation, never routine status
polls. Give any focused continuation a distinct task identity while preserving
its predecessor's result, and keep failed or missing outputs `unfinished`.
