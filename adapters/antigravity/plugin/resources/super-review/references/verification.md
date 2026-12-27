# Verify recommendations

**Own every acceptance.** Every candidate, including your own, needs a
source-backed decision under [the contract](review-contract.md#judgment-and-acceptance).
Check the task header against snapshot, scope, policy and instruction identity.
Reuse matching evidence and recover missing declarations, **D** comparisons
and cited uses. A profile cannot restore a disabled or conflicting rule.
Agreement, confidence, routing signals and pattern names prove nothing.

**Verify the anchor against pinned bytes.** Check path, endpoint side,
symbol and line range under
[source access](harnesses/source-access.md#file-boundaries-and-source-anchors).
Repair stale locations when the same observation holds at a verified site.
Where line numbers are unavailable, cite the path, symbol and distinguishing
span. Keep missing anchors explicit. A misplaced citation alone neither
disproves a burden supported elsewhere nor justifies accepting a claim.

**Signals.** Check each in-scope question against source even if the
assigned specialist returned no candidates. A signal supplies a lead.
If it reveals a supported burden, judge it as your own candidate.
Otherwise give the counterevidence or the exact missing fact.

**Shared evidence.** Verify common facts once. Group by the decision in
question, even when sources name different callers. Keep distinct costs
and constraints on the same lines. A sound observation can survive a
rejected remedy.

**Verify the observation.** Can a reader follow the construction, branch
and strongest counterexample through to the actual caller? Check what can
coexist, what changes and which guarantees rely on control flow alone.
Correct an overstated premise even when the remedy works. Tie the burden
to the assigned scope and effective rule. State a team convention separately
when it alone justifies the change. Stay within maintainability.

**Decide the remedy separately.** Judge the resulting operation from both
sides of the call. When work can stop partway, what has taken effect, who
owns the rest and what can the next caller rely on? Prefer a remedy that
removes a demonstrated obligation while preserving those answers. Keep
steps together when a new boundary only hides their order.

Improve a weak remedy when the observation holds. Explain the choice among
supported alternatives or the specific cost that outweighs the benefit.
A new name, type, helper or signature alone proves little. If a behavioral
decision or missing external fact prevents a choice, mark it `unresolved`
with the exact gap and no implementation instruction.

**Check preservation, project checks, and existing owners.** Verify every
preservation constraint implicated by the transformation under
[language routing](languages.md) and the active `languages/<lang>.md` context
(operation/signature, accepted inputs, error identity and first error returned,
effects, API/type contracts, ownership/mutation, cancellation and drop timing,
time precision, wire or stored bytes, and absence). Never infer equivalence from
a happy-path example or empty literal search, and claim no tested equivalence;
narrow or leave `unresolved` any advice needing a newer API or unsettled
compatibility fact. Before accepting, rewriting, or adding a remedy, verify from
read-only source:

- **External boundary behavior:** inspect the local standard library or
  dependency source selected for the reviewed build under
  [source-access rules](harnesses/source-access.md#file-boundaries-and-source-anchors)
  whenever equivalence depends on an external callee.
- **Committed project checks:** read lint configs, duplication baselines,
  generated/template markers, and CI/doc checks (read only; never run them) to
  confirm the proposed code complies.
- **Every affected use:** inspect every use of a changed type or name (including
  excluded tests), name collisions, and dead code left after removals; repair or
  reject remedies that break them.
- **Existing owners:** search the snapshot, stdlib, and declared dependencies
  whenever a remedy introduces a helper, wrapper, guard, trait/interface impl,
  or boundary glue (or when target code hand-writes one); reuse an existing
  owner, explain why a new owner is needed, or note `rationale` when a boundary
  difference requires custom code.
- **Target history and observable effects:** when target file history shows a
  name or shape was introduced recently, require a concrete burden rather than
  preference (keeping specialists unaware of history). Accept clarity changes
  that alter non-behavioral observable details (internal error text, provably
  unreachable checks, or workspace-internal non-published variants) when clarity
  is the benefit, stating the effect and any precondition explicitly; leave
  diverged-behavior copy merges and unknown-consumer public variant removals
  `unresolved` under the behavioral and compatibility rules above.

| Disposition | Record |
| --- | --- |
| accepted | Supported observation and remedy, net benefit or explicit convention, preservation constraints, R-ID. |
| rejected | Concrete counterevidence, outside scope, or insufficient benefit. |
| merged | Destination R-ID and retained candidate ID, locations and independent rationale. |
| unresolved | Supported observation or exact unverified claim, the missing fact, no implementation instruction. |

## Aim for the best version

**Spine-First Design It Twice** asks whether the proposed changes leave
the entire call path easier to understand and evolve. For each affected
path, consider the full declarations across the layers it actually spans.
Describe a direct design under the same behavior and conventions. Compare
it against one realistic next change grounded in existing variation.
Resolve shared causes across modules and lenses before isolated details.

What knowledge would move back to callers if a layer disappeared? Where
would two sites still have to change together? Check both sides of
partition boundaries, including symmetric operations, cache keys, reset
and batch paths, and **D**-to-**H** compatibility. A clean-looking helper
or type can still add a hop or scatter a transition.

Aim for one coherent change per cause. Replace piecemeal remedies when a
simpler root fix exists. Account for every remaining unnecessary layer or
scattered transition on the path, including any the specialists missed,
under the same acceptance bar. Keep minor local renames and purely
stylistic edits in `optional polish`.

## Check the set

Would the recommendations still work together? Two edits can each fit
the original source and conflict at a shared interface. Compare the
resulting owners, interfaces and data flow there. Merge by underlying
change and affected scope, retaining all locations and independent reasons.
Explain the resulting design once and keep a disposition for every candidate.

Choose a compatible result and state real prerequisites. Offer alternatives
only where source cannot settle the choice. Carry compatible renames across
independent edits and revisit advice whose premise another change alters.
