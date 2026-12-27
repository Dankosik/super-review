# Java API clarity

## java.api.express-the-call

**Caller contracts.** What must callers infer or supply to select an operation,
pass arguments and interpret results? Read declarations with representative
calls for implicit units, options, absence, ownership and sequencing. Prefer a
precise name, existing domain type or narrower operation before inventing an
options object or builder. Keep primitives when their roles are clear in use.

Use `Optional` for a meaningful possibly-absent result when it improves the
contract and fits callers; it is not a blanket replacement for fields, parameters,
all nulls, or an empty collection. Keep an established nullable/framework boundary
when changing it only pushes conversion to every caller. A valid empty result
is not automatically an error. Preserve supported null and exception contracts.

Choose types that expose the capabilities the call needs without erasing useful
information. A collection interface may clarify a contract; changing a public
return type, generic bound, or overload still needs compatibility evidence.
Wildcards and type parameters should simplify actual typed uses, not move casts
or inference puzzles to callers. An existing value type can spare callers
decoding a stable result from `Object[]` positions or string keys.

Inspect overload resolution, overriding, method references, external consumers,
and reflection/serialization contracts before signature changes. An empty literal
search does not prove there are no users. Narrow advice to a compatible change
when evidence is missing. Show a before/after call and which assumption or
step it removes. Do not add product capabilities or validation requirements.
