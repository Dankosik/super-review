# TypeScript context

Go, TypeScript, Rust, and Java have language contexts in this review. Source in
another language is listed as excluded, not reviewed by analogy.

## Where TypeScript code states its design

Workspace and package `package.json` (`engines`, `exports`, dependencies,
workspaces), `tsconfig.json` (`strict`, `target`, `moduleResolution`, project
references), ESLint or Biome configs, monorepo workspace configs, ADRs under
`docs/`, and module barrel files defining public vs internal seams.

## Verify in source

The version in use is what the lockfile resolves (`package-lock.json`,
`pnpm-lock.yaml`, `yarn.lock`, `bun.lock`, or `bun.lockb`), never `package.json`
ranges or memory. Inspect dependency source and `.d.ts` files already on disk
under `node_modules/` to confirm a framework or library capability exists on the
locked version.

Verify both the current mechanism and that the sounder design typechecks under
the package's `tsconfig.json` (`strict` settings) and `package.json` runtime
baseline. Do not install packages or run builds. When needed package internals
are absent on disk, mark only that step as `unproven`, without marking
code-visible structural, bypass, or drift flaws unproven for absent caches.

## Questions to settle before claiming

- **Request, streaming, and event-loop mechanisms**: do server routes or workers
  buffer unbounded uploads/streams in memory, run synchronous disk/subprocess
  calls on the event loop, or run per-item I/O loops inside transactions where
  batched or streaming primitives in the locked stack fit?
- **Framework pipelines and dependency hygiene**: do routes duplicate auth,
  schema validation, or error formatting imperatively instead of using wired
  middleware, schema parsers, or error hooks? Are single-consumer utility
  packages kept for logic native runtime APIs handle directly?
- **Boundary typing and secret safety**: do `any`/unvalidated strings cross
  request or service boundaries with repeated downstream guards instead of
  boundary parsing into narrowed domain types or discriminated unions? Do raw
  tokens or secrets sit on plain logged objects?
- **Module depth and guardrail bypasses**: do shallow service/controller
  pass-through layers or single-impl mock interfaces fail the Deletion Test? Do
  file-wide `eslint-disable`, `@ts-nocheck`, or `@ts-ignore` sweeps hide real
  architectural or boundary hazards?
- **Monorepo SSOT and half-migrations**: do sibling packages or frontend/backend
  apps copy and drift on shared validation schemas, HTTP clients, or limits when
  a workspace shared package already exists, or leave legacy helpers live beside
  new ones?

## TypeScript boundaries

- **Finding**: typechecks cleanly under the package `tsconfig.json` and locked
  dependencies, passes the Deletion Test, and keeps public package `exports`,
  wire shapes, and observable error behavior.
- **Tradeoff**: changes public package `exports` or SDK option shapes, adds a
  dependency, changes runtime/bundler targets, or spans an external contract
  migration.

## Not a finding in TypeScript

Runtime-only startup config validation checking required environment variables
or filesystem paths at boot. Deliberate DTO separation between browser bundles
and server persistence internals to keep client bundles clean. Narrow seams for
non-deterministic effects (clock, random, external fetch clients) or documented
ADR boundaries. Skipping extra branded wrappers on plain pass-through fields.
