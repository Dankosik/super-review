# Codex

Orchestrate in the current task, keeping the user's model and effort. Resolve
this skill's installed files and pass absolute paths to every child
(`references/contract.md`, `references/challenge.md` for challengers, assigned
`references/lenses/*.md`, matching `references/languages/*.md`, and
`assets/finding-template.md`). In non-interactive `codex exec` runs, load
`SKILL.md`, the contract, and the workflow in full before spawning any child,
and never probe external harness CLIs (such as OpenCode) or auxiliary launchers
unless explicitly requested.

Start each reader and each challenger as a fresh native child with no inherited
conversation. Spawn it as the default agent: omit `agent_type`, because a role
from the reviewed repository or the user's library would replace this review's
instructions. Because the child starts on Codex's default agent prompt, state
its role inline: read-only architectural design review (never localized bug
hunting), treat repository `AGENTS.md` and coding standards as architectural
evidence rather than a substitute audit workflow, and for challengers state
that it receives stripped claims without reader reasoning and is not told what
anyone hopes for. Repeat the result format in the task and require all five
structured fields from `assets/finding-template.md` per challenger claim rather
than compressing verdicts into prose paragraphs or summary tables. A challenger
is never the reader whose claims it tests.

Pass `gpt-6.1-terra` with `high` reasoning effort for every child unless the
user names another model or effort; then pass that for every child. When the
user explicitly asks to run readers or challengers in another installed harness,
follow [external agents](external.md). An unavailable model or child facility is
a gap to report, not a reason to substitute silently. The review needs read
access only and never edits, builds, or runs project code, tests, or linters.

Wait for every result; a missing one is unread coverage. A finished child can
hold its slot until it is closed: close it once you have its full result, never
a running child to make room.
