# Results

Compact Markdown. Evidence, not a transcript of reasoning. Quote only source,
manifest, lockfile, and ADR lines you read. Omit cleared-item checklists,
invented timings, speculative requirements, and cosmetic style remarks.

## Reader result

- Lens, language, mode (`change` or `subsystem-audit`), pinned revision, and
  scope.
- Stack baseline: language version, runtime, and core manifest/lockfile/ADR
  anchors stated once for the whole pass.
- Coverage: confirm `all N/N scoped files read` (or list exact unread/partial
  paths), plus only non-scoped siblings, ADRs, or on-disk library files that
  anchored a claim or settled a boundary.
- Outside the scope: one line per flaw whose sounder design changes only code
  outside the user's narrowed scope (location and mechanism), or `none`.

Include confirmation-dependent candidates with their static mechanism and
settling question so the orchestrator can route them to `needs confirmation`.
With no candidates, end with `Candidates: none.` and stop (omit any `Checked and
cleared` summary).

### <number>. <the design flaw, where>

- Location: path, symbol or module, and lines. For a change review, how the
  change introduces or exposes it, or `pre-existing`.
- Baseline delta (omit if the header covers it): only candidate-specific crates,
  enabled features, configs, or ADR paths.
- Mechanism: `traced` (concise numbered steps through source, callers, sibling
  modules, manifests, and on-disk library source, each with path, lines, quoted
  text, and architectural effect), `quoted` (contradicting declarations,
  diverging copies, or bypassed guardrails), or `none` with the missing step.
- Basis: `written` (quoted ADR or architectural rule with path and lines),
  `stack` (capability, primitive, dependency, or lint guardrail verified in
  manifests, lockfiles, and on-disk library source), or `mechanism` (concrete
  structural, I/O, lifecycle, or drift consequence traced in source).
- Consequence: concrete operational, scaling, invariant-omission, maintenance,
  or cross-service drift consequence (with exact site, loop, or copy counts)
  and who observes it.
- Confirmation (if context-dependent): exact fact or question that settles it
  (external consumer contract, staged migration, upstream bound, external
  deployment/runtime config or limit, or downstream idempotency); omit when
  proven.
- Sounder design: minimal sketch valid on the existing language version,
  runtime, dependencies, and features; **Deletion Test** (`before -> after`
  counts of removed boilerplate, indirection, bypasses, or duplicate rules);
  preserved contracts; and any tradeoff or finding/tradeoff split.

## Challenger result

Keep all five bullets per claim (do not compress into a summary table or single
paragraph) so every line of attack is auditable. Report delta evidence only:
cite verified anchors, independent counter-checks, and any breaking line
without re-narrating confirmed reader steps.

### <number>. `stands` | `falls` | `tradeoff` | `disputed` | no verdict

- Mechanism and stack: verified anchors (`file:line`), independent checks run
  across callers, siblings, manifests/lockfiles, and library source, and the
  line that breaks the claim if one does.
- Deletion Test and overengineering: whether callers demonstrably simplify
  without speculative abstractions or merging independent domains.
- Seam, ADR, and boundary check: any valid prior ADR, narrow non-deterministic
  test seam (such as a clock or external client), runtime-only startup/env
  guard, or `Not a finding` rule covering the code.
- Baseline and contract: whether the proposed design builds on the existing
  stack without unapproved dependencies, breaking contracts, or unstated
  operational assumptions, and any real tradeoff cost.
- Decides it: the one piece of evidence behind the verdict.
