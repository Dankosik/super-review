# Rust naming

## rust.naming.intent

**Vocabulary.** Can a reader distinguish concepts, units, states, and ownership
transitions at declarations and actual uses? Explain the Mysterious Name that
forces an extra mental mapping (when no honest name comes, the concept itself is
murky). Prefer vocabulary already used by the surrounding API.

- **Contract-carrying Rust conventions:** judge `as_`/`to_`/`into_`,
  `iter`/`iter_mut`/`into_iter`, `new`/`from_*`/`with_*`, `is_`/`has_`,
  `try_*`, `*_mut`, getter names, error suffixes, and `Ext` traits against the
  body and receiver. A name borrowing an established Rust form for a different
  ownership, fallibility, or mutability contract misleads more than an
  unconventional one; a mere spelling preference stays.
- **Unsettled vocabulary:** flag one concept split under two names (or two under
  one), names tied to a stale representation (`users_vec` holding a map),
  double-negated booleans, bare literals hiding units or meanings, colliding
  single-letter type/closure parameters with distinct roles, or inconsistent
  abbreviations inside one module.

Show the removed ambiguity with a representative call (short local bindings and
conventional lifetime names can already be clear). Distinguish internal
identifiers from public paths, trait methods, and external names under shared
compatibility judgment, keeping naming value separate from unresolved migration
decisions.
