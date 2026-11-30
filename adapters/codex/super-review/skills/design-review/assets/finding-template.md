# Results

Compact Markdown. Evidence, not a transcript of reasoning. Quote only source,
manifest, lockfile, and ADR lines you read. No invented timings or future
requirements, no project execution, no edits, and no cosmetic style remarks.

## Reader result

- Lens, language, mode (`change` or `subsystem-audit`), and scope.
- Read: scoped files, manifests and lockfiles, ADRs and architecture docs,
  sibling modules/services searched, and on-disk library source consulted. What
  in scope you could not read.
- Outside the scope: one line for each flaw whose sounder design changes only
  code outside the user's narrowed scope, with location and mechanism.

Include confirmation-dependent candidates with their static mechanism and
settling question so the orchestrator can route them to `needs confirmation`.
With no candidates, say so.

### <number>. <the design flaw, where>

- Location: path, symbol or module, and lines. For a change review, how the
  change introduces or exposes it, or `pre-existing`.
- Stack baseline: language version, runtime, relevant dependencies and enabled
  features from workspace manifests/lockfiles, and any relevant ADR paths.
- Mechanism: `traced` (numbered steps through source, callers, sibling modules,
  manifests, and on-disk library source, each with path, lines, quoted text,
  and architectural effect; where you checked for existing shared modules,
  guards, or ADRs), `quoted` (contradicting declarations, diverging rule copies,
  or bypassed guardrails), or `none` with the missing step.
- Basis: `written` (quoted ADR or engineering rule with path and lines),
  `stack` (capability, primitive, dependency, or lint guardrail verified in
  manifests, lockfiles, and on-disk library source), or `mechanism` (concrete
  structural, I/O, lifecycle, or drift consequence traced in source).
- Consequence: concrete operational, scaling, invariant-omission, maintenance,
  or cross-service drift consequence (with concrete site, loop, or copy counts)
  and who observes it.
- Confirmation (if context-dependent): exact fact or question that settles it
  (external consumer contract, staged migration, upstream bound, target runtime
  JDK, external YAML/Helm limits, or downstream idempotency); omit when proven.
- Sounder design: minimal sketch valid on the existing language version,
  runtime, dependencies, and features; **Deletion Test** (what caller code,
  boilerplate, indirection, bypasses, or duplicate rules disappear, before ->
  after); what contracts and behavior it keeps; and any tradeoff or
  finding/tradeoff split.

## Challenger result

Keep all five bullets per claim (do not compress into a summary table or single
paragraph) so every line of attack is auditable.

### <number>. `stands` | `falls` | `tradeoff` | `disputed` | no verdict

- Mechanism and stack: where your own walk through source, callers, siblings,
  manifests/lockfiles, and on-disk library source ended, and the line that
  breaks the claim if one does.
- Deletion Test and overengineering: whether callers demonstrably simplify
  without speculative abstractions or merging independent domains.
- Seam, ADR, and boundary check: any valid prior ADR, narrow non-deterministic
  test seam (such as a clock or external client), runtime-only startup/env
  guard, or `Not a finding` rule that covers the code.
- Baseline and contract: whether the proposed design builds on the existing
  stack without unapproved dependencies, breaking contracts, or unstated
  operational assumptions, and any real tradeoff cost.
- Decides it: the one piece of evidence behind the verdict.
