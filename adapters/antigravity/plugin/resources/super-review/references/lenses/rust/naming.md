# Rust naming

## rust.naming.intent

**Vocabulary.** Which concept, unit, state or ownership transition does a name
suggest, and how does that compare with its declaration and uses? Show the
extra mental mapping a Mysterious Name requires, including any conflicting
roles that defeat a single name. Prefer the surrounding API's vocabulary.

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

Show the removed ambiguity at a representative use (short local bindings and
conventional lifetime names can already be clear). Distinguish internal
identifiers from public paths, trait methods, and external names under shared
compatibility judgment, keeping naming value separate from unresolved migration
decisions.
