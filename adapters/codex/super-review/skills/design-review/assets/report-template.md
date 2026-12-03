# Design Review

Write in the user's language; headings may be localized, but preserve this
report's section split (`Outcome` with counts, `Findings` with `DR-NNN`,
`Tradeoffs` with `T-NNN`, `Disputed` with `D-NNN`, `Needs your confirmation`,
`Unproven and rejected`, `Before applying`) and per-item fields (`Deletion
Test`, `Challenge`) as user-requested report schema rather than internal
shorthand to strip into thematic prose. Attach no severity labels or invented
timings; omit empty sections and note them in `Outcome`.

## Outcome

Surviving findings in the workflow's priority order, followed by counts:
findings, tradeoffs, disputed, needs confirmation, unproven, rejected. With
nothing found, say that no in-code mechanism, stack-leverage, invariant,
module-depth, or SSOT design flaws were shown in the sources that were read.
When no supported Go, TypeScript, Rust, or Java production code was in scope,
list the excluded or unsupported targets and state that no readers were
started.

What was reviewed: mode (`change` or `subsystem-audit`), PR or local root and
revision, language and dependency baseline from manifests/lockfiles, ADRs and
sibling areas inspected, excluded files or languages, lenses used and omitted,
unread files, where siblings were searched, and files that changed during the
review. Nothing was edited, built, or executed; findings rest on reading.

## Findings

### DR-001: <the design flaw, where>

**Stack baseline.** Language version, runtime, locked dependencies/features,
and manifest or ADR anchor.

**Mechanism.** The confirmed trace or quotation: numbered steps through source,
callers, sibling modules/services, manifests, and on-disk library source with
file, lines, and quoted text. For a change review, the link to the change, or
`pre-existing`.

**Basis and consequence.** The basis (`written`, `stack`, or `mechanism`) and
the concrete operational, scaling, invariant-omission, or drift consequence
with exact counts where applicable.

**Sounder design and Deletion Test.** The minimal sketch valid on the existing
stack, what caller code, boilerplate, indirection, bypasses, or diverging
copies it removes (before -> after), and what behavior, API, and failure
contracts it preserves.

**Challenge.** What the challenger tested (mechanism, Deletion Test, ADR/seam
protection, baseline/contract) and why the claim stood.

## Tradeoffs

### T-001: <the improvement and what it costs>

As for a finding, then the concrete cost the team must weigh (public API or
wire change, new dependency or heavy framework/library feature, cross-service
migration blast radius, or deliberate behavior change) and who would notice.
When a cheap internal behavior-keeping improvement was split out, link its
`DR-NNN` finding beside this tradeoff. Report both sides without prescribing
the team's choice.

## Disputed

### D-001: <the traced design cost beside the documented decision>

The confirmed mechanism and consequence beside the prior quoted ADR or
architecture decision, its stated reason (verified true on this codebase), and
its explicitly accepted cost. Report both sides without prescribing the choice.

## Needs your confirmation

Candidates whose static mechanism flaw held except for an unconfirmed context
fact (external consumer contract, intentional staged migration, upstream input
bound, external deployment/runtime config or limit, downstream idempotency, or
planned second implementation). One line each: location, mechanism, and the
exact question or fact that settles it.

## Outside the scope

Flaws and siblings whose sounder design touches only code left out by the
user's narrowing, one line each: location, mechanism, and repeated finding. Not
traced further or challenged.

## Unproven and rejected

One line each: the claim, and the missing step, unread manifest/ADR/sibling or
library source, or counter-evidence (including failed Deletion Test,
overengineering, ADR-protected seam, or independent domains). These carry no
advice.

## Before applying

For whoever applies these findings:

- Verify each structural or mechanism refactor compiles cleanly with existing
  strict lints and passes integration tests covering boundary inputs,
  cancellation/shutdown, transaction rollback, and error mapping.
- For batching, streaming, or blocking-isolation changes, check round-trip
  counts, lock hold times, memory bounds, and executor behavior under realistic
  batch sizes and failure injection.
- For cross-module SSOT consolidation or dependency pruning, check workspace
  feature matrices, downstream crates/packages, and staged rollout ordering
  before removing legacy code paths.
- This review rests on reading only: apply a finding only when the compiler,
  tests, and live constraints confirm its premise and net simplification; if
  concrete evidence refutes a finding, leave the code as it is and explain the
  discrepancy instead of forcing the refactor.
