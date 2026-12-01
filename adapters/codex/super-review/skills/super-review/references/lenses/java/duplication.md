# Java duplication

## java.duplication.share-knowledge

**Shared knowledge.** Do the changed copies encode one rule that must evolve
together, or merely look similar? Identify the common decision and its actual
variation. A small domain helper or existing JDK/project operation can remove
repeated mechanics; a generic base class with hooks and flags may couple unrelated
operations more than the repeated code did.

Search from decisions, not only from text. Start with the decisions the assigned
code makes or the change edits: limits and constants, classifications, mappings
between key sets, validation rules and formats. Prefer those carrying an
external identifier or a distinctive value; a common value such as `0`, `1` or
`100` is a key only together with its unit or identifier. Search the whole
snapshot beyond the assigned area with keys a rewrite would keep: the value in
other spellings and units, such as `Duration.ofSeconds(30)` and `30_000`;
external identifiers such as header, metric, environment, table, route and
error-code names; and sibling functions with the same input and result types.
Names and call shapes alone find only literal copies. Read each match. A
partition limits where a candidate is anchored, not where its partners may be.

When the change edits a decision and a base revision exists, also search for the
old value and old names. A copy still holding the old value may be divergence
the change introduced; report it when the copies encode one decision, by the
same evidence as any other partner.

A partner may sit outside reviewed source: a configuration file, chart,
migration, schema or protocol definition that states the same value or key set.
Read it as evidence and anchor the candidate in reviewed source. A default that
applies only when the external value is absent, such as a local-run fallback, is
not a second owner of that value.

A `switch` expression over a sealed type or a required constructor parameter
connects its copies through a compile error, so such a copy costs an extra edit
rather than silent divergence; judge it by that cost. A reverse table, such as a
parser or lookup ending in a `default` branch, is not connected even when its
forward `switch` is exhaustive; read both directions for a key set the assigned
code declares or edits.

Treat DTO mapping, construction, and boundary translation in context: similar
field assignments between distinct external contracts are not automatically one
abstraction, and generated output remains excluded. When handwritten mechanics or
boundary glue duplicate an existing JDK (within `--release`) or declared-library
operation, delegate the generic mechanism while keeping domain rules local
(applying `existing-helpers` for full owner hierarchy and boundary equivalence
checks). Extract shared knowledge, not accidental syntax, and show what change
to the implemented rule becomes local.
