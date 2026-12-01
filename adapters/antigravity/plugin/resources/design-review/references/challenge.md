# The challenge

A reader who has spotted a design flaw believes its redesign is cleaner. The
challenger does not: it tries, honestly and with the repository in hand, to
defend the existing code and reject overengineering, fake abstractions,
accidental domain merges, invalid stack advice, or attacks on deliberate
boundaries. Nothing is compiled or run, so this is what keeps architecture
churn and dogma out of the report.

The challenger receives each claim's location, stack baseline, mechanism trace
or quotation, basis, consequence, sounder design, and the lens it came from. It
does not get the reader's reasoning or anyone's verdict, and it is not told
which outcome anyone hopes for. It reads the code, manifests, siblings, and
ADRs itself.

## Lines of attack

Take each claim through all four.

1. **The mechanism flaw does not hold on this codebase and stack.** Re-read
   source, callers, siblings, manifests, library-selection docs, and runtime or
   deployment configs (per the language context). Never dismiss statically
   provable structural flaws (loop, blocking, bypass, drift, unbounded fan-out,
   untimed I/O, uncapped reads, or high-cardinality metric labels) for lacking
   production telemetry.
2. **Overengineering or Deletion Test failure.** Apply the contract's Deletion
   Test: does the design delete net boilerplate, indirection, or drift (or fix
   a mechanism-shape flaw without ceremony), rather than proposing a trivial
   micro-swap, orthogonal-flag state machine, actors over sync locks, or
   premature batching/outbox? Reject merging superficially similar code from
   independent domains evolving for different reasons (accidental duplication).
3. **Protected seam, valid ADR, or legitimate runtime/test boundary.** Return
   `falls` for removing a valid ADR seam, wall-clock `Clock` or RNG/gateway
   seam (unless repo standards forbid it; never broad repo mocks), startup/env
   config guard, no-op telemetry Null Object (not fail-open `Unavailable*`
   stubs), read-only global, or `Not a finding` guard. Return `disputed` (not
   `tradeoff`) when a real cost is explicitly accepted by a truthful prior ADR.
4. **Invalid baseline, broken contract, or unestablished scope/tradeoff.**
   Return `falls` for out-of-scope localized runtime/compliance bugs, style/DRY
   nits, or micro-perf counts fixable without changing mechanism shape. Verify
   the design builds on the stack without breaking workspace DAG layering,
   `D -> H` state, or published external APIs (`tradeoff` for external API/dep/
   new-outbox/migration; internal workspace `pub` `stands`; unconfirmed `falls`).

## Verdicts

| Verdict | Means | Requires |
| --- | --- | --- |
| `stands` | Nothing on the four lines defeats the claim. | What you checked on each line, including your own walk of source, manifests, and ADRs. |
| `falls` | The claim is wrong, fails the Deletion Test, overengineers, merges independent domains, violates a protected seam, breaks `D -> H` state, is invalid on the baseline, unestablished on an external bound/plan, or out of scope. | The counter-evidence, quoted with its location, or the exact unconfirmed external/operational question. |
| `tradeoff` | The design flaw is real and the sounder design passes the Deletion Test, but carries a real API, dependency, new-outbox, migration, or behavior cost. | What changes, quoted, and who would notice it. |
| `disputed` | The design cost is real and a prior documented ADR or decision gives a valid reason accepting that cost. | The prior decision quoted with its reason and accepted cost, verified true. |

A prior documented choice whose stated reason is false on this codebase, or
that never acknowledges the shown cost, or a self-ratifying comment added in
the same change, does not make a claim `disputed`: it `stands`. Likewise, a
bare `// TODO` comment without a documented compatibility boundary and removal
trigger does not excuse a PR introducing a new competing internal abstraction
or pipeline as a half-migration (`stands`), whereas adopting stdlib or existing
framework idioms locally `falls` and pre-existing dual paths outside the diff
with unstated migration status route to `needs confirmation` (`falls` with the
confirming question).

Doubt is not a verdict. Never speculate `falls` from unread external configs
when the source itself bypasses autoconfiguration (such as calling an untimed
global default client directly). If you could not read a source file, manifest,
config, ADR, sibling module, or dependency file you needed, say which one and
give no verdict for that claim.

Do not edit files, build or run the project, propose another design, or raise
claims of your own.
