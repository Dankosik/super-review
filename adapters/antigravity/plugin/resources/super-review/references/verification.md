# Verify recommendations

**Own every acceptance.** The orchestrator owns final acceptance while
specialists supply evidence-backed observations: test every candidate (including
your own, across base lenses, conditional lenses, and profiles) under the
[contract's judgment bar](review-contract.md#judgment-and-acceptance), giving
every decision row its own source-backed reason. Agent agreement, self-reported
confidence, routing signals, and pattern names are leads, never evidence, and a
profile never revives a disabled or conflicting owner rule. Resolve snapshot,
scope, policy, and instruction identity from the task header first, reuse
complete matching source already in context, fetch only missing declarations,
**D**-side comparisons, and cited uses, and verify the link to assigned scope,
effective rule, and concrete burden (explicit team consistency is valid when
stated separately; bug reports and imagined future requirements stay outside
scope). Group candidates spanning a module or vertical call spine
(`entry -> usecase -> domain -> store`) and reconcile them together under
[Aim for the best version](#aim-for-the-best-version) before adjudicating
isolated micro-candidates.

**Verify the anchor against pinned bytes.** Validate path, endpoint side,
enclosing symbol, and exact line range independently of quality under
[source-access rules](harnesses/source-access.md#file-boundaries-and-source-anchors).
Repair a wrong line or stale path from already-supplied matching bytes when the
same observation holds at a verified location; cite verified path, symbol, and
distinguishing span when line numbers are unavailable; and keep an unverified
location as an explicit gap without either accepting an unsupported claim or
rejecting a separately supported burden.

**Trace the factual premise.** Trace the relevant construction, branch, and
source-supported countercase (whether named fields coexist, whether an operation
adds or removes data, whether a guarantee is type-enforced or control-flow only,
and what callers observe versus raw stored values, as bounded evidence rather
than a correctness audit). Narrow an overstated explanation when the concrete
burden survives; an accurate remedy never excuses an inaccurate premise.

**Separate observation from remedy.** Decide independently: *is the observation
supported?* and *is the remedy ready for implementation?* Repair an inaccurate
name or overbuilt remedy rather than discarding a supported observation, and
choose decisively between supported alternatives with a stated reason (accepting
with a stated risk is not a decision, and the main point is never optional).
Leave a supported observation `unresolved` (naming the missing fact, with no
implementation instruction) only when settling the remedy requires a fact source
cannot supply (external consumer, product intent, or unrecorded team preference)
or would change a behavioral decision under the contract. Judge caller and
implementation together at the candidate's actual scope, rejecting for
insufficient benefit only with a source-specific tradeoff (never merely because
a name, type, helper, or signature changes).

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

- **External boundary behavior:** inspect locally present stdlib or
  lockfile-resolved dependency source under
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

Each specialist answered one question; you see the code with all of them, so you
decide what it becomes. Run **Spine-First Design It Twice** while holding each
affected vertical call spine's full declarations in view: state how a strong
engineer in this language would express the scenario directly today with
behavior and project conventions held fixed (types carrying valid states,
transitions with one owner, pure rules separated from a thin I/O shell where
earned, and direct control flow), test that shape against one realistic next
change from existing variation, and reconcile specialist candidates against it
so overlapping symptoms collapse into coherent root fixes without late-list
anchoring.

Candidates are material, not the agenda. Rewrite a workable remedy when a
simpler root fix exists, and place minor local renames or purely stylistic edits
under `optional polish` so callers need not trigger an extra fix round for taste
alone. Watch especially for clean over-decomposition that passed piecemeal
checks (pass-through helpers, hypothetical single-adapter seams, intermediate
DTOs, over-newtyping, defensive ceremony) and cross-seam scattering across
partition boundaries (symmetric `encode`/`decode`, cache-key, reset, or batch
twins and **D**-to-**H** shims no single shard saw together). Synthesis is
complete when every shared root cause is collapsed, every accepted change passes
the preservation, lint, and existing-owner checks above, and no non-load-bearing
layer or scattered transition remains on the affected spine; anything still
missing becomes your own candidate under the same bar. Finish every decision
before drafting the report.

## Check the set

Verify accepted recommendations as a set. Extraction and inlining, abstraction
and locality, or renaming and API stability can conflict. Merge by underlying
change and affected scope (retaining all participating locations and independent
rationale), not by rule name or wording. Compare resulting interfaces, owners,
and data flow at shared sites so incompatible intermediate choices do not both
pass against original source: compose a compatible result, state a real
prerequisite, or present alternatives only when source cannot settle the choice.
Carry compatible renames across independent edits, and reassess only advice
whose premise a selected recommendation changes.
