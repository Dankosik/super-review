# API clarity

## ts.api.express-the-call

**Contracts at the call.** What choices must callers make and what can they
infer about the result? Compare the signature with representative uses for
options, units, absence, callbacks and ownership. Prefer a small clarification
over a builder or options hierarchy. A local boolean or ordinary tuple can be
clear. Named options or result fields can expose hidden positional meaning.

Use annotations where they communicate a deliberate boundary; retain inference
for obvious locals and useful generic results. Optional callback parameters express
that an argument may be omitted by the caller of that callback, not merely that a
callback implementation may ignore it. Preserve accepted calls and return correlation
when replacing overloads with unions. Handwritten declarations and module augmentations
are public contracts; judge a change to them as an API change.

Consumers include functions passed as values and types extracted from signatures,
not only direct calls. `ReturnType`/`Parameters` use the last overload signature,
not a union of every overload; a forwarding helper can lose useful alternatives.
Keep readable correlated overloads rather than replace them with a conditional-type
puzzle. Simplify redundant alternatives only after checking accepted calls, callback
assignability and exposed declarations, including any intentionally rejected forms.

`satisfies` (TypeScript 4.9+) can check a value against a shape while retaining a
more specific inferred type; it is not a universal substitute for a widening
annotation, assertion, or runtime check. Inspect contextual typing and later writes.
For TSX, judge actual props and uses under the established framework, not a blanket
`React.FC`, children, or component-style rule. Show a before/after call or typed
use and what callers no longer have to infer or supply. Apply the shared
contract's compatibility judgment to exported changes.
