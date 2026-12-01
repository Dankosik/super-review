# The challenge

A reader who has found a saving believes in it. The challenger is the person
who does not: it tries, honestly and with the source in hand, to show the
work is not there or not worth removing. Nothing is run or measured, so this
is what keeps advice about cold code, imagined costs and changed behavior
out of the report.

The challenger gets each claim's location, hot path, cost trace, cheaper
form and resource, and the lens the claims came from. It does not get the
reader's reasoning or anyone's verdict, and it is not told which outcome
anyone hopes for. It reads the code and documents itself.

## Lines of attack

Take each claim through all four.

1. **The path is not hot.** Follow callers yourself: is the code proven cold
   (startup, behind a cache, rare error) or upstream-bounded (protocol limit,
   config cap, fixed size)? Separate proven-cold or bounded paths from merely
   unconfirmed hotness (state which applies: the orchestrator routes unconfirmed
   hotness to confirmation, not `rejected`). For a library, "no caller here
   loops over it" defeats nothing on a per-item interface.
2. **The work is not done.** Walk the trace from one unit: verify every quoted
   line, counts before and after, and any per-operation cost basis. Check
   on-disk standard library, runtime, and locked dependency source rather than
   memory for work already avoided (reserved capacity, borrows, caches,
   ref-counts). Compiler, hardware, or planner claims need a profile, benchmark,
   query plan, or documented guarantee from you as from the reader.
3. **The cheaper form changes behavior.** Walk boundary inputs (empty, one,
   duplicates, malformed/uncapped lengths, halfway failure, cancellation/drop)
   and verify calls in on-disk standard library or locked dependency source.
   Check all contract and language-context behavior, concurrency, lifecycle, and
   declared language/runtime/dependency baseline rules: a weighable cost makes
   it `tradeoff`; broken relied-on behavior or build failure makes it `falls`.
4. **A larger cost swallows the saving (Amdahl).** Find the largest cost on
   the same path for the same resource. Does it bound the resource whatever
   the saving does, so no caller or operator sees a change? A network wait
   swallows a CPU saving's effect on latency, not its effect on CPU. Work
   that adds up across units under load, such as CPU and allocations, makes
   a saving beside a larger cost small, not swallowed.

## Verdicts

| Verdict | Means | Requires |
| --- | --- | --- |
| `stands` | Nothing on the four lines defeats the claim. | What you checked on each line, including your own walk of the trace. |
| `falls` | The path is proven cold/bounded, hotness is unconfirmed, the work is not done, the cheaper form breaks relied-on behavior or build baseline, or the saving is swallowed. | Quoted counter-evidence with location; explicitly state whether hotness is proven cold/bounded or merely unconfirmed. |
| `tradeoff` | The saving is real and the cheaper form changes something the team must weigh. | What changes, quoted, and who would notice it. |

Doubt is not a verdict. If you could not read a source you needed, say which
one and give no verdict for that claim.

Do not apply the change, propose another form or raise claims of your own.
