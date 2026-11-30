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
under `node_modules/` to confirm a capability exists on the locked version.
Verify both current code and that the sounder design typechecks under
`tsconfig.json` and `package.json` `engines` without installing or building.
Mark only steps relying on absent package internals `unproven`, never
code-visible structural, bypass, or drift flaws.

## Questions to settle before claiming

- **Fan-out, untimed fetch, and streaming**: do routes or workers spawn
  unbounded `Promise.all` fan-out over dynamic inputs without concurrency caps,
  call `fetch` without an `AbortSignal` timeout (check `engines` and
  `@types/node`), buffer whole streams in memory, or run blocking disk/process
  calls on the event loop?
- **Framework pipelines and boundary parsing**: do routes cast untrusted inputs
  with `as T` or repeat manual validation and error mapping while bypassing a
  schema-validation library or middleware already resolved in `package.json`,
  or keep single-consumer helper packages native runtime APIs replace?
- **Persistence-to-wire leaks and secrets**: do API routes, Server Actions, or
  Server Components return raw ORM models carrying internal or sensitive columns
  straight to clients instead of projecting explicit DTOs behind a `server-only`
  DAL? Do raw secrets sit on plain logged objects?
- **Workflow invariants, depth, and globals**: do cross-module workflows use
  loose boolean/nullable flag bags instead of discriminated unions, or do
  shallow pass-through layers, single-impl mock interfaces, hidden mutable
  module globals, or file-wide `eslint-disable`/`@ts-nocheck` sweeps hide debt?
- **Monorepo SSOT and half-migrations**: do sibling packages or API/client apps
  copy and drift on shared validation schemas, HTTP clients, or limits when a
  workspace shared package already exists, or leave legacy helpers live beside
  new ones?

## TypeScript boundaries

- **Finding**: typechecks cleanly under the package `tsconfig.json` and locked
  dependencies, passes the Deletion Test, and keeps public package `exports`,
  wire shapes, and observable error behavior.
- **Tradeoff**: changes public package `exports` or SDK option shapes, adds a
  dependency, changes runtime/bundler targets, or spans an external contract
  migration.

## Not a finding in TypeScript

Small fixed-count `Promise.all` calls over 2 to 5 static requests, and
orthogonal independent flags (`data` alongside `isRefreshing`, or independent
`isPinned`/`isArchived` booleans). Runtime-only startup config guards checking
required env or paths at boot, and read-only module constants. Deliberate DTO
separation between browser bundles and server persistence internals, narrow
seams for non-deterministic effects (clock, random, external clients) or
documented ADRs, and skipping branded wrappers on plain pass-through fields.
