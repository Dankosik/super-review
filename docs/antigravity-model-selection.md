# Antigravity worker profile: Neon Medium with headless `agy` self-delegation

Selected on 2026-12-01 for all twelve specialist, reader and challenger roles:
**Gemini 4 Neon / Medium**, CLI slug `gemini-4-neon-medium` (base family
`gemini-4-neon`, effort `medium`). The orchestrator keeps the user's selected
chat model and effort as the architect. When the user explicitly asks to change
worker reasoning effort (such as `low`, `high`, or `xhigh`), the adapter keeps
Gemini 4 Neon and adjusts the effort (`gemini-4-neon-<effort>` or
`--model gemini-4-neon --effort <effort>`).

## Basis and limits of the profile choice

This replaces the earlier 2026-11-15 `gemini-4-hydrogen-high` default with the
strongest currently available Gemini 4 family model (`gemini-4-neon`) capped at
`medium` reasoning by default so workers avoid unnecessary `xhigh` latency and
quota cost while still letting the user raise or lower worker reasoning on
demand. This is an engineering profile choice, not a demonstrated equivalence to
Claude `sonnet`/`medium` or Codex `gpt-6.1-terra`/`high`, and no comparative
review-quality, latency or cost result exists yet.

`low`, `high` and `xhigh` are explicit user-selectable Neon effort profiles, not
automatic fallbacks. Google's `Orchestrator (Neon/Carbon/Argon)` modes combine
planner and executor stages inside one session; selecting them does not
establish that a native subagent runs `gemini-4-neon-medium`.

Official sources checked on 2026-12-01:

- [Models, reasoning levels and Orchestrator](https://antigravity.google/docs/models).
- [CLI headless mode, slugs, effort and stream-json](https://antigravity.google/docs/cli/headless/).
- [CLI execution modes](https://antigravity.google/docs/cli/modes/).
- [CLI effort command and flags](https://antigravity.google/docs/cli/commands/effort/).
- [Custom agent frontmatter](https://antigravity.google/docs/subagents).
- [Permissions and settings schema](https://antigravity.google/docs/permissions).

## Native probes on CLI 1.5.21 (and historical 1.5.9)

### CLI 1.5.21 probe (2026-12-01)

1. `agy models` returned 20 models including all four Neon effort variants
   (`gemini-4-neon-low`, `gemini-4-neon-medium`, `gemini-4-neon-high`,
   `gemini-4-neon-xhigh`), Carbon, Hydrogen, Orchestrator variants, and Claude
   5.5 variants (`evals/antigravity/model-selection/models-1.5.21.output.txt`).
2. Strict native validation of a disposable copy with `model: gemini-4-neon-medium`
   in `agents/super-review-specialist.md` still rejected the slug as an invalid
   model tier (`Invalid model tier gemini-4-neon-medium. The loader skips this
   agent`), counting 11 remaining agents instead of 12
   (`evals/antigravity/model-selection/rejected-neon-slug-1.5.21.stdout.json`).
   Unknown YAML frontmatter keys (such as `effort:` or `thinkingLevel:`) are
   silently ignored by the validator.
3. Non-inference CLI validation probes (`evals/antigravity/model-selection/headless-validation-1.5.21.txt`)
   confirmed four headless constraints:
   - `agy -p --agent super-review-specialist` rejects `mainAgent: false` roles
     (`unknown agent "super-review-specialist"`), so headless workers carry
     inline read-only role framing while packaged plugin roles stay
     `mainAgent: false` for the interactive agent picker and CI validation.
   - Combining an effort-suffixed `--model` with a different `--effort` fails
     loudly (`--model gemini-4-neon-medium conflicts with --effort=max`).
   - Passing base family `--model gemini-4-neon` with `--effort` validates
     against the family's exact effort set (`available: low, medium, high, xhigh`).
   - Ephemeral `--settings` with `agentMode: ""`, `toolPermission: "request-review"`,
     `allowNonWorkspaceAccess: true`, and `permissions.allow`/`permissions.deny`
     parses cleanly before model validation (never mutating user settings).

### Historical CLI 1.5.9 probe (2026-11-15)

In the earlier local environment on CLI 1.5.9, `agy models` listed only Gemini
3.8 Flash, Claude 4.6 and GPT-OSS 120B (`models.output.txt`), and pinning
`gemini-4-hydrogen-high` in role frontmatter failed strict validation as an
invalid model tier (`rejected-slug.stdout.json`). Those raw outputs are retained
as historical evidence.

## Resulting routing rule

Native roles remain `model: inherit` (`mainAgent: false`, `subagent: true`).
When the parent chat already runs the requested worker model and effort (or a
live native child selector supports the exact slug), workers launch through
native `invoke_subagent`. When the parent chat runs a different model or effort
(for example, Neon XHigh or Orchestrator as architect while workers default to
`gemini-4-neon-medium`, or when the user asks for another worker reasoning
effort), workers launch as fresh isolated read-only headless `agy` processes
using `--model`, `--disable-slash-commands`, `--output-format stream-json` (or
`json`), and ephemeral read-only `--settings` (never `--mode plan`, which
prepends `/plan` prompts, never `--dangerously-skip-permissions`, and never
`toolPermission: "strict"`, which blocks file reads). Missing `agy` CLI or a
rejected model/effort stops affected launches for an explicit user choice.

These are configuration and CLI-validation probes, not model runs. Actual
inference model/effort traces, end-to-end headless delegation runs and
comparative raw reviews remain **NOT RUN**.
