# TypeScript existing helpers

Owner: duplication
Rule: ts.duplication.share-knowledge

**Maintained owners over hand-rolled plumbing.** When changed code writes a
general mechanism or inline boundary glue by hand, reuse the area's established
workspace helper, local UI primitive, or library convention first (unless
starting an explicit migration); otherwise delegate the generic mechanics to the
first existing owner that fits and keep only domain rules local:

1. **Language, runtime, and web platform** within `target`, `lib`, and supported
   runtimes, including built-in collection/URL/Intl/abort primitives and native
   browser elements/observers (`<button type="button">`, `<label>`,
   `<dialog>`/`popover`, `FormData`, `matchMedia`, layout/intersection
   observers, clipboard APIs) -> replace `<div role="button" tabIndex={0}>`
   ceremony, resize polling, and legacy fallbacks.
2. **Workspace helpers and UI primitives**: search by parameter/return shape and
   listener structure, including local dialog/menu/popover primitives that
   already own outside-click, `Escape`, and focus return -> replace custom
   document-level `mousedown`/`keydown` scaffolding.
3. **Installed or documented dependencies** (`package.json`, lockfile, or
   project docs) -> call their direct API rather than re-implementing or
   wrapping indirect quirks.
4. **Net-new widely used packages**: propose only when custom code carries
   non-trivial edge cases, naming the dependency and bundle trade-off.
5. **Twin local helpers**: share decisions that must change together in
   the owning module. Shared code must be safe on both client and server
   when used by both. A self-contained decision can justify a helper even
   at one call site.

**Keep when:** a recorded project decision rejects the library, a two-line
helper carrying domain meaning avoids a new external dependency, or the
candidate replacement differs on an edge callers reach (`undefined` vs `null`,
empty inputs, `NaN`, sparse arrays, UTF-16 vs code points, mutation vs copy,
sort stability, time zones, error order, abort timing, or wire output; inspect
locked `.d.ts`/source rather than guessing). If the code leaves that edge
unexplained, signal the specific difference to `rationale`.
