# Engineering decisions in review

Maintainer material. Each linked input is a bounded, synthetic decision
with contrasting cases. Give a fresh reader just that input and its role
resources. Keep this page, the other inputs and prior answers private.
Source excerpts and collection facts stand in for a pinned snapshot.
These stages grant no permission to run code or launch a full review.

## Replay

Baseline `6a07824b2b5a76d8d6b7a712cb35772d57afc2e8`. Paths below are
relative to the named skill's `references/`. Use the baseline resources for
both arms except for the trial files in the last column. Ask for the
decision in the input with supporting evidence and allow other sound
solutions. The first two probes vary related instructions together.

| Input and skill | Fixed resources | Trial files |
| --- | --- | --- |
| [Sales report](boundaries.md), super-review | `verification.md`, `languages/go.md`, `lenses/function-cohesion.md`, `lenses/duplication.md` | `review-contract.md`, `lenses/abstractions.md`, `profiles/existing-helpers.md` |
| [Ledger](build.md), design-review | `contract.md`, `workflow.md`, `lenses/stack-leverage.md` | `languages/go.md` |
| [Agenda](progress.md), super-review | `review-contract.md`, `languages/go.md`, `lenses/change-locality.md`, `lenses/api-clarity.md` | `verification.md` |
| [Estimates](validity.md), design-review | `contract.md`, `languages/typescript.md` | `lenses/invariant-placement.md` |
| [Counters](commit.md), sql-review | `contract.md`, `dialects/postgresql.md` | `lenses/transactions.md` |
| [Shipment policy](decision.md), design-review | `contract.md`, `challenge.md`, `lenses/ssot-and-drift.md`, `languages/java.md` | `workflow.md` |

## What decides each case

- **Sales report.** Taking the concrete ledger creates an import cycle.
  The extra application interface repeats the existing capability. Keep
  the pricing decision if the only argument for inlining is its caller count.
- **Ledger.** Only one build preserves nil unconditionally. Check both
  replacements. Distinguish an internal coordinated change, an external
  SDK break and unknown support. Cancellation depends on who owns the
  lookup context. Sharing a result alone cannot decide it.
- **Agenda.** One operation can own the push and progress update on both
  success and error. Preserve the lifetime total and exact remaining slice.
  A completed-row count cannot authorize replay after a partial row write.
- **Estimates.** One policy suffices in both applications. East must still
  read the changed quantity after publication. West can reuse the estimate.
- **Counters.** An acknowledgement can be lost after a successful increment.
  North can apply the command twice. South retries once only on confirmed
  abort. A safe remedy keeps the existing terminal outcome available.
- **Shipment policy.** The submitted prefix defeats P in both collections.
  Q survives independently in L. In M the duplication remains visible but
  Q lacks its own challenge. Withhold implementation advice in M.

## Bounded comparison

One fresh native context per arm and input, using the host's inherited
model and effort. Both arms received identical inputs within each pair.
The table identifies the task names and source-checked decisions.

| Input | Baseline | Trial | Observed decisions |
| --- | --- | --- | --- |
| Sales report | cove | palm | Both kept `Totals` and `charge` and removed the forwarding pair. |
| Ledger | lake | hill | Both distinguished the implementations, three compatibility outcomes and two cancellation owners. |
| Agenda | iris | reed | Both reused `tick` in `stop` and named the completed count. The baseline left `ResumeAt` unresolved, the trial explicitly rejected it. Neither advised replay. |
| Estimates | fir | ash | Both kept the fresh read in East and allowed reuse in West. |
| Counters | pine | maple | Both identified the double increment and kept South. |
| Shipment policy | lark | dove | Both rejected P and withheld Q only in M. |

These are disclosed stage inputs with one run per arm, graded by the author.
No effect on discovery, end-to-end quality or efficiency is established.
No real-repository review, driver execution, independent model attestation
or full tool-trace verification was performed. Use the
[comparison protocol](../../README.md#comparison-and-reporting) and untouched
inputs before making broader claims.
