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
   source, callers, siblings, manifests, and runtime/YAML/Dockerfile configs
   yourself (bounded `ctx`, YAML timeouts, unpinning runtime JDKs). Never
   dismiss statically provable loop, blocking, bypass, or drift flaws for
   lacking production telemetry. Unbounded fan-out, untimed I/O, uncapped
   reads, and high-cardinality metric labels need no telemetry either.
2. **Overengineering or Deletion Test failure.** Does the proposed design
   delete net boilerplate, indirection, or drift, or add ceremony (e.g.,
   collapsing orthogonal flags into a state machine, replacing a simple sync
   lock with actors/channels, or adding premature batching or outbox tables)?
   Reject merging superficially similar code from independent domains evolving
   for different reasons (accidental duplication).
3. **Protected seam, valid ADR, or legitimate runtime/test boundary.** Return
   `falls` for removing a valid ADR seam, a non-deterministic test seam
   (wall-clock `Clock`, RNG, external gateways; not broad repository mock
   interfaces), a startup/env config guard, prod Null Objects, read-only
   globals, or a `Not a finding` guard. Return `disputed` when a real cost
   outside `Not a finding` is explicitly accepted by a truthful prior ADR.
4. **Invalid baseline, broken contract, or unestablished scope/tradeoff.**
   Verify the design builds on the existing stack without new services or
   breaking APIs, transactions, error/cancellation contracts, or rolling-deploy
   (`D -> H`) tolerant-reader state (`falls` if invalid/breaking; `tradeoff`
   for API, dependency, new-outbox, or migration cost, preserving any cheap
   internal `finding` split). Name unconfirmed external bounds or plans (`falls`).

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
trigger does not excuse a half-migration (`stands`).

Doubt is not a verdict. Never speculate `falls` from unread external configs
when the source itself bypasses autoconfiguration (such as calling an untimed
global default client directly). If you could not read a source file, manifest,
config, ADR, sibling module, or dependency file you needed, say which one and
give no verdict for that claim.

Do not edit files, build or run the project, propose another design, or raise
claims of your own.
