# Data flow

## ts.data.make-transformations-visible

**Visible provenance and ownership.** Trace where each value originates, how it
changes shape, and who can mutate it. Name intermediate stages when dense
spreads, nested reducers, casts, or distant mutations hide the transition.
When code builds a temporary array, map, or DTO, trace what the consumer
reads back out. Could the original value, iterable, or entries reach that
helper or API directly? Show which mapping readers could skip, including a
round trip through serialization just to recover a property of a parsed value.

When `any`, `as` assertions, or `!` force multiple consumers to repeat an
unstated shape assumption (including `e.target as HTMLInputElement` or
`as unknown as T` casts where typed `e.currentTarget`, `FormData`, component
refs, or boundary schema decoding already express the shape), move narrowing or
decoding to the owning seam (`unknown` alone validates nothing).

**Keep when:** a direct pipeline, local mutable accumulator, staging step that
preserves error order or atomic updates, or contained interop assertion already
states the work clearly. Inspect aliasing before proposing immutable-looking
rewrites: object/array spread and `Readonly<T>` are shallow, leaving nested
objects shared. Preserve property precedence, object identity, omitted versus
`undefined` properties, key order, and deliberate mutation, and recommend
`readonly` views only when they match actual ownership without breaking callers.
