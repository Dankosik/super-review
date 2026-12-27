# Workflow

You own coverage and the final recommendations. Use the user's target,
scope, explicit model or harness choices and factual context. Set aside
suspected issues, severity rankings and verdict hints and disclose them in
the report.

Read [the contract](review-contract.md), this workflow, the active adapter
and shared resources for the active phase and language in full before
spawning any child. Even an exploratory task needs a fixed snapshot,
policy and lens plan. Keep [verification](verification.md),
[the report template](../assets/report-template.md) and
[continuation guidance](continuation.md) with the orchestrator.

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

**Pre-dispatch budget.** Establish target files, exclusions, languages,
owning packages or modules and each area's [baseline](languages.md). A
multi-file flow needs a **neutral call-spine map** showing entry points,
cross-module calls and where the key domain types are read or written.
Leave conclusions to the reviewers.

Read enough declarations and diff context to assign the right questions.
For large changes or whole projects, use the inventory and targeted source
to plan coverage. Avoid duplicating the full review in the parent's context.
Wait for specialist results, reading specific declarations on demand to
verify them.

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
| [naming](lenses/naming.md) | Which meanings can a reader confuse in context? |
| [control-flow](lenses/control-flow.md) | Can a reader follow the main path, exits and recovery? |
| [function-cohesion](lenses/function-cohesion.md) | Which steps belong to the function's task? |
| [data-flow](lenses/data-flow.md) | Can a reader trace a value's origin, transformations and ownership? |
| [abstractions](lenses/abstractions.md) | What work or knowledge does a boundary save its consumers? |
| [duplication](lenses/duplication.md) | Which decisions have multiple implementations or share one falsely? |
| [api-clarity](lenses/api-clarity.md) | What must callers know or arrange beyond what the call expresses? |
| [change-locality](lenses/change-locality.md) | Which edits must travel together, or change here for unrelated reasons? |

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

Give every child a fresh context window with no parent conversation,
expected findings or peer verdicts. A specialist should be able to complete
the task from its role, brief and accessible materials alone. Include the
completion criteria below and supply role, read-only limits and output
requirements inline wherever the native role lacks them.

| Section | Content |
| --- | --- |
| Review identity | Target, selected comparison and pinned endpoint identities, source location, instruction identity, language, absolute resource paths, and declared baseline. |
| Assignment | Task ID, assigned lens (or permitted pair) and its question grounded in the scoped declarations or uses, selected profiles and source signals, exact scoped files/symbols, review extent, user exclusions, effective rules/conflicts, and known compatibility commitments. |
| Materials | Neutral diff/source anchors, neutral call-spine map for multi-file flows (factual paths and type read/write sites only, zero conclusions), any non-checked-out source blocks needed inline, and pointers to remaining resources. |

When questions overlap, distinguish the evidence each brief asks for.
For example, duplication asks who defines a rule and where else it is
implemented. When both lenses cover the same area, give change-locality
this distinction: trace what else must move together, even across unlike
implementations. If the entire observation is a copied rule, pass its
sites and shared decision as a signal for the parent to check. Keep a
full candidate when coordinated edits reveal an independent cost. Never
assume a peer found a site. Without the matching duplication pass,
change-locality covers the full question independently.

Each specialist reads [the contract](review-contract.md), the assigned
[language context and lens](languages.md), only the selected profiles and
[the candidate format](../assets/finding-template.md). Coverage requires
every scoped file, affected declaration and selected profile in full.
Missing reads stay `unfinished`. The specialist returns every supported
burden or ends the receipt with `Candidates: none.` New
[applicability signals](aspects.md) may come from the snapshot or callers.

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

**Verify and synthesize.** Apply [verification](verification.md) to every
candidate, including your own. Resolve evidence gaps from available source.
Use a focused continuation only for a specific remaining gap. Ask only for
an unavailable target or team choice and defer only dependent advice.
Finish the authorized plan without mid-run approval pauses or a second
full review.

**Deliver the report.** [The report](../assets/report-template.md) is ready
when all candidates have decisions, recommendations agree across lenses
and every accepted change is included. Mark it `partial` for unfinished
tasks, skipped applicable work, unresolved policy conflicts or unavailable
required source. A resolved plan for supported scope is `complete` even
with zero recommendations.

## Supported continuation

Only for an actual in-session compaction or handoff, use
[continuation guidance](continuation.md).
