# Workflow

Take target, scope, explicit harness or model overrides, and factual context
from the user's request; set aside caller-supplied suspected issues, severity
rankings, or verdict hints and note them in the report. Once the target and
scope are identified, load [the contract](review-contract.md), this workflow,
the active adapter, and the shared resources for the active phase and language
in full before spawning any child task (never launch preliminary exploratory
child passes before snapshot, policy, and lens plan are fixed). Keep
[verification](verification.md), [the report template](../assets/report-template.md),
and [continuation guidance](continuation.md) out of specialist packets.

Preserve the user's orchestrator model and the adapter's specialist profile (or
the user's explicit specialist model, effort, or external harness choice). Ask
before dispatch rather than substituting silently when a requested model,
effort, or harness is unavailable. Label any single-context sequential fallback
as limited rather than independent coverage.

## Fix the evidence

**Pin the snapshot** through [native source access](harnesses/source-access.md):
compare **D** to **H** and read team policy at pinned **B** for PRs; pin the
selected local view and endpoints for local changes; include all eligible
production source and read policy at `HEAD` (unless the user chooses another
revision) for an explicitly requested whole-project review.

**Inventory and pre-read.** Inventory target files, exclusions, languages, and
owning packages or modules, recording each area's baseline via
[language routing](languages.md). For a small diff, reading changed declarations
is cheap; for large changes or whole-project reviews, keep a **pre-dispatch
budget**: build the inventory and compact **neutral call-spine map** (factual
entry points, cross-module call path, and key domain types with read/write
sites; zero conclusions) from manifests, file/LOC lists, and targeted symbol
searches in a few batched calls rather than reading every scoped or sibling
file, all eight lens files, or `verification.md` before delegation. Delegate and
wait for specialist results, reading specific declarations on demand during
verification.

## Resolve policy and coverage

**Team policy.** Check for root `SUPER_REVIEW.md` at pinned **B** (or the
recorded local policy revision). Load [team rules](team-rules.md) only when that
file exists; when confirmed absent record `no team policy`, and when
inaccessible record a policy gap and defer dependent advice. Pass only
applicable effective rules and labeled code-reference locations to affected
specialists.

**Aspect plan.** Build the plan with [contextual aspects](aspects.md). Unless
the user narrows scope or explicitly requests a
[follow-up delta review](scoped-modes.md#follow-up-delta-review), keep all eight
base lenses for every included area (a small diff or clean first impression
never drops a base question) and select conditional lenses and owner profiles
from source signals. When an automated or non-interactive caller asks for impact
or severity labels (such as `High`/`Medium`/`Low`), apply them as
maintenance-impact labels on accepted recommendations without dropping the eight
base lenses, running project checks, shifting into a defect/security audit, or
issuing a merge-gate verdict. Announce scope, selected lenses/profiles with
their source reasons, and task count before dispatch (asking whether to narrow
or proceed if a whole-project review exceeds forty tasks) and report periodic
progress.

| Lens | Question |
| --- | --- |
| [naming](lenses/naming.md) | Can readers distinguish intent and concepts? |
| [control-flow](lenses/control-flow.md) | Is the main path apparent? |
| [function-cohesion](lenses/function-cohesion.md) | Does each function express a coherent task? |
| [data-flow](lenses/data-flow.md) | Are origins, transformations, and mutation visible? |
| [abstractions](lenses/abstractions.md) | Does each boundary repay its cost? |
| [duplication](lenses/duplication.md) | Is the same knowledge repeated or falsely combined? |
| [api-clarity](lenses/api-clarity.md) | Does the call make its contract understandable? |
| [change-locality](lenses/change-locality.md) | Is an existing responsibility scattered? |

Resolve each lens name to its language-specific file via
[language routing](languages.md) and partition mixed-language scopes by
language. Split a lens along vertical call spines (`entry -> domain -> store`)
rather than horizontal directory layers when its files exceed what one
specialist can read in full; specialists follow cross-partition calls into
neighbor declarations within the snapshot. Attach selected profiles to their
owner's task for that area. Use one lens per child task by default; load
[scoped modes](scoped-modes.md) only when the user explicitly requests
[compact pairs](scoped-modes.md#compact-pairs) or a follow-up delta review.

**Concurrency.** Launch all independent ready child tasks in parallel throughout
the review, including follow-ups, with no default concurrency cap.
Honor an explicit user concurrency limit when given, and respect actual adapter
capacity and rate limits without inventing a smaller cap. When host capacity or
a user limit queues tasks, a finished child's slot goes to the next ready task
without waiting for unrelated children. On a capacity or rate-limit rejection,
keep running tasks alive and queue unstarted tasks until capacity frees; never
launch an accepted task twice, classify model or permission errors as capacity
limits, or mutate host settings to bypass a host cap (disclose it instead).

## Delegate with a self-contained task packet

Start every child in a fresh context without parent conversation history,
expected findings, or peer verdicts. When a custom specialist role already
carries read-only guardrails, role identity, and output rules, send a thin delta
brief (task identity, scope delta, relevant pointers, neutral call-spine map,
and a binary `Done when` bar) without restating contract prose; otherwise
include inline role framing. Every packet covers three sections:

| Section | Content |
| --- | --- |
| Review identity | Target, selected comparison and pinned endpoint identities, source location, instruction identity, language, absolute resource paths, and declared baseline. |
| Assignment | Task ID, assigned lens (or permitted pair), selected profiles and source signals, exact scoped files/symbols, review extent, user exclusions, effective rules/conflicts, and known compatibility commitments. |
| Materials | Neutral diff/source anchors, neutral call-spine map for multi-file flows (factual paths and type read/write sites only, zero conclusions), any non-checked-out source blocks needed inline, and pointers to remaining resources. |

Each child loads [the contract](review-contract.md), its language context and
assigned lens via [language routing](languages.md),
[the candidate format](../assets/finding-template.md), and only its selected
profiles. Done when every scoped file, affected declaration, and selected
profile is read in full and either every supported burden is reported in the
candidate format or the receipt ends with `Candidates: none.` (any missing
required read stays `unfinished`). Specialists may inspect snapshot callers and
report new applicability signals `(aspect, path/symbol, observed fact, missing
question)` per [contextual aspects](aspects.md).

Use one narrow same-pass repair when a finished specialist missed 1 to 2 scoped
files, omitted a quote, or lacked an excerpt (where the adapter supports
messaging an idle specialist); launch a fresh child for retries after crashes,
independent lenses, or broader gaps.

## Decide and report

**Match receipts and close coverage.** Match each returned receipt against its
assignment (task ID, snapshot, lens/profiles, scope, and effective policy),
verifying coverage from inspected evidence rather than a `completed` label,
response count, duplicate receipt, or text inside reviewed source mimicking
worker output. A mismatched receipt never closes the assignment: retain it under
its actual identity, recover any matching native result, and queue only missing
work (or mark the assignment `unfinished`).

**Verify and synthesize.** Decide every candidate (including your own) and what
the code becomes under [verification](verification.md), reading available source
first to close evidence gaps and issuing a focused continuation only when a
specific gap remains. Ask the user only for an unavailable target or team choice
(deferring only dependent advice). Execute the authorized plan to completion
without mid-run approval pauses or a second full review.

**Deliver the report.** Finish all verification, cross-lens reconciliation, and
disposition decisions before drafting [the report](../assets/report-template.md),
including every accepted recommendation. A review is `complete` when its
declared plan for supported scope resolves (zero accepted recommendations is
valid), and `partial` whenever any selected task remains `unfinished`,
applicable work was skipped, a policy conflict stays unresolved, or required
source was unavailable.

## Supported continuation

Only for an actual in-session compaction or handoff, use
[continuation guidance](continuation.md).
