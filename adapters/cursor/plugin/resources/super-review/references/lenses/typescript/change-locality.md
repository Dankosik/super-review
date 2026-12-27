# Change locality

## ts.change.localize-existing-variation

**Cohesive change.** Which declarations and uses must change in step for
an existing variation? Even complementary operations with different code
can require Shotgun Surgery. Show which edits the type checker demands and
which a maintainer must remember. Beyond updating any copies, which
producers or consumers must track the change?

A local typed mapping can clarify an existing fixed correspondence. A registry or
plugin architecture answers variants present today; for imagined variants it is
Speculative Generality. Retain separate boundary adaptations when they have
independent reasons to change. Keeping a feature's types, utilities and
constants together helps when it makes paired edits visible.

When moving declarations or exports, inspect import cycles, runtime module evaluation,
package exports, and type-only consumers implicated by the move. A barrel can be a
useful public boundary or an extra indirection; it is not automatically wrong.
Explain the concrete future edit already implied by existing code that becomes
local: symmetric `encode`/`decode` pairs, server cache keys or client
`queryKey`/`invalidateQueries` (`queryOptions` or key factories), form
`defaultValues`/`reset`/schema field sets, single versus batch paths, or
rolling **D**-to-**H** schema twins where adding a field, filter, or union
member otherwise forces Shotgun Surgery across unlinked files. Ground the claim
in existing code and locality, never speculative variants or performance.
