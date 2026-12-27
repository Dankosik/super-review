# Rust change locality

## rust.change.localize-existing-variation

**Coordinated change.** For a variation the crate already supports, which
modules, tables or branches must a maintainer remember to update together?
Show which coordinated edits disappear and which become compiler-guided.
A boundary for hypothetical plugins or products is Speculative Generality.

A module, impl block or domain type can place related knowledge together. When
handlers or services each mutate an entity's status fields or repeat its
transition guards, a domain type or module can own the transitions without
an internal event bus or command registry for direct calls. Several small
files are not automatically better than one cohesive module; a new workspace
crate may impose more navigation and API obligations than it removes. Compare
actual dependency direction and uses.

When an error classification, default, retry policy or shutdown sequence
is copied, what else must track it? Show which callers or transitions
could change independently if they used the existing owner.

A replacement can also leave a superseded path, shim or fallback to
maintain. Recommend removing an internal path when inspected
source shows nothing selects it. Apply the shared compatibility judgment
to public or external paths. When a current consumer keeps a path alive,
make its selection and removal condition easy to find.

Rust can make the compiler list the places a change must visit. An exhaustive
`match` over an enum, a struct literal without
`..Default::default()` and a pattern without `..` turn a new variant or field
into an error at every site that must decide. A `_` arm, a rest pattern or a
default fill takes those sites off the list, and the next change then depends
on a search. Recommend the exhaustive form where each site makes a decision per
variant or field. A `#[non_exhaustive]` enum can be matched exhaustively in its
defining crate and requires a catch-all downstream. Keep a wildcard wherever
the remainder is uniform by intent, and the default fill where new
fields should stay invisible to that caller. Likewise, a set of strings or
integers the crate defines and compares in several modules becomes one visible
set as an enum.

Complementary operations (`encode`/`decode`, `cache_key`, `reset`, single
and batch builders, or **D**-to-**H** wire/storage readers) can require
paired edits even with different implementations. Where both must track
the same fields, a shared projection or exhaustive destructuring can
expose a missed update. Keep intentional differences between projections.

Conditional platform or feature implementations may deliberately have parallel
shapes without coexisting. Preserve that distinction and public paths/re-exports.
Narrowing visibility or moving a type can affect downstream users despite unchanged
local calls. Prefer a compatible internal boundary when consumer evidence is
incomplete, or retain the current organization.
