# TypeScript context

Go, TypeScript, Rust and Java have language contexts in this review. Tests in
another language are listed as excluded.

## Where tests live

- Unit, component, and integration files (`*.test.ts(x)`, `*.spec.ts(x)`,
  `__tests__/**`) configured in Vitest, Jest, Node's test runner, or Playwright.
- Muted or excluded tests: `.skip`, `.todo`, `.only`/`fit`/`fdescribe` (which
  silently skip sibling tests when `forbidOnly` is off), `xit`/`xdescribe`,
  `test.fixme`, `include`/`exclude` filters in runner configs, and `retry`
  counts that hide flaky failures.

## Choosing a mutant

Compile-time type errors and `noUnusedLocals` reject a mutant only when CI runs
`tsc` (or `--typecheck`), because Vitest, esbuild, and SWC strip types without
typechecking. Independently, TypeScript erases all types at runtime, so runtime
parsing seams (JSON, schema validators, route or action boundaries) always rely
on tests even when `tsc` runs.

TypeScript-specific mistakes worth probing (beyond generic classes in
`questions/`):

- Replacing `??` with `||` (clobbering `0`, `""`, or `false`), or coercing
  cleared string inputs to `0` instead of absence.
- Dropping `await`, ignoring non-2xx `fetch()` `res.ok`, or skipping `finally`
  cleanup or abort-signal guards across overlapping async work.
- Mutating inputs or cached arrays in place (`.sort()`/`.splice()`), or
  omitting a numeric comparator on `.sort()`.
- Breaking prior-revision (`base`) client-storage, URL, or wire payloads, or
  skipping runtime schema validation at external seams.

## Writing a witness

Test at real **seams** in the suite's runner using existing fixtures and
boundary doubles rather than hollow module mocks that sever prop, key,
serialization, or error contracts. Drive scheduled work with fake timers,
`await` every async interaction and rejection (`await expect(p).rejects...`,
since an unawaited `rejects` passes before `p` settles), and assert observable
or accessible outcomes rather than mock call counts or cosmetic style tokens.

## Reading a test for stability

- **Unawaited async work**: `expect(...).rejects` without `await`,
  `forEach(async ...)`, or unawaited async user/client actions.
- **Synchronous or premature negative checks**: reading async state
  synchronously, or asserting absence/invisibility before pending async work
  settles.
- **Wall-clock and shared-environment leaks**: real `setTimeout` or fixed
  sleeps, shared module state, uncleaned storage, DOM portals, or mock handlers
  across tests, unpinned clocks/timezones/randomness, and fixed TCP ports.

## Dependencies

The version in use is resolved by `package-lock.json`, `pnpm-lock.yaml`,
`yarn.lock`, or `bun.lock`/`bun.lockb`. Read dependency source on disk under
`node_modules/` without installing or fetching packages; when absent, record the
assumption.

## Not a finding in TypeScript

Type-only properties already rejected by `tsc` when CI runs typechecking.
Snapshot style preferences when assertions still fail on broken behavior.
