# Single source of truth and drift

**Does each shared rule, policy, mechanism, or migration live in one
authoritative place across modules and services?**

## Expect

- Shared domain policies, validation rules, normalization logic, and
  operational limits have one authoritative owner reused across callers and
  services.
- Non-trivial technical mechanisms (subprocess sandboxes, retry policies, auth
  extractors, pagination/cursor codecs) are not forked across crates or
  packages.
- Migrations between old and new mechanisms either finish cleanly or sit
  behind an explicit, bounded deprecation seam.

## Look for

Which sibling modules, crates, packages or services would have to change
if this rule changed? Include those sharing the domain or technical
boundary even when the diff touches only one of them.

- **Cross-service or cross-module rule drift**: two services, crates, or
  packages implementing copies of the same validation, normalization, MIME/
  size-limit, or parsing rules that have already diverged or must change in
  lockstep whenever the rule changes.
- **Duplicated technical mechanisms and split codecs**: multiple independent
  implementations of the same subprocess sandbox, HTTP/retry client, durable
  queue, or auth/signature verifier with drifting limits, or one protocol/
  dialect split across unrelated files (Shotgun Surgery) so adding a variant
  forces coordinated edits across modules.
- **Split config validation (`--check-config` vs runtime startup)**: separate
  config-check commands or preflight validators duplicating parsing, defaults,
  or constraints instead of calling the authoritative startup loader, letting
  checked configs diverge from live startup behavior.
- **Incomplete half-migrations**: a PR introducing a new competing internal
  helper, extractor, config loader, or pipeline for one path while sibling
  callers keep running the legacy path with no documented deprecation boundary
  and removal trigger (a bare `// TODO` is not a staged migration; `tradeoff`
  when the remaining boundary is a public API/SDK contract).
- **Shadow constants and drifting limits**: hardcoded timeouts, batch sizes,
  or schema limits copied across modules instead of referencing the owning
  shared constant, config struct, or schema module.

## Not a finding

- Superficially similar code belonging to two independent domains that evolve
  for different business or operational reasons (accidental duplication: do
  not merge unrelated domains just to reduce line count).
- Intentional wire or DTO separation between independently deployed services
  or versioned public APIs where sharing internal types couples releases.
- Adopting standard-library or existing framework idioms in changed code
  without converting untouched sibling files into a migration backlog.
- Staged migrations explicitly documented in an ADR or rollout plan with a
  clear compatibility boundary and removal trigger (`disputed`); pre-existing
  dual paths outside the diff with unstated status route to `needs
  confirmation`.
- Minor local repetition of 3 to 5 trivial lines where extracting a shared
  helper across package boundaries adds coupling without removing drift risk.
