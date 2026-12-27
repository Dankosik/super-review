# Data flow

## go.data.make-transformations-visible

**Visible ownership and transitions.** Follow each value from origin through
transformations, storage, and use. Where must readers recover an earlier
meaning of a reused variable, trace a mutation across helpers, or keep two
forms of one value in sync?

Split a variable when reuse hides a change of meaning or narrow its scope to
keep mutation next to use. When a callback supplies a value, trace where it
becomes available. Passing a ready value directly can expose its origin.
Preserve deferred reads and computation when timing matters.

Compare intermediate slices, maps, and adapter structs with passing items
directly to an internal helper, builder, or formatter. Could a parsed value
answer the same question without formatting or parsing it again? Show the
extra transformations in the actual callers and helper bodies.

**Keep when:** an intermediate binding names a real stage, or staging preserves
error precedence, all-or-nothing writes, or an intentional snapshot; or visible
local mutation, a clear statement sequence, or a single copy already makes
ownership plain. Account for shared slice/map backing storage, nil versus empty
slices, shallow struct copies, receiver method-set rules, and non-copyable
`sync` primitives as constraints on your rewrite rather than a hunt for race or
allocation bugs. Show which origin, transition, or mutation becomes clear.
