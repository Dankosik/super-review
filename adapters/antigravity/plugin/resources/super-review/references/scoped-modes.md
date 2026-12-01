# Scoped review modes

Load these branches only when the user explicitly requests a compact review of a
small change or a follow-up delta review.

## Compact pairs

When the user explicitly asks for a compact review (and only then), assign one
specialist a related pair of lenses on a small area (about 300 changed
production lines or fewer in one package or module, or a package or module of
about 1,000 lines reviewed whole; larger areas keep one lens per task):

| Task | Lenses |
| --- | --- |
| 1 | naming with api-clarity |
| 2 | control-flow with function-cohesion |
| 3 | abstractions with duplication |
| 4 | data-flow with representation, when selected |
| 5 | change-locality with placement, when selected |
| 6 | rationale with conventions, whichever are selected |
| 7 | logic, when selected |

Run any lens whose partner is unselected alone. A paired specialist executes
each lens's full pass and reports each lens's coverage separately, and the
report marks the pair. Single-lens tasks remain the default.

## Follow-up delta review

Use this scoped path only when the user explicitly requests a follow-up check
after fixes from a prior review, supplying the prior report (or prior reviewed
commit) and subsequent fix commits (`prior_head..new_head`). Pin both endpoints,
scope strictly to files and symbols touched in the fix delta plus affected call
seams, and verify two things: whether previously accepted recommendations landed
cleanly, and whether the fix delta introduced new clarity or structural burdens.

Keep previously rejected or deferred candidates closed unless the fix delta
invalidated an assumption they depended on; do not re-audit unchanged files from
scratch. On small fix deltas (about 300 changed production lines or fewer),
[compact pairs](#compact-pairs) may be used by default while keeping separate
per-lens coverage reporting.
