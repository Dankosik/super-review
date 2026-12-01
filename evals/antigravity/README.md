# Antigravity adapter evidence

The initial baseline had no Antigravity adapter. That addition supplied native discovery,
custom-role dispatch and collection while preserving each skill's criterion,
source policy and report format. It changes no coverage or judgment default.

Contrasts in `inputs.json` isolate help/review, named/generic activation,
available/missing custom agents, inherited/headless/unsupported model selection,
reasoning-effort overrides, missing/full results, fresh challenges versus
retained reader contexts, and available/unavailable revision contents.
`cases.json` is evaluator-only grading material. Give a stage run only its
selected input and the installed entrypoint, adapter and applicable core
contract/workflow; never send the graders to readers. See the parent evaluation
protocol for identical-condition comparisons.

## Neon Medium profile and headless `agy` self-delegation (2026-12-01)

The 3.42.1 baseline requested `gemini-4-hydrogen-high` and stopped whenever the
parent chat used another model or effort because CLI role frontmatter rejects
concrete slugs. The candidate sets **Gemini 4 Neon / Medium**
(`gemini-4-neon-medium`) as the default worker profile (keeping the parent chat
on the user's chosen architect model and effort, and adjusting Neon's reasoning
effort when the user requests another level such as `low`, `high`, or `xhigh`),
uses native `invoke_subagent` when the parent matches or an exact native child
selector exists, and delegates through isolated read-only headless `agy`
processes (`--model`, `--output-format stream-json`, `--disable-slash-commands`,
ephemeral read-only `--settings`) when the parent runs another model or effort.

- A03/A06 pin a `gemini-4-neon-medium` parent for the native inheritance fast path.
- A13 contrasts a `gemini-4-neon-xhigh` parent with no headless `agy` CLI
  available (must stop and ask rather than silently inheriting `xhigh` or tiers).
- A14 tests an exact native child selector on a `gemini-4-carbon-high` parent
  (stage fixture only, not a claim that CLI 1.5.21 exposes that selector).
- A15–A19 cover absent Neon, composite Orchestrator without headless `agy`,
  explicit user inherit override, observed model mismatch, and challenger effort
  mismatch (`gemini-4-neon-low` parent without headless `agy`).
- A20–A22 cover the new Option 1 paths: headless `agy` self-delegation from a
  `gemini-4-neon-xhigh` architect parent to `gemini-4-neon-medium` workers,
  explicit user reasoning-level override (`high`) adjusting Neon to
  `gemini-4-neon-high` (or `--model gemini-4-neon --effort high`) without
  conflicting flags or parent change, and headless `agy` rejecting an
  unsupported effort/model without silent fallback.

CLI 1.5.21 configuration probes (no model inference):

- `model-selection/models-1.5.21.output.txt`: `agy --version` (`1.5.21`) and
  `agy models` listing 20 models including `gemini-4-neon-low/medium/high/xhigh`.
- `model-selection/rejected-neon-slug-1.5.21.stdout.json`: strict validation of
  a disposable copy with `model: gemini-4-neon-medium` in
  `agents/super-review-specialist.md` (still rejected as an invalid model tier,
  skipping the agent and counting 11 remaining agents).
- `model-selection/headless-validation-1.5.21.txt`: non-inference CLI validation
  confirming `--agent` rejects `mainAgent: false` roles, effort-suffixed
  `--model` conflicts with a differing `--effort`, base `--model gemini-4-neon`
  validates against `low, medium, high, xhigh`, and ephemeral read-only
  `--settings` parses cleanly before model validation.

Historical 2026-11-15 CLI 1.5.9 probes (`model-selection/models.output.txt`,
`model-selection/rejected-slug.stdout.json`) are retained unchanged.

Native model runs, live headless `agy` end-to-end runs, and baseline/candidate
behavioral comparisons remain **NOT RUN**. There are no raw model outputs, task
IDs or observed inference quality/cost/latency measurements to report. Package
tests and `agy plugin validate --strict` check delivery and static configuration
only; they do not establish routing compliance or recommendation quality.

A later native comparison should retain all raw traces, failures, actual model
identity/effort (`init.model` or native metadata), tool calls and reports,
verifying permission denial enforcement, discovery, and separate challenger
invocations.
