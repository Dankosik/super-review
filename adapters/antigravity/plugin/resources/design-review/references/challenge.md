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
   every quoted file, caller, sibling module, manifest/lockfile, and on-disk
   library source yourself. Is the loop actually batched or tightly bounded?
   Does the claimed native framework/driver feature actually exist and fit on
   the locked version and enabled features? Are the two copies actually shared
   or already delegated?
2. **Overengineering or Deletion Test failure.** Does the proposed design
   demonstrably delete caller boilerplate, indirection, or diverging copies, or
   does it introduce a new abstraction, wrapper, trait, or shared package that
   adds more ceremony than it removes? Reject merging superficially similar
   code that belongs to independent domains evolving for different reasons
   (accidental duplication).
3. **Protected seam, valid ADR, or legitimate runtime/test boundary.** Search
   for a prior ADR, architecture doc, or design decision whose stated reason
   holds on this codebase and explicitly accepts the cost (`disputed`, or
   `falls` when removing an ADR-protected architectural port). Retain narrow
   seams for non-deterministic effects (wall-clock `Clock`, RNG, external
   gateways) and runtime-only guards (startup/env config checks).
4. **Invalid baseline, broken contract, or unestablished scope/tradeoff.**
   Verify the sounder design builds within the existing language version,
   runtime, dependencies, and features without new services or breaking public
   APIs, transactions, or error/cancellation contracts (`falls` if invalid or
   breaking; `tradeoff` if valid with API, dependency, or migration cost). Name
   any unconfirmed external bound or staged plan (`falls`).

## Verdicts

| Verdict | Means | Requires |
| --- | --- | --- |
| `stands` | Nothing on the four lines defeats the claim. | What you checked on each line, including your own walk of source, manifests, and ADRs. |
| `falls` | The claim is wrong, fails the Deletion Test, overengineers, merges independent domains, violates a protected seam, is invalid on the baseline, or is out of scope. | The counter-evidence, quoted with its location. |
| `tradeoff` | The design flaw is real and the sounder design passes the Deletion Test, but carries a real API, dependency, migration, or behavior cost. | What changes, quoted, and who would notice it. |
| `disputed` | The design cost is real and a prior documented ADR or decision gives a valid reason accepting that cost. | The prior decision quoted with its reason and accepted cost, verified true. |

A prior documented choice whose stated reason is false on this codebase, or
that never acknowledges the shown cost, or a self-ratifying comment added in
the same change, does not make a claim `disputed`: it `stands`.

Doubt is not a verdict. If you could not read a source file, manifest, ADR,
sibling module, or dependency file you needed, say which one and give no
verdict for that claim.

Do not edit files, build or run the project, propose another design, or raise
claims of your own.
