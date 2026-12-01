# Model profiles

Super Review uses the selected host's native model routing and credentials. It
does not call model APIs or bundle provider access. Report the effective model
and effort when the host exposes them; a requested profile is not proof of use.

| Harness | Orchestrator | Specialists |
| --- | --- | --- |
| Codex | Current task's model and effort | `gpt-6.1-terra` / `high` |
| Claude Code | Session model and effort | Native `sonnet` / `medium` |
| OpenCode | Current primary model and effort | One explicitly selected `provider/model-id`; provider's configured/default effort |
| Cursor IDE | Current Agent chat's selected model/settings | `inherit`; an explicit user subagent choice takes precedence where native per-call selection supports it |
| Google Antigravity App/CLI | Current chat's model and effort (architect) | Gemini 4 Neon / Medium (`gemini-4-neon-medium`), via native inheritance when matching or headless `agy` self-delegation; user reasoning-level overrides adjust Neon effort |

Super Review, Defect Review, Test Review, Performance Review, SQL Review,
ClickHouse Review and Design Review share these defaults. None of them picks an
Opus- or Fable-class model for a child; the orchestrator runs on whatever the
user chose for the session.

## Codex: Terra at high effort

Every child, in every review, gets `gpt-6.1-terra` with `high` reasoning effort as
native spawn arguments. Task size or lens does not change the choice. An explicit
user model or effort for children takes precedence and applies to every child and
continuation in that review. A host that cannot run the selected model must
disclose the gap rather than silently substitute. There is no global Codex
subagent configuration to change.

`gpt-6.1-terra` is the current release's pinned choice, not a moving alias.
Future releases require a deliberate compatibility check. The older
[model study](model-study.md) covers GPT-5.6 and remains historical evidence; it
does not establish GPT-6.1 review quality.

## Claude Code: session model for the orchestrator, Sonnet for children

The review commands and orchestrator roles pin no model or effort, so the
orchestrator runs on the session's model and effort: choose them before starting
a review. Specialists, readers and challengers select the native `sonnet` alias at
`medium` effort in their role definitions. When the user names a model or effort
for them, the orchestrator passes it as the Agent call's `model` and `effort` for
every child; a model native Agent cannot select is handled through
[external specialists](../skills/super-review/references/harnesses/external.md)
or a question before substituting. Use `/status` for the session model and
`/tasks` for running children. Native user/managed settings and model
restrictions retain their precedence. A fallback must be reported.

## OpenCode and Cursor

OpenCode supports multiple providers. To avoid changing provider or billing
implicitly, save one specialist model from your configured provider:

```sh
mkdir -p "${XDG_CONFIG_HOME:-$HOME/.config}/super-review"
printf '%s\n' 'YOUR_PROVIDER/YOUR_MODEL_ID' > \\
  "${XDG_CONFIG_HOME:-$HOME/.config}/super-review/opencode-specialist-model"
```

Use an actual model ID from `opencode models`. An environment variable overrides
that file for one launch: `SUPER_REVIEW_SPECIALIST_MODEL=provider/model-id`.
The launcher passes the selection through native OpenCode configuration. It
refuses to launch without a selection. If running OpenCode directly rather than
through the launcher, set that environment variable yourself.

For Cursor, leave specialists on the chat model or request an override directly:

```text
/super-review Review my local changes. Use <Cursor model ID> for subagents.
/super-review Проверь этот PR. Для subagent используй <Cursor model ID>.
```

The override applies to all specialists and continuations in that review, not the
orchestrator. An explicit return to the parent's model restores `inherit`; a new
review defaults to inheritance unless the user carries the choice forward.
The adapter checks the exposed native Task selector, applies a supported choice
in launch configuration, and reports unsupported selection or observed fallback
instead of silently substituting. A prompt cannot itself change a model or
bypass Cursor's plan/admin restrictions. See [Cursor setup and capability limits](cursor.md).
Native end-to-end Cursor model routing has not been measured by this project.

## Google Antigravity

All twelve child roles default to **Gemini 4 Neon / Medium**, slug
`gemini-4-neon-medium`, while the current chat stays on the user's selected
model and effort as the architect. Using `medium` reasoning by default avoids
unnecessary `xhigh` cost on workers; when the user explicitly asks to change
worker reasoning effort (such as `low`, `high`, or `xhigh`), the adapter keeps
Gemini 4 Neon and adjusts the effort (`gemini-4-neon-<effort>` or
`--model gemini-4-neon --effort <effort>`). This is a profile choice, not
measured equivalence to Sonnet/medium or Terra/high. See
[selection evidence](antigravity-model-selection.md).

Role files retain `model: inherit` because Antigravity CLI (`1.5.9` to `1.5.21`)
accepts only model tiers (`inherit`, `flash_lite`, `flash`, `pro`) in subagent
frontmatter and rejects concrete slugs. When the current chat already matches
the requested worker model and effort (or a live native child selector accepts
the exact slug), workers run through native `invoke_subagent`. When the parent
runs a different model or effort, workers launch as isolated read-only headless
`agy` processes with `--model` (never combining an effort-suffixed slug with a
conflicting `--effort`), `--output-format stream-json` (or `json`),
`--disable-slash-commands`, and ephemeral read-only `--settings`. `flash`, `pro`
and composite `Orchestrator (Neon/Carbon/Argon)` modes do not prove a
`gemini-4-neon-medium` selection. If neither native matching/selection nor
headless `agy` can satisfy the model or effort, stop affected launches and ask
for an explicit choice; never silently substitute or change the parent.

An explicit user specialist model/effort replaces the default for that review,
including continuations; new reviews return to `gemini-4-neon-medium` unless
carried forward. Effective identity is verified from `stream-json` `init.model`
or native metadata when exposed and remains unverified otherwise; a reported
mismatch stops further affected dispatch. See [setup and limits](antigravity.md).
Native routing and comparative review quality remain unmeasured.
