# TypeScript context

Go, TypeScript, Rust and Java have language contexts in this review. Source in
another language is listed as excluded, not reviewed by analogy.

## Where TypeScript code says what it does

JSDoc comments (`@throws`, `@param`, `@returns`), exported types and
discriminated unions, runtime validation schemas, HTTP/RPC route contracts,
UI/form/ARIA contracts, URL/storage/query-key shapes, custom `Error` subclasses
and `code` fields, and units in property or parameter names.

## Verify in source

The version in use is what the lockfile resolves (`package-lock.json`,
`pnpm-lock.yaml`, `yarn.lock`, or `bun.lock`/`bun.lockb`), never `package.json`
ranges or memory. Check `tsconfig.json` (`strict`, `strictNullChecks`,
`noUncheckedIndexedAccess`) and inspect dependency source or `.d.ts` files on
disk under `node_modules/` without installing or building. When absent on disk,
mark only that step `unproven` and name the package, version, and question.

## Questions to settle before claiming

- **Erased types and trust boundaries**: where untrusted data enters (JSON,
  HTTP responses, env, storage, forms, RPC/Server Actions, DB rows), does
  `any`, `as T`, or disabled `noUncheckedIndexedAccess` skip runtime checks or
  leave `undefined` or unvalidated auth/origin seams unchecked?
- **Coercion, mutability, and numeric/date edges**: does falsy fallback (`||`)
  or string-to-number coercion collapse valid `0`/`""`/`false` or cleared
  inputs into wrong values? Do in-place mutations, prototype-key lookups,
  integers above `Number.MAX_SAFE_INTEGER`, or UTC-vs-local date parsing
  corrupt values?
- **Async rejections, HTTP status, and cancellation**: are async calls left
  unawaited (including `forEach(async ...)`), does `fetch()` ignore non-2xx
  `res.ok`, or can an aborted, superseded, or duplicate async action overwrite
  newer state or leave pending flags stuck without `try`/`finally`?
- **Persisted state and SSR isolation (`D -> H`)**: do changed client-storage,
  URL, or cache/invalidation keys break returning clients carrying prior
  revision (`D`) data, or does mutable module-level state in SSR leak across
  concurrent requests?
- **UI lifecycle and DOM/CSS edges (when UI code is in scope)**: verify in the
  locked UI/CSS packages under `node_modules/` for render-nested components or
  timers, unstable positional keys, stale closures, uncleaned effects or body
  locks, hydration drift, event-target/IME/form-submit defaults, and statically
  scanned dynamic utility classes.

## Not a bug in TypeScript

Type-gymnastics or style preferences with no wrong runtime behavior. Skipping
runtime checks on internal calls whose callers in the snapshot already parsed
the value at the trust boundary.
