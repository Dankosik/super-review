# Results

Compact Markdown. Evidence, not a transcript of reasoning. Quote only DDL, SQL,
config, and client code lines you read. No invented timings, row counts, or
part counts, no cluster execution, no edits, and no cosmetic SQL style remarks.

## Reader result

- Lens, deployment mode (`self-managed`, `cloud`, or `unstated`), pinned
  ClickHouse version (or `unstated`), and scope.
- Coverage: confirm `all N/N scoped files read` (or list exact unread/partial
  paths), plus only non-scoped migrations, schemas, cluster configs, `EXPLAIN`/
  `system.*` outputs, or on-disk client files that anchored a claim or settled
  a boundary.
- Outside the scope: one line for each issue whose safer form changes only code
  or DDL outside the user's narrowed scope, with location and mechanism, or
  `none`.

Include runtime-dependent candidates with their static mechanism and settling
check so the orchestrator can route them to `needs confirmation`. With no
candidates, end with `Candidates: none.` and stop (omit cleared-item summaries).

### <number>. <the failure or risk, where>

- Location: path, table/view/query or symbol, and lines. For a change review,
  how the change introduces or exposes it, or `pre-existing`.
- ClickHouse baseline: deployment (`self-managed` or `cloud`), pinned version
  (or `unstated`), effective settings profile, and the config, manifest, or
  lockfile lines establishing them.
- Mechanism: `traced` (numbered steps through cumulative schema up to `HEAD`,
  MVs, cluster configs, SQL, callers, and client library source, each with path,
  lines, quoted text, and engine effect; where you looked for existing profiles,
  batching, or guards), `quoted` (two contradicting declarations or rules), or
  `none` with the missing step.
- Basis: `written`, `schema`, or `engine` (quoted anchor or pinned rule).
- Impact: concrete effect and who observes it (per contract).
- Confirmation (if runtime-dependent): exact settling check (`SELECT version()`,
  unstated deployment/profile, live volume/cardinality, ingest QPS, or
  `EXPLAIN`/`system.*` output); omit when statically proven.
- Safer form: minimal version-, deployment-, and runner-valid sketch (per
  contract and active deployment context); what it keeps; and any tradeoff or
  safe/tradeoff split.

## Challenger result

Keep all five bullets per claim (do not compress into a summary table or single
paragraph) so every line of attack is auditable. Report delta evidence only:
cite verified anchors, independent counter-checks, and any breaking line
without re-narrating confirmed reader steps.

### <number>. `stands` | `falls` | `tradeoff` | `disputed` | no verdict

- Version, deployment, and mechanism: where your own walk through cumulative
  schema up to `HEAD`, effective settings profiles, cluster configs, SQL,
  client code, and pinned ClickHouse baseline ended, and the line that breaks
  the claim if one does.
- Trigger and runtime evidence: upstream batching, `users.xml`/SQL settings
  profiles, allowlists, partition alignment; never require `EXPLAIN` or
  `system.parts` for statically provable bugs, and name the missing check only
  for genuinely runtime-dependent claims.
- Safer form: syntactic and operational validity on the pinned ClickHouse
  version, deployment, and runner, boundary inputs (`NULL`/defaults, retries,
  tombstones, `D -> H`), and any operational cost or behavior change.
- Intent and scope: prior documented rationale verified true and accepting the
  shown cost (`disputed`), or any `Not a finding` guard that covers the claim.
- Decides it: the one piece of evidence behind the verdict.
