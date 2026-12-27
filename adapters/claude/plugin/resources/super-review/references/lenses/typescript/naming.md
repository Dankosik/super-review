# Naming

## ts.naming.intent

**Vocabulary.** Can a reader distinguish domain concepts, units, value roles, and
transformations from their names and nearby types? Read declarations with actual
uses. Show where a Mysterious Name forces readers to inspect an implementation
or translate between concepts. If one binding serves conflicting roles, show
where its meaning changes.

A type alias can name a recurring concept even when it adds no type safety.
Distinguish that vocabulary gain from an invariant a brand enforces. Short
callback names and `T` can be clear in a small scope; descriptive type parameters
help when several roles must be distinguished. Keep familiar project vocabulary
instead of mechanically expanding every abbreviation.

Follow effective team style for prefixes, casing, and acronym spelling. A public
property name may be a serialization key; an exported name, JSX prop, or declaration
can have consumers outside literal search results. Separate a local rename from
an API change, and assess compatibility under the shared contract.
Show the particular ambiguity removed and the smallest useful rename.
