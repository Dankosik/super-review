# Super Review

Write in the user's request language. Combine compact context/rules/coverage
when nothing is lost, and omit empty File map, Recommendations, or
Implementation order sections (state zero accepted changes explicitly). Never
cap accepted recommendations to a top-N list.

## Outcome

Lead with the clearest supported maintenance improvements (by scope and adoption
cost, not bug severity). State if none were accepted without claiming perfection
while unresolved observations remain. Name recommendations with an observable
effect (claim unchanged behavior only when none do); counts must match R
headings and the decision table.

## Context and status

Pinned target and snapshot identities per
[source-access rules](../references/harnesses/source-access.md) (PR **B**/**H**/**D**
or local root, branch, upstream drift, extent, view, endpoint identities),
version and instruction identity per
[the contract](../references/review-contract.md#instruction-identity), `complete`
or `partial`, independent or limited sequential execution, specialist
model/effort (requested vs effective where exposed), and any caller hints set
aside.

## Applied rules

Languages and compiler/runtime baselines, team policy sources/revisions (or
`no team policy`), overrides, disables, conflicts, and pinned code references
actually used.

## Coverage

Group matching scopes and reasons; distinguish `completed`, `not applicable`,
`not requested`, `not checked`, and `unfinished` per
[the contract](../references/review-contract.md#coverage) (marking compact pairs
per lens and profile-only tasks separately). List excluded tests, generated/
vendor/binary files, and unsupported languages.

| Area/files | Lens, profiles, task | Selection and actual execution | Reason or evidence |
| --- | --- | --- | --- |

## File map

| File | Reason it participates | Recommendation IDs |
| --- | --- | --- |

## Recommendations

### R-001: <concrete change>

Anchor per [source-access rules](../references/harnesses/source-access.md#file-boundaries-and-source-anchors)
(pinned path, symbol, verified lines/span; label **D**/old evidence and renames
separately). Include scope (local or cross-file), basis (rule IDs, profiles, or
convention-only), burden, transformation, keep alternative, preservation
constraints, observable effect (`none` or caller/operator/log delta plus
precondition), affected files, and candidate IDs. Add a minimal shape sketch and
compact `Next change` check (edit sites before -> after, compile-time
exhaustiveness) when the benefit is structural, locality, or exhaustiveness.
Repeat for **every** accepted recommendation.

### Optional polish

Include only for surviving minor local renames or stylistic edits when the
caller did not omit polish; mark every item explicitly non-blocking, and omit
when empty.

## Implementation order

List real dependencies, independent changes, or labeled alternatives on the
reconciled design (never chain alternatives as consecutive mandatory steps).

## Limits and decisions

Note unfinished coverage, missing context, and that behavior, bugs, security,
product requirements, and test coverage were not validated and no project checks
or edits ran. Keep unresolved observations with anchors and missing facts.

Include signals even from tasks with no candidates. For each distinct
in-scope question, give one decision with all contributing task IDs and
symbols. Split unrelated questions from one task. Count each recommendation
once.

| Candidate IDs or signal sources | Accepted / rejected / merged / unresolved | Reason or demonstrated observation and remaining gap | R-ID if accepted/merged |
| --- | --- | --- | --- |

## For whoever implements this

Close with three rules: apply only accepted recommendations (leave unresolved
items to owners); preserve stated observable effects; report and explain if any
recommendation must diverge or proves wrong rather than changing course
silently.
