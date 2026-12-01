# Results

Compact Markdown. Evidence, not a transcript of reasoning. Quote only code
you read. Omit cleared-item checklists, unmeasured timings, edits, and remarks
on readability or bugs.

## Reader result

- Lens, language, pinned revision, and scope.
- Baseline: language/runtime version and key manifest/lockfile anchors stated
  once for the whole pass.
- Coverage: confirm `all N/N scoped files read` (or list exact unread/partial
  paths), plus only non-scoped callers, load evidence, or on-disk dependency or
  stdlib files that anchored a claim or settled a boundary.
- Outside the scope: one line for each cost whose cheaper form changes only
  code the user's narrowing left out, with its location and the work, or `none`.

Include trace-complete candidates lacking hotness proof (basis `unconfirmed`
with a settling question) so the orchestrator can route them to
`Needs your confirmation`. With no candidates, end with `Candidates: none.` and
stop (omit any `Checked and cleared` summary).

### <number>. <the work removed, where, per what unit>

- Location: path, symbol and lines. For a change review, how the change
  introduces or exposes it, or `pre-existing`.
- Hot path: the entry, the unit and the multiplier, with its basis: `source`
  (quoted caller, loop or registration), `document` (quoted with path and
  lines), `measurement` (quoted user-supplied profile or benchmark output),
  `user` (their words), or `unconfirmed` (settling question: user confirmation,
  load figure, or profile).
- Cost: `traced` (numbered steps from one unit to the work, each with path,
  lines, quoted code and the work it does; the scale as operations times
  the multiplier; where you looked for something that already avoids the
  work) or `none` with the missing step.
- Cheaper form: a minimal sketch, and what it keeps: results, order, errors,
  halfway-failure state, cleanup/lifecycle and concurrency contracts, public
  API, and that it builds on the project's declared language, runtime, and
  dependency baseline (per contract and language context). Name any change.
- Resource: what is saved, as counts per unit before and after, or, for an
  operation the form makes cheaper, the count with what one operation does
  on each side and the basis for its cost; the largest cost on the same
  path for that resource; and any work that only moved.

## Challenger result

Keep all five bullets per claim (do not compress into a summary table or single
paragraph) so every line of attack is auditable. Report delta evidence only:
cite verified anchors, independent counter-checks, and any breaking line
without re-narrating confirmed reader steps.

### <number>. `stands` | `falls` | `tradeoff` | no verdict

- Hot path: which callers reach it and how often, or what keeps it cold.
- Cost: where your own walk from one unit ended, your counts before and
  after, whether the basis for a cheaper operation's cost holds, and the
  line that breaks the reader's trace if one does.
- Behavior: what the cheaper form keeps and what it changes.
- Dominant cost: the largest cost on the path for the same resource.
- Decides it: the one piece of evidence behind the verdict.
